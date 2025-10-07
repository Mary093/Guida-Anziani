/**
 * Guida: Rinnovare Carta d'Identità
 * 
 * Componente che fornisce una guida passo-passo per il rinnovo della carta d'identità.
 * Ogni fase può essere espansa/collassata individualmente e segnata come completata.
 * Il progresso viene salvato automaticamente nel localStorage.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './guide.css';

// Tipo per definire una singola fase della guida
type Phase = {
  id: string;              // Identificativo univoco della fase
  title: string;           // Titolo della fase mostrato all'utente
  intro: string;           // Introduzione descrittiva della fase
  reminders: string[];     // Lista di promemoria/passaggi da seguire
  notes?: Array<{ label: string; content: string }>; // Note aggiuntive opzionali
};

// Tipo per le opzioni di supporto disponibili
type SupportOption = {
  id: string;              // Identificativo univoco dell'opzione
  title: string;           // Titolo dell'opzione di supporto
  description: string;     // Descrizione dettagliata del supporto offerto
};

const phases: Phase[] = [
  {
    id: "verifica",
    title: "Fase 1 — Controlliamo insieme la scadenza della tua carta d'identità",
    intro:
      "Iniziamo con calma controllando la tua carta d'identità attuale. Non c'è fretta: prendiamoci il tempo per capire cosa serve fare e quando.",
    reminders: [
      "Prendi la tua carta d'identità e cerca la data di scadenza stampata sopra.",
      "Se la carta scade entro 60 giorni o è già scaduta, dovrai rinnovarla.",
      "Le carte d'identità elettroniche (CIE) hanno scadenza di 10 anni, quelle cartacee di 5 anni.",
    ],
    notes: [
      {
        label: "Se non riesci a leggere la data:",
        content: "chiedi a un familiare di aiutarti o vai in comune: gli operatori sapranno dirti se la carta è ancora valida.",
      },
    ],
  },
  {
    id: "preparazione",
    title: "Fase 2 — Prepariamo tutti i documenti necessari",
    intro:
      "Ora raccogliamo tutto ciò che ci servirà per il rinnovo. Avere i documenti pronti rende tutto più semplice e ci fa sentire più organizzati.",
    reminders: [
      "Carta d'identità attuale (anche se scaduta) e codice fiscale.",
      "Due foto tessera recenti identiche (se non le hai, puoi farle in molte farmacie o tabaccherie).",
      "Autocertificazione di residenza (se richiesta dal tuo comune).",
    ],
    notes: [
      {
        label: "Per le foto tessera:",
        content: "devono essere a colori, recenti, con sfondo bianco e formato 35x45 mm. Se non ne hai, non preoccuparti: molti comuni offrono questo servizio.",
      },
    ],
  },
  {
    id: "prenotazione",
    title: "Fase 3 — Prenotiamo l'appuntamento",
    intro:
      "Per richiedere o rinnovare la carta d'identità serve sempre un appuntamento. Molti comuni permettono di prenotare online o telefonicamente.",
    reminders: [
      "Contatta l'ufficio anagrafe del tuo comune per prenotare un appuntamento.",
      "Puoi chiamare telefonicamente o prenotare online se il comune offre questo servizio.",
      "Porta con te tutti i documenti preparati per evitare di dover tornare.",
    ],
    notes: [
      {
        label: "Se hai urgenze:",
        content: "spiega la situazione all'operatore: alcuni comuni hanno appuntamenti d'urgenza per casi particolari.",
      },
    ],
  },
  {
    id: "richiesta",
    title: "Fase 4 — Presentiamo la richiesta di rinnovo",
    intro:
      "Il giorno dell'appuntamento, presentiamoci con calma all'ufficio anagrafe. L'operatore ti aiuterà a compilare tutti i moduli necessari.",
    reminders: [
      "Arriva con un po' di anticipo per non sentirti di fretta.",
      "L'operatore ti farà compilare il modulo di richiesta con tutti i tuoi dati personali.",
      "Dovrai firmare il modulo e pagare il costo del rilascio (circa 22 euro per la CIE).",
    ],
    notes: [
      {
        label: "Durante la compilazione:",
        content: "non esitare a chiedere all'operatore di spiegarti ogni campo che non ti è chiaro. È normale avere domande.",
      },
    ],
  },
  {
    id: "attesa",
    title: "Fase 5 — Aspettiamo insieme la nuova carta d'identità",
    intro:
      "Dopo aver presentato la richiesta, non resta che aspettare. I tempi sono indicativi, ma la tua nuova carta d'identità arriverà.",
    reminders: [
      "I tempi di rilascio sono generalmente di 15-30 giorni lavorativi per la CIE.",
      "La nuova carta può arrivare a casa per posta o dovrai ritirarla presso l'ufficio anagrafe.",
      "Riceverai un codice di tracciamento per seguire l'evoluzione della pratica.",
    ],
    notes: [
      {
        label: "Durante l'attesa:",
        content: "puoi continuare a usare la vecchia carta d'identità se non è ancora scaduta. Conserva la ricevuta della richiesta.",
      },
    ],
  },
  {
    id: "ricevimento",
    title: "Fase 6 — Riceviamo la nuova carta d'identità",
    intro:
      "Quando arriva la nuova carta d'identità, è un momento importante. Verifichiamo insieme che tutto sia corretto e prepariamo tutto per il futuro.",
    reminders: [
      "Controlla che tutti i tuoi dati siano corretti sulla nuova carta d'identità.",
      "Verifica la nuova data di scadenza e segnala sul calendario quando sarà il prossimo rinnovo.",
      "Se hai cambiato indirizzo, aggiorna anche altri documenti che potrebbero essere interessati.",
    ],
    notes: [
      {
        label: "Per il futuro:",
        content: "metti un promemoria nel calendario o chiedi a un familiare di ricordarti quando si avvicina la prossima scadenza.",
      },
    ],
  },
];

const supportOptions: SupportOption[] = [
  {
    id: "ufficio-anagrafe",
    title: "Ufficio Anagrafe",
    description:
      "Gli operatori dell'ufficio anagrafe possono aiutarti a prenotare appuntamenti, compilare domande e rispondere a tutte le tue domande.",
  },
  {
    id: "farmacia",
    title: "Farmacie e tabaccherie",
    description:
      "Molte farmacie e tabaccherie offrono il servizio fotografico per le foto tessera richieste per la carta d'identità.",
  },
];

export default function GuidaCartaIdentita() {
  // Stati del componente
  const [completedPhases, setCompletedPhases] = useState<string[]>([]);  // Fasi completate dall'utente
  const [expandedPhases, setExpandedPhases] = useState<string[]>(phases.map(p => p.id)); // Fasi attualmente espanse (tutte all'inizio)
  const [isProgressFixed, setIsProgressFixed] = useState(false);  // Determina se la barra di progresso è fissa in alto

  /**
   * Alterna lo stato di espansione/collasso di una singola fase
   * @param phaseId - ID della fase da espandere/collassare
   */
  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev =>
      prev.includes(phaseId)
        ? prev.filter(id => id !== phaseId)  // Se già espansa, rimuovila (collassa)
        : [...prev, phaseId]                  // Altrimenti aggiungila (espandi)
    );
  };

  /**
   * Espande o collassa tutte le fasi contemporaneamente
   */
  const toggleAll = () => {
    if (expandedPhases.length === phases.length) {
      setExpandedPhases([]);  // Se tutte espanse, collassa tutto
    } else {
      setExpandedPhases(phases.map(p => p.id));  // Altrimenti espandi tutto
    }
  };

  /**
   * Segna una fase come completata o non completata
   * @param phaseId - ID della fase da segnare
   * @param e - Evento del mouse (per evitare la propagazione)
   */
  const toggleComplete = (phaseId: string, e: React.MouseEvent) => {
    e.stopPropagation();  // Evita che il click si propaghi al titolo
    setCompletedPhases(prev =>
      prev.includes(phaseId)
        ? prev.filter(id => id !== phaseId)  // Se già completata, rimuovi il segno
        : [...prev, phaseId]                  // Altrimenti segnala come completata
    );
  };

  // Calcola la percentuale di progresso basata sulle fasi completate
  const progress = (completedPhases.length / phases.length) * 100;

  // Carica il progresso salvato dal localStorage all'avvio del componente
  useEffect(() => {
    const savedProgress = localStorage.getItem('guida-carta-identita-progress');
    if (savedProgress) {
      setCompletedPhases(JSON.parse(savedProgress));
    }
  }, []);

  // Salva automaticamente il progresso nel localStorage ogni volta che cambia
  useEffect(() => {
    localStorage.setItem('guida-carta-identita-progress', JSON.stringify(completedPhases));
  }, [completedPhases]);

  // Gestisce lo scroll per rendere la barra di progresso fissa dopo 150px
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsProgressFixed(scrollTop > 150);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="guide-container">
      <h1 className="title is-3 guide-title">Guida: Rinnovare Carta d'Identità</h1>

      <p className="guide-intro">
        Rinnovare la carta d'identità è una procedura importante per mantenere i tuoi documenti sempre aggiornati. Questa guida ti accompagna passo dopo passo,
        con un linguaggio semplice e tempi distesi. È pensata per chi preferisce ricevere spiegazioni chiare,
        magari insieme a un familiare o a un amico fidato.
      </p>

      <div className={`guide-progress ${isProgressFixed ? 'guide-progress-fixed' : ''}`}>
        <div className="guide-progress-label">
          <span>Progresso</span>
          <span className="guide-progress-percentage">{Math.round(progress)}%</span>
        </div>
        <div className="guide-progressbar-track">
          <div
            className="guide-progressbar-bar"
            style={{ '--progress-width': `${progress}%`, width: `${progress}%` } as React.CSSProperties}
          />
        </div>
        <button onClick={toggleAll} className="button is-small is-light" style={{ marginTop: '10px' }}>
          {expandedPhases.length === phases.length ? '▲ Riduci tutto' : '▼ Espandi tutto'}
        </button>
      </div>

      {/* Sezione principale con tutte le fasi della guida */}
      <div className="guide-story">
        {phases.map((phase, index) => {
          // Determina lo stato della fase corrente
          const isCompleted = completedPhases.includes(phase.id);
          const isExpanded = expandedPhases.includes(phase.id);

          return (
            <section
              key={phase.id}
              className={`guide-story-section ${isCompleted ? 'completed' : ''} ${isExpanded ? 'expanded' : 'collapsed'}`}
            >
              <div
                className="guide-story-number"
                aria-hidden="true"
                onClick={(e) => toggleComplete(phase.id, e)}
                title={isCompleted ? "Segna come non completata" : "Segna come completata"}
              >
                {isCompleted ? '✓' : index + 1}
              </div>
              <div className="guide-story-panel">
                <h2
                  className="guide-story-title"
                  onClick={() => togglePhase(phase.id)}
                >
                  {phase.title}
                  <span className="guide-expand-icon">{isExpanded ? '▲' : '▼'}</span>
                </h2>
                {isExpanded ? (
                  <>
                    <p className="guide-story-intro">{phase.intro}</p>
                    <ul className="guide-story-list">
                      {phase.reminders.map((reminder) => (
                        <li key={reminder}>{reminder}</li>
                      ))}
                    </ul>
                    {phase.notes?.map((note, noteIndex) => (
                      <div key={noteIndex} className="guide-story-note">
                        <strong>{note.label}</strong> {note.content}
                      </div>
                    ))}
                  </>
                ) : (
                  <div style={{ padding: '15px', textAlign: 'center' }}>
                    <button
                      onClick={() => togglePhase(phase.id)}
                      className="button is-small is-info is-light"
                    >
                      ▼ Mostra dettagli
                    </button>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <aside className="guide-support">
        <h2 className="guide-support-heading">Hai bisogno di una mano?</h2>
        <p className="guide-support-text">
          Se preferisci condividere questi passaggi con qualcuno, scegli l'opzione che senti più vicina. Essere accompagnati
          rende tutto più leggero e ti dà maggiore sicurezza in una procedura importante come questa.
        </p>
        <div className="guide-support-cards">
          {supportOptions.map((option) => (
            <div key={option.id} className="guide-support-card">
              <div className="guide-support-title">{option.title}</div>
              <p>{option.description}</p>
              {(option.id === 'ufficio-anagrafe' || option.id === 'farmacia') && (
                <Link to="/trova-struttura" className="guide-support-link">
                  🗺️ Trova strutture vicine
                </Link>
              )}
            </div>
          ))}
        </div>
      </aside>

      <div className="guide-actions">
        <a className="button is-light custom-btn guide-btn" href="https://www.poliziadistato.it/articolo/carta-didentita-elettronica-cie" target="_blank" rel="noreferrer">
          Informazioni Carta d'Identità Elettronica
        </a>
        <a className="button is-light custom-btn guide-btn" href="https://www.interno.gov.it/it/temi/cittadinanza-e-altri-diritti-civili/carta-didentita" target="_blank" rel="noreferrer">
          Ministero dell'Interno - Carta d'Identità
        </a>
        <a className="button is-light custom-btn guide-btn" href="#">
          Trova Ufficio Anagrafe
        </a>
      </div>
    </div>
  );
}

