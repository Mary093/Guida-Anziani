import React from "react";
import { useAuth } from "../../AuthContext";
import "./CSS/Promemoria.css";
import { usePromemoriaViewModel } from "./ViewModel/PromemoriaViewModel";
import Calendar from "./Calendar";
import ReminderModal from "./ReminderModal";

export default function Promemoria() {
  // Ottiene lo stato di autenticazione.
  const { isAuthenticated } = useAuth();
  // Inizializza l'Hook ViewModel e ottiene tutti gli stati e le funzioni (vm).
  const vm = usePromemoriaViewModel();

  if (!isAuthenticated) {
    return (
      <div className="section">
        <div className="container">
          <div className="notification is-warning">Devi effettuare il login per visualizzare i promemoria.</div>
        </div>
      </div>
    );
  }

  // helper per l'inizio del drag-and-drop su un elemento promemoria.
  // Salva l'ID del promemoria nell'oggetto dataTransfer.
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move"; // Indica che l'azione consentita è lo spostamento.
  };

  // Controlla se almeno uno dei filtri generici (per giorno o mese) è attivo.
  const isFilterActive = vm.filterDay || vm.filterMonth;

  // Default: lista completa di tutti i promemoria, ordinati per data.
  let currentList = vm.items
    .slice()  //Crea una copia per poter ordinare senza mutare lo stato originale.
    .sort((a, b) => a.date.localeCompare(b.date));

  let listTitle = "Tutti i Promemoria";

  // Se la data è stata selezionata dal calendario (vista specifica per giorno).
  if (vm.isDateSelectedFromCalendar) {
    currentList = vm.remindersForViewDay;
    listTitle = `Promemoria per il giorno: ${vm.formatDateDisplay(vm.viewDay)}`;
  }
  // Se sono attivi i filtri generici (selezioni a tendina).
  else if (isFilterActive) {
    currentList = vm.filteredItems
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date));
    listTitle = "Elenco Filtrato";
  }

  return (
    <div className="reminder-root">
      <div className="reminder-header">
        <h2>Promemoria</h2>

        <div className="reminder-controls">
          {/* Pulsante Aggiungi promemoria */}
          <button className="button is-primary" onClick={() => vm.openNew()}>
            Aggiungi promemoria
          </button>

          <div className="filters">
            <select value={vm.filterDay} onChange={(e) => vm.setFilterDay(e.target.value)}>
              <option value="">Tutti i giorni</option>
              {Array.from({ length: 31 }).map((_, i) => (
                <option key={i} value={(i + 1).toString()}>
                  {i + 1}
                </option>
              ))}
            </select>

            {/* Filtro per mese. */}
            <select value={vm.filterMonth} onChange={(e) => vm.setFilterMonth(e.target.value)}>
              <option value="">Tutti i mesi</option>
              {Array.from({ length: 12 }).map((_, i) => (
                <option key={i} value={(i + 1).toString()}>
                  {vm.monthName(i)}
                </option>
              ))}
            </select>
            {/* Tasto Apri calendario */}
            <button
              className="button is-primary"
              onClick={() => vm.setSidebarOpen(true)}
              title="Apri calendario laterale"
            >
              Apri calendario
            </button>
          </div>
        </div>
      </div>

      <div className="reminder-body">
        <div className="reminder-left">

          {/* Intestazione dinamica della lista (Mostra il titolo determinato dalla logica precedente) */}
          <div className="list-head" style={{ marginTop: '0' }}>
            <strong>{listTitle}</strong>
            {/* Pulsante per tornare all'elenco completo solo se la vista è filtrata dal calendario */}
            {vm.isDateSelectedFromCalendar && (
              <button
                className="button is-light"
                onClick={() => vm.setIsDateSelectedFromCalendar(false)}
                style={{ marginLeft: '10px' }}
              >
                Mostra Tutti
              </button>
            )}
          </div>

          {/* Corpo della lista: itera su `currentList` */}
          <div className="day-list">
            <div className="day-list-body">
              {currentList.length === 0 ? (
                <div className="empty">Nessun promemoria trovato.</div>
              ) : (
                currentList.map((r) => (
                  <div
                    key={r.id}
                    className="rem-item box"
                    draggable  // Rende l'elemento trascinabile
                    onDragStart={(e) => handleDragStart(e, r.id)}  // Avvia il drag
                    role="button"
                    aria-grabbed="false"
                  >
                    <div className="rem-main">
                      <div className="rem-title">{r.title}</div>
                      <div className="rem-date">
                        {/* Visualizza la data formattata e l'ora, se presente. */}
                        {vm.formatDateDisplay(r.date)}
                        {r.time ? ` — ${r.time}` : ""}
                      </div>
                    </div>
                    <div className="rem-note">{r.note}</div>
                    <div className="rem-actions">
                      <button
                        className="button"
                        onClick={() => vm.openEdit(r)}  // Apre il modal in modalità modifica.
                      >
                        Modifica
                      </button>
                      <button className="button is-light" onClick={() => vm.removeReminderConfirm(r.id)}>
                        Rimuovi
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* tendina laterale (Calendario) */}
        {/* Overlay che si attiva quando la sidebar è aperta, per chiuderla al click fuori. */}
        {vm.sidebarOpen && <div className="sidebar-overlay" onClick={() => vm.setSidebarOpen(false)} />}
        {/* La classe `open` gestisce la visibilità e l'animazione della sidebar. */}
        <aside className={`reminder-sidebar ${vm.sidebarOpen ? "open" : ""}`} aria-hidden={!vm.sidebarOpen}>
          <div className="sidebar-header">
            <strong>Calendario</strong>
            <button className="button is-light" onClick={() => vm.setSidebarOpen(false)}>Chiudi</button>
          </div>
          <div className="sidebar-body">
            <Calendar
              calendarMonth={vm.calendarMonth}
              items={vm.items}
              selectedDate={vm.selectedDate}
              onPrev={vm.prevMonth}
              onNext={vm.nextMonth}
              onDayClick={vm.onCalendarDayClick}  // Gestisce il click su un giorno specifico.
              monthName={vm.monthName}
              onDropReminder={(id, dateIso) => vm.moveReminderToDate(id, dateIso)}  // Gestisce il rilascio (drop) di un promemoria su un giorno.
            />
          </div>
        </aside>
      </div>

      {/* Modal di modifica/creazione promemoria. Mostrato/nascosto tramite lo stato `vm.showModal`. */}
      <ReminderModal editing={vm.editing} show={vm.showModal} onClose={() => vm.closeModal()} onSave={(payload) => vm.saveEdit(payload)} onDelete={(id) => vm.removeReminderConfirm(id)} />
    </div>
  );
}