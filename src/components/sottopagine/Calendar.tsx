import React from "react";
import type { ReminderItem } from "./ViewModel/PromemoriaViewModel";

type Props = {
  calendarMonth: { year: number; month: number };
  items: ReminderItem[];  // L'intera lista dei promemoria.
  selectedDate: string; // La data correntemente evidenziata
  onPrev: () => void; // Funzione per navigare al mese precedente.
  onNext: () => void;
  onDayClick: (day: number) => void; // Funzione chiamata quando si clicca su un giorno valido (passa il numero del giorno).
  monthName: (m: number) => string;  // Funzione helper per convertire l'indice del mese nel suo nome.
  onDropReminder?: (reminderId: string, dateIso: string) => void;  // Handler opzionale per gestire il rilascio (drop) di un promemoria su un giorno.
};

export default function Calendar({
  calendarMonth,
  items,
  selectedDate,
  onPrev,
  onNext,
  onDayClick,
  monthName,
  onDropReminder,
}: Props) {
  const { year, month } = calendarMonth;
  const firstDay = new Date(year, month, 1).getDay(); // Giorno settimana primo giorno mese (0=Dom)
  const totalDays = new Date(year, month + 1, 0).getDate(); // Giorni totali nel mese

  // Genera celle: spazi vuoti iniziali + giorni mese
  const cells: Array<{ day: number | null; dateIso?: string }> = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: null }); // Celle vuote prima del 1° giorno
  for (let d = 1; d <= totalDays; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cells.push({ day: d, dateIso: iso });
  }

  return (
    <div className="calendar">
      <div className="calendar-head">
        <button className="nav" onClick={onPrev}>
          &lt;
        </button>
        <div className="month-label">
          {monthName(month)} {year}
        </div>
        <button className="nav" onClick={onNext}>
          &gt;
        </button>
      </div>

      <div className="calendar-grid">
        {["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab"].map((n) => (
          <div key={n} className="weekday">
            {n}
          </div>
        ))}

        {/* Mappatura delle celle (giorni del mese) */}
        {cells.map((c, idx) => {
          // Conta i promemoria presenti per la data corrente.
          const count = c.dateIso ? items.filter((it) => it.date === c.dateIso).length : 0;

          // Handler: quando un elemento trascinato entra/è sopra la cella.
          const handleDragOver = (e: React.DragEvent) => {
            // Impedisce il comportamento di default, rendendo la cella una "drop zone".
            e.preventDefault();
            (e.currentTarget as HTMLElement).classList.add("drag-over");
          };
          // Handler: quando un elemento trascinato lascia la cella.
          const handleDragLeave = (e: React.DragEvent) => {
            (e.currentTarget as HTMLElement).classList.remove("drag-over");
          };
          // Handler: quando un elemento viene rilasciato sulla cella.
          const handleDrop = (e: React.DragEvent) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).classList.remove("drag-over");
            if (!c.dateIso) return;  // Ignora il drop sulle celle vuote.
            // Recupera l'ID del promemoria trascinato.
            const id = e.dataTransfer.getData("text/plain");
            // Chiama la funzione per spostare il promemoria alla nuova data.
            if (id && onDropReminder) onDropReminder(id, c.dateIso);
          };

          return (
            <div
              key={idx}
              // Classi dinamiche: `selected` se la data è evidenziata, `has-items` se ha promemoria.
              className={`cell ${c.dateIso === selectedDate ? "selected" : ""} ${count ? "has-items" : ""}`}
              onClick={() => c.dateIso && onDayClick(c.day as number)}
              // Assegna gli handler di drag-and-drop.
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {/* Visualizza il numero del giorno (o niente se cella vuota). */}
              {c.day ?? ""}
              {/* Badge che mostra il conteggio dei promemoria. */}
              {count > 0 && <div className="day-badge">{count}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
