import { useEffect, useMemo, useState } from "react";
import { useModuliViewModel } from "./ViewModel/ModuliViewModel";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useNotification } from "../../hooks/useNotification";
import AlertNotificationContainer from "../AlertNotificationContainer";
import "./CSS/Moduli.css";

//proprietà che il componente Moduli può ricevere
type Props = {
  apiBaseUrl?: string;
  isAuthenticated?: boolean;
   //funzione per ottenere i dati di base del profilo utente.
  getUserProfile?: () => { id: string; name: string; email?: string } | null;
  //funzione da chiamare per avviare il processo di login.
  onRequestLogin?: () => void;
};

export default function Moduli({ apiBaseUrl, isAuthenticated = false, getUserProfile, onRequestLogin }: Props) {
    //Inizializza useNavigate per la navigazione.
  const navigate = useNavigate();
  //Inizializza useLocation per accedere all'oggetto URL
  const location = useLocation();
  const notify = useNotification();

  // Inizializza il ViewModel passando le funzioni di contesto
  const vm = useModuliViewModel({ getUserProfile, apiBaseUrl });
  //Stato locale per la stringa di ricerca inserita dall'utente
  const [search, setSearch] = useState("");
  //per calcolare la lista dei moduli filtrati solo quando search o vm.modules cambiano
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    //Se la ricerca è vuota, restituisce tutti i moduli.
    if (!s) return vm.modules;
    return vm.modules.filter(m =>
      m.title.toLowerCase().includes(s) ||
      (m.description ?? "").toLowerCase().includes(s)
    );
  }, [search, vm.modules]);

  useEffect(() => {
  //Se ci sono moduli caricati ma nessuno è selezionato.
    if (vm.modules.length > 0 && !vm.selectedModule) {
      vm.selectModule(vm.modules[0].id);
    }
  }, [vm.modules]);

  //Effetto per caricare una bozza se l'ID è presente nel parametro di query ?draft=ID
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const draftId = params.get("draft");
    //Controlla che le bozze siano state caricate 
    if (draftId) {
      if (vm.drafts.length > 0) {
        //Carica la bozza dal ViewModel.
        vm.loadDraft(draftId);
        //Rimuove il parametro ?draft=ID dall'URL per evitare ricaricamenti multipli, sostituendo lo stato della cronologia
        navigate(location.pathname, { replace: true });
      }
    }
  }, [location.search, vm.drafts, vm, navigate]);

  //Funzione per gestire la selezione di un modulo.
  const handleModuleSelection = (moduleId: string) => {
    vm.selectModule(moduleId);
    setSearch("");
  }

  return (
    <div className="section moduli-app">
      <div className="container">
        <h1 className="title">Moduli</h1>
        <div className="field has-addons" style={{ marginTop: 8 }}>
          <div className="control is-expanded">
            <input className="input" placeholder="Cerca modulo per nome o descrizione" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="control">
            <button className="button" onClick={() => setSearch("")}>Pulisci</button>
          </div>
        </div>

        {/*Visualizza un messaggio di errore se presente nel ViewModel*/}
        {vm.error && <div className="notification is-danger">{vm.error}</div>}
        {vm.loading && <div className="notification is-info">Caricamento...</div>}

        <div className="columns">
          <div className="column is-one-third">
            {/* INIZIO: Sezione Scegli un modulo (dropdown) */}
            <h2 className="subtitle">Scegli un modulo</h2>
            <div className="box">
              <div className="field">
                <div className="control">
                  <div className="select is-fullwidth">
                    <select
                      value={vm.selectedModule?.id || ""}
                       //Al cambio di selezione, chiama handleModuleSelection//
                      onChange={(e) => handleModuleSelection(e.target.value)}
                    >
                      {vm.modules.length === 0 && <option value="">Nessun modulo disponibile</option>}
                      {filtered.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.title} - {m.description}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* INIZIO: Sezione Bozze (semplificata e solo link) */}
            <h3 className="subtitle">Bozze</h3>
            <div className="box">
              {!isAuthenticated ? (
                <div className="is-size-7">
                  Per visualizzare o gestire le bozze effettua il login.{" "}
                  <button
                    className="button is-small is-text"
                    onClick={() => {
                      if (onRequestLogin) {
                        onRequestLogin();
                      } else {
                        navigate("/");
                        notify.info("Effettua il login per accedere alle bozze e al tuo spazio.");
                      }
                    }}
                  >
                    Login
                  </button>
                </div>
              ) : (
                <div className="level">
                  <div className="level-left">
                    <div className="is-size-7">
                      Hai **{vm.drafts.length} bozze** salvate.
                    </div>
                  </div>
                  <div className="level-right">
                    {/* Pulsante per navigare alla pagina dedicata alle bozze */}
                    <Link to="/Bozze" className="button is-small is-link">
                      Vai alle bozze
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/*Colonna destra (due terzi della larghezza)*/}
          <div className="column">
             {/*Blocco condizionale: visualizza il contenuto solo se un modulo è selezionato*/}
            {vm.selectedModule ? (
              <>
                <h2 className="subtitle">{vm.selectedModule.title}</h2>
                <p className="is-size-7">{vm.selectedModule.description}</p>

                  <div className="is-size-7" style={{ marginTop: 8, marginBottom: 8 }}>
                    Fonte: <a href="https://www.programmiaccess.com/moduli-fac-simile-da-scaricare.html?srsltid=AfmBOoo39QYfiUpppsXy1lEE_qGTNgwQZuFcWOz2Yei0zqckpgN8vVEi" target="_blank" rel="noreferrer">ProgrammiAccess – Moduli fac-simile</a>
                  </div>

                <div className="buttons">
                  <button className="button" onClick={() => vm.downloadExample(vm.selectedModule!)}>
                    Scarica esempio compilato (pubblico)
                  </button>

                  <button
                    className="button is-primary"
                    onClick={() => {
                      if (!isAuthenticated) {
                        notify.warning("Devi effettuare il login per scaricare il PDF compilato. Clicca 'Accedi' in alto.");
                        return;
                      }
                      vm.downloadCompiled(vm.selectedModule!, vm.formData)
                    }}
                    //Disabilita il pulsante se l'utente non è autenticato
                    disabled={!isAuthenticated}
                    title={!isAuthenticated ? "Login necessario per scaricare il PDF compilato" : "Scarica PDF compilato"}
                  >
                    Scarica PDF compilato
                  </button>

                  <button
                    className="button is-link"
                    onClick={async () => {
                      if (!isAuthenticated) {
                        notify.warning("Devi effettuare il login per salvare una bozza. Clicca 'Accedi' in alto.");
                        return;
                      }
                      try {
                        const draft = await vm.saveDraft(vm.selectedModule!, vm.formData);
                        notify.success(`Bozza salvata: ${draft.title}. Vai alla sezione Bozze per gestirla.`);
                      } catch (err) {
                        const message = err instanceof Error ? err.message : "Errore durante il salvataggio della bozza.";
                        notify.error(message);
                      }
                    }}
                    disabled={!isAuthenticated}
                    title={!isAuthenticated ? "Login necessario per salvare bozze" : "Salva bozza"}
                  >
                    Salva bozza
                  </button>
                </div>

                <hr />

                <h3 className="subtitle is-6">Compila i campi</h3>
                <div className="box">
                  {/* Inizia il rendering condizionale: controlla se il modulo selezionato (vm.selectedModule) ha dei campi da mostrare. */}
                  {vm.selectedModule.fields ? (
                    // Se i campi esistono, itera su ogni chiave (k) dei campi definiti.
                    Object.keys(vm.selectedModule.fields).map((k) => {
                      // Prepara il nome del campo in minuscolo per facilitare il confronto.
                      const fieldName = vm.selectedModule!.fields![k].toLowerCase();

                      // Funzione di utilità per determinare un placeholder suggerito in base al nome del campo.
                      const getPlaceholder = (fieldName: string) => {
                        if (fieldName.includes('nome') || fieldName.includes('cognome')) return 'Es. Mario Rossi';
                        if (fieldName.includes('email')) return 'Es. mario.rossi@email.it';
                        if (fieldName.includes('telefono') || fieldName.includes('cellulare')) return 'Es. 333 123 4567';
                        if (fieldName.includes('codice') && fieldName.includes('fiscale')) return 'Es. RSSMRA80A01H501U';
                        if (fieldName.includes('indirizzo')) return 'Es. Via Roma 123, 00100 Roma';
                        if (fieldName.includes('cap')) return 'Es. 00100';
                        if (fieldName.includes('città') || fieldName.includes('comune')) return 'Es. Roma';
                        if (fieldName.includes('provincia')) return 'Es. RM';
                        if (fieldName.includes('data') || fieldName.includes('nascita')) return 'Es. 01/01/1980';
                        if (fieldName.includes('iban') || fieldName.includes('conto')) return 'Es. IT60 X054 2811 1010 0000 0123 456';
                        if (fieldName.includes('note') || fieldName.includes('osservazioni')) return 'Inserisci eventuali note aggiuntive...';
                        return 'Inserisci il valore richiesto...';
                      };

                      return (
                        <div className="field" key={k}>
                          <label className="label">{vm.selectedModule!.fields![k]}</label>
                          <div className="control">
                            <input
                              className="input"
                              value={vm.formData[k] ?? ""}
                              onChange={(e) => vm.updateField(k, e.target.value)}
                              placeholder={getPlaceholder(fieldName)}
                            />
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="is-size-7">Nessun campo configurato per questo modulo.</div>
                  )}
                </div>
              </>
            ) : (
              <div className="notification">Seleziona un modulo a sinistra per iniziare.</div>
            )}
          </div>
        </div>
      </div>
      <AlertNotificationContainer notifications={notify.notifications} onRemove={notify.removeNotification} />
    </div>
  );
}