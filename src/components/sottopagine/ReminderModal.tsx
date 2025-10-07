import { useState, useEffect } from "react";
import type { ReminderItem } from "./ViewModel/PromemoriaViewModel";

type Props = {
  editing: ReminderItem | null;
  show: boolean;
  onClose: () => void;
  onSave: (item: ReminderItem) => void;
  onDelete: (id: string) => void;
};

export default function ReminderModal({ editing, show, onClose, onSave, onDelete }: Props) {
  const [local, setLocal] = useState<ReminderItem | null>(editing);

  useEffect(() => {
    setLocal(editing);
  }, [editing]);

  if (!show || !local) return null;

  return (
    <div className="modal is-active">
      <div className="modal-background" onClick={onClose}></div>
      <div className="modal-card">
        <header className="modal-card-head">
          <p className="modal-card-title">{local.id ? "Modifica promemoria" : "Aggiungi promemoria"}</p>
          <button className="delete" aria-label="close" onClick={onClose}></button>
        </header>

        <section className="modal-card-body">
          <div className="field">
            <label className="label">Titolo</label>
            <div className="control">
              <input className="input" value={local.title} onChange={(e) => setLocal({ ...local, title: e.target.value })} />
            </div>
          </div>

          <div className="field is-horizontal">
            <div className="field-body">
              <div className="field">
                <label className="label">Data</label>
                <div className="control">
                  <input type="date" className="input" value={local.date} onChange={(e) => setLocal({ ...local, date: e.target.value })} />
                </div>
              </div>

              <div className="field">
                <label className="label">Orario</label>
                <div className="control">
                  <input type="time" className="input" value={local.time ?? ""} onChange={(e) => setLocal({ ...local, time: e.target.value })} />
                </div>
              </div>
            </div>
          </div>

          <div className="field">
            <label className="label">Nota</label>
            <div className="control">
              <textarea className="textarea" value={local.note} onChange={(e) => setLocal({ ...local, note: e.target.value })}></textarea>
            </div>
          </div>
        </section>

        <footer className="modal-card-foot">
          <button className="button is-primary" onClick={() => onSave(local)}>Salva</button>
          <button className="button" onClick={onClose}>Annulla</button>
          {local.id && <button className="button is-light" onClick={() => { if (confirm("Rimuovere promemoria?")) onDelete(local.id); }}>Rimuovi</button>}
        </footer>
      </div>
    </div>
  );
}
