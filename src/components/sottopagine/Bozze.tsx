import { useEffect, useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import "./CSS/Bozze.css";

// Definizione della struttura dati per una singola bozza salvata.
type Draft = {
  id: string;
  moduleId: string;
  createdAt: string; // Timestamp di creazione o ultimo salvataggio.
  data: Record<string, string>; // Dati effettivi del form salvati.
  title?: string;
};

export default function Bozze() {
  // Ottiene lo stato di autenticazione e l'oggetto utente dal contesto.
  const { user, isAuthenticated } = useAuth();
   // Stato per l'array delle bozze.
  const [drafts, setDrafts] = useState<Draft[]>([]);

  // Calcola la chiave univoca per localStorage. È basata sull'ID dell'utente per isolare le bozze.
  // Se l'utente non è loggato, la chiave è null.
  const storageKey = useMemo(() => (user ? `moduli_drafts_${user.id}` : null), [user]);

  // Funzione per salvare le bozze nel localStorage e aggiornare lo stato.
  const persistDrafts = useCallback(
    (nextDrafts: Draft[]) => {
      try {
        // Previene il salvataggio se la chiave di storage non è stata determinata (utente non loggato).
        if (!storageKey) {
          console.warn("Persistenza bozze utente non autenticato, ignorata.");
          return;
        }
        // Salva l'array di bozze serializzato in JSON.
        localStorage.setItem(storageKey, JSON.stringify(nextDrafts));
        // Aggiorna lo stato React dopo il salvataggio locale.
        setDrafts(nextDrafts);
      } catch (e) {
        console.warn("Impossibile salvare bozze locali", e, storageKey);
      }
    },
    [storageKey]
  );

  // Carica le bozze all'avvio o al cambio di utente
  useEffect(() => {
     // Svuota lo stato se l'utente non è loggato.
    if (!storageKey) {
      setDrafts([]);
      return;
    }
    try {
      // Tenta di leggere e parsare i dati salvati.
      const raw = localStorage.getItem(storageKey);
      setDrafts(raw ? JSON.parse(raw) : []);
    } catch {
      // In caso di errore (es. dati corrotti), resetta le bozze.
      setDrafts([]);
    }
  }, [storageKey]);

  // Gestione dell'eliminazione della bozza
  const handleDeleteDraft = useCallback((draftId: string) => {
    if (window.confirm("Sei sicuro di voler eliminare questa bozza?")) {
      // Crea un nuovo array escludendo la bozza con l'ID specificato.
      const next = drafts.filter((d) => d.id !== draftId);
      persistDrafts(next);
    }
  }, [drafts, persistDrafts]);

  if (!isAuthenticated) {
    return (
      <div className="section">
        <div className="container">
          <div className="notification is-warning">Devi effettuare il login per visualizzare le bozze.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <h1 className="title">Le tue bozze</h1>
        <p className="subtitle">Gestisci qui tutte le bozze salvate.</p>

        {drafts.length === 0 ? (
          <div className="notification">Nessuna bozza salvata.</div>
        ) : (
          <div className="box">
            {/*Mappa e renderizza ogni singola bozza*/}
            {drafts.map((d) => (
              <div key={d.id} className="level draft-item" style={{ borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' }}>
                <div className="level-left">
                  <div className="level-item">
                    <div>
                      <strong className="draft-title">{d.title ?? d.id}</strong>
                      <div className="draft-info">
                        Modulo: {d.moduleId}
                        <br />
                        Salvataggio: {new Date(d.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="level-right">
                  <div className="level-item">
                  {/*Link per riaprire il modulo, passando l'ID della bozza come parametro URL*/}
                    <Link to={`/Moduli?draft=${encodeURIComponent(d.id)}`} className="button is-info is-outlined" style={{ marginRight: '10px' }}>
                      Apri
                    </Link>
                    <button
                      className="button is-danger is-outlined"
                      onClick={() => handleDeleteDraft(d.id)}
                    >
                      Elimina
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}