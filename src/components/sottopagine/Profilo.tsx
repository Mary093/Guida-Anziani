import { useRef } from "react";
import { useProfileViewModel } from "./ViewModel/ProfiloViewModel";
import type { UserProfile } from "./ViewModel/ProfiloViewModel";
import "./CSS/Profilo.css";

// Definizione delle proprietà che il componente accetta.
type Props = {
  apiBaseUrl?: string; // URL base per le chiamate API (opzionale).
  getAuthHeader?: () => { Authorization: string } | null; //Funzione per ottenere l'header di autorizzazione.
  initialProfile?: UserProfile | null; // Dati profilo iniziali, se disponibili.
};

export default function Profilo({ apiBaseUrl, getAuthHeader, initialProfile }: Props) {
  // Inizializza il ViewModel per la logica di stato, fetching, salvataggio e validazione.
  const vm = useProfileViewModel({ apiBaseUrl, getAuthHeader, initialProfile });
  // Ref per accedere all'elemento input type="file" nascosto, usato per l'upload dell'avatar.
  const fileRef = useRef<HTMLInputElement | null>(null);

  if (vm.loading) return <div className="notification is-info">Caricamento profilo...</div>;

  // Alias per i dati del profilo, con fallback a oggetto vuoto.
  const p = vm.profile ?? {};

  return (
    <div className="section profile-app">
      <div className="container profile">
        <h1 className="title">Il mio profilo</h1>

        {/*Visualizza messaggi di errore e di successo gestiti dal ViewModel.*/}
        {vm.error && <div className="notification is-danger">{vm.error}</div>}
        {vm.successMessage && <div className="notification is-success">{vm.successMessage}</div>}

        <div className="columns">
          {/* Colonna sinistra: avatar con upload/rimuovi */}
          <div className="column is-one-quarter">
            <div className="box has-text-centered">
              <div className="avatar-wrap" style={{ marginBottom: 12 }}>
              {/*Mostra l'avatar se presente (come data URL base64)*/}
                {p.avatarBase64 ? (
                  <img src={p.avatarBase64} alt="avatar" />
                ) : (
                   // Placeholder se l'avatar non è presente.
                  <div className="avatar-placeholder"><strong>Avatar</strong></div>
                )}
              </div>

              <div className="buttons is-centered">
                <button className="button is-small" onClick={() => fileRef.current?.click()}>Carica immagine</button>
                {/*Rimuove l'avatar impostando il campo nel ViewModel a undefined.*/}
                <button className="button is-small is-light" onClick={() => { vm.updateField("avatarBase64", undefined); }}>
                  Rimuovi
                </button>
              </div>

              {/* File input nascosto: trigger da pulsante */}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                 // Listener per la selezione del file: legge il file e lo carica come base64.
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  try {
                    // Delega al ViewModel la logica per la conversione del file in base64 e l'aggiornamento dello stato.
                    await vm.uploadAvatarFromFile(f);
                  } catch (err) {
                    console.error(err);
                    alert("Impossibile leggere l'immagine.");
                  }
                }}
              />
            </div>
          </div>

          <div className="column">
            <div className="box">
              <div className="columns is-multiline">
                <div className="column is-half">
                  <label className="label">Nome</label>
                  <div className="control">
                  {/*Input bindato al ViewModel, con classe is-danger per errori di validazione*/}
                    <input className={`input ${vm.validationErrors.nome ? "is-danger" : ""}`} value={p.nome ?? ""} onChange={(e) => vm.updateField("nome", e.target.value)} />
                  </div>
                  {/*Mostra il messaggio di errore di validazione specifico per il campo*/}
                  {vm.validationErrors.nome && <p className="help is-danger">{vm.validationErrors.nome}</p>}
                </div>

                <div className="column is-half">
                  <label className="label">Cognome</label>
                  <div className="control">
                    <input className={`input ${vm.validationErrors.cognome ? "is-danger" : ""}`} value={p.cognome ?? ""} onChange={(e) => vm.updateField("cognome", e.target.value)} />
                  </div>
                  {vm.validationErrors.cognome && <p className="help is-danger">{vm.validationErrors.cognome}</p>}
                </div>

                <div className="column is-half">
                  <label className="label">Email</label>
                  <div className="control">
                    <input className={`input ${vm.validationErrors.email ? "is-danger" : ""}`} value={p.email ?? ""} onChange={(e) => vm.updateField("email", e.target.value)} />
                  </div>
                  {vm.validationErrors.email && <p className="help is-danger">{vm.validationErrors.email}</p>}
                </div>

                <div className="column is-half">
                  <label className="label">Telefono</label>
                  <div className="control">
                    <input className="input" value={p.telefono ?? ""} onChange={(e) => vm.updateField("telefono", e.target.value)} />
                  </div>
                </div>

                <div className="column is-one-third">
                  <label className="label">Data di nascita</label>
                  <div className="control">
                    <input type="date" className="input" value={p.dataNascita ?? ""} onChange={(e) => vm.updateField("dataNascita", e.target.value)} />
                  </div>
                </div>

                <div className="column is-one-third">
                  <label className="label">Codice Fiscale</label>
                  <div className="control">
                    <input className={`input ${vm.validationErrors.codiceFiscale ? "is-danger" : ""}`} value={p.codiceFiscale ?? ""} onChange={(e) => vm.updateField("codiceFiscale", e.target.value.toUpperCase())} />
                  </div>
                  {vm.validationErrors.codiceFiscale && <p className="help is-danger">{vm.validationErrors.codiceFiscale}</p>}
                </div>

                <div className="column is-two-thirds">
                  <label className="label">Indirizzo</label>
                  <div className="control">
                    <input className="input" value={p.indirizzo ?? ""} onChange={(e) => vm.updateField("indirizzo", e.target.value)} />
                  </div>
                </div>

                <div className="column is-one-quarter">
                  <label className="label">Città</label>
                  <div className="control">
                    <input className="input" value={p.citta ?? ""} onChange={(e) => vm.updateField("citta", e.target.value)} />
                  </div>
                </div>

                <div className="column is-one-quarter">
                  <label className="label">CAP</label>
                  <div className="control">
                    <input className="input" value={p.cap ?? ""} onChange={(e) => vm.updateField("cap", e.target.value)} />
                  </div>
                </div>

                <div className="column is-one-quarter">
                  <label className="label">Provincia</label>
                  <div className="control">
                    <input className="input" value={p.provincia ?? ""} onChange={(e) => vm.updateField("provincia", e.target.value)} />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 12 }} className="buttons">
                <button className={`button is-primary ${vm.saving ? "is-loading" : ""}`} onClick={() => vm.saveProfile()}>
                  Salva
                </button>

                {/*Bottone per annullare le modifiche e ricaricare lo stato del profilo dal ViewModel (utile per ripristino)*/}
                <button className="button" onClick={() => vm.loadProfile()}>
                  Annulla (ricarica)
                </button>

                {/*Bottone dimostrativo: rimuove i dati del profilo salvati localmente (solo per la demo)*/}
                <button className="button is-light" onClick={() => {
                  vm.logoutLocal();
                  alert("Dati locali rimossi (demo).");
                }}>
                  Rimuovi locale (demo)
                </button>
              </div>
            </div>

            {vm.error && <div className="notification is-danger">{vm.error}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
