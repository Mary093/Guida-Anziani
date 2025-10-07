import { useCallback, useEffect, useMemo, useState } from "react";

// Definizione del tipo di dato per un singolo promemoria.
export type ReminderItem = {
  id: string;
  title: string;
  note?: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM (optional)
};

export function usePromemoriaViewModel() {
   // Chiave usata per salvare i dati nel localStorage.
  const STORAGE_KEY = "reminders_v1";
  // Stato principale: l'array di tutti i promemoria.
  // Inizializzazione lazy: carica i promemoria dal localStorage all'avvio.
  const [items, setItems] = useState<ReminderItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Stato per la data selezionata (usata principalmente dal calendario/picker).
  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [viewDay, setViewDay] = useState<string>(() => new Date().toISOString().slice(0, 10));
   // Stati per il filtro manuale (usati per filtrare la lista generale per giorno o mese).
  const [filterDay, setFilterDayState] = useState<string>("");
  const [filterMonth, setFilterMonthState] = useState<string>("");
  
  // NUOVO STATO: Traccia se la lista principale deve mostrare il giorno selezionato dal calendario
  const [isDateSelectedFromCalendar, setIsDateSelectedFromCalendar] = useState<boolean>(false);

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });

   // Stato per il promemoria in fase di modifica (o null se nessuna modifica).
  const [editing, setEditing] = useState<ReminderItem | null>(null);
   // Stato per il promemoria in fase di modifica (o null se nessuna modifica).
  const [showModal, setShowModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // La sidebar controlla solo la visibilità del calendario

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Errore nel salvare i promemoria:", e);
    }
  }, [items]);


  function openNew() {
    const defaultDate = viewDay || new Date().toISOString().slice(0, 10);
    setEditing({ id: Date.now().toString(), title: "", date: defaultDate });
    setShowModal(true);
  }

   // Prepara e apre il modal per modificare un promemoria esistente.
  function openEdit(r: ReminderItem) {
    setEditing(r);
    setShowModal(true);
  }

  // Chiude il modal e resetta lo stato `editing`.
  function closeModal() {
    setEditing(null);
    setShowModal(false);
  }

   // Salva o aggiorna un promemoria.
  function saveEdit(payload: ReminderItem) {
     // Controlla se è un nuovo promemoria (se l'ID non esiste già).
    const isNew = !items.some((r) => r.id === payload.id);
    if (isNew) {
      setItems([...items, payload]);  // Aggiungi il nuovo promemoria.
    } else {
      // Aggiorna l'elemento esistente.
      setItems(items.map((r) => (r.id === payload.id ? payload : r)));
    }
    closeModal();
  }

  function removeReminder(id: string) {
    setItems(items.filter((r) => r.id !== id));
  }

  // Rimuove un promemoria previa conferma utente.
  function removeReminderConfirm(id: string) {
    if (confirm("Rimuovere promemoria?")) removeReminder(id);
  }

  function monthName(m: number) {
    return new Date(2000, m, 1).toLocaleDateString("it-IT", { month: "long" });
  }

  // Funzione usata, ad esempio, per il Drag-and-Drop (sposta un promemoria a una nuova data).
  function moveReminderToDate(id: string, dateIso: string) {
    setItems(items.map((r) => (r.id === id ? { ...r, date: dateIso } : r)));
    // Dopo il drag-and-drop, attiviamo la vista calendario per vedere il risultato
    setViewDay(dateIso);
    setSelectedDate(dateIso);
    setIsDateSelectedFromCalendar(true); // Attiva la visualizzazione per giorno.
  }

  // Imposta il filtro per giorno. Disabilita la visualizzazione basata sul calendario.
  const setFilterDay = useCallback((day: string) => {
    setFilterDayState(day);
    setIsDateSelectedFromCalendar(false); // Disabilita la visualizzazione per giorno
  }, []);

  const setFilterMonth = useCallback((month: string) => {
    setFilterMonthState(month);
    setIsDateSelectedFromCalendar(false); // Disabilita la visualizzazione per giorno
  }, []);
  
  // // Funzione di utilità per convertire un oggetto Date in formato ISO YYYY-MM-DD.
  function toIsoDate(d: Date): string {
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  
  //Gestisce il click su un giorno specifico nel calendario.
  function onCalendarDayClick(day: number) {
    const d = new Date(calendarMonth.year, calendarMonth.month, day);
    const iso = toIsoDate(d);
    setViewDay(iso);
    setSelectedDate(iso);
    setIsDateSelectedFromCalendar(true); // Attiva la visualizzazione per giorno specifico.
  }

  // Passa al mese precedente nel calendario.
  function prevMonth() {
    setCalendarMonth(({ year, month }) => ({ year: year - (month === 0 ? 1 : 0), month: (month + 11) % 12 }));
  }
  function nextMonth() {
    setCalendarMonth(({ year, month }) => ({ year: year + (month === 11 ? 1 : 0), month: (month + 1) % 12 }));
  }

  // Formatta una data ISO per la visualizzazione all'utente.
  function formatDateDisplay(iso: string) {
    try {
      // Aggiunge 'T00:00' per assicurarsi che la data sia interpretata nel fuso locale come inizio giorno.
      return new Date(iso + "T00:00").toLocaleDateString("it-IT"); 
    } catch {
      return iso;
    }
  }

  // Lista promemoria per il giorno selezionato
  const remindersForViewDay = useMemo(() => {
    return items.filter((r) => r.date === viewDay);
  }, [items, viewDay]);

  // Lista promemoria filtrati
  const filteredItems = useMemo(() => {
    let filtered = items;
    if (filterDay) {
      filtered = filtered.filter((r) => new Date(r.date).getDate().toString() === filterDay);
    }
    if (filterMonth) {
      filtered = filtered.filter((r) => new Date(r.date).getMonth().toString() === (parseInt(filterMonth) - 1).toString());
    }
    return filtered;
  }, [items, filterDay, filterMonth]);
  
  // Ritorna i nuovi stati e funzioni
  return {
    items,
    setItems,
    selectedDate,
    setSelectedDate,
    viewDay,
    setViewDay,
    remindersForViewDay,  // Lista per la visualizzazione giornaliera specifica
    filteredItems,  // Lista filtrata (usata quando i filtri sono attivi)
    filterDay,
    setFilterDay,
    filterMonth,
    setFilterMonth,
    calendarMonth,
    setCalendarMonth,
    editing,
    setEditing,
    showModal,
    setShowModal,
    sidebarOpen,
    setSidebarOpen,
    isDateSelectedFromCalendar, // Stato chiave per determinare quale lista mostrare
    setIsDateSelectedFromCalendar,
    openNew,
    openEdit,
    closeModal,
    saveEdit,
    removeReminderConfirm,
    monthName,
    moveReminderToDate,
    onCalendarDayClick,
    prevMonth,
    nextMonth,
    formatDateDisplay,
  };
}