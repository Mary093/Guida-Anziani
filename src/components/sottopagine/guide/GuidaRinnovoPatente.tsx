/**
 * Guida: Rinnovare la Patente di Guida
 * 
 * Componente che fornisce una guida passo-passo per il rinnovo della patente di guida.
 * Supporta tracciamento del progresso e gestione dello stato di espansione.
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
    title: "Fase 1 — Controlliamo insieme la scadenza della tua patente",
    intro:
      "Iniziamo con calma controllando la tua patente attuale. Non c'è fretta: prendiamoci il tempo per capire cosa serve fare e quando.",
    reminders: [
      "Prendi la tua patente e cerca la data di scadenza stampata sopra.",
      "Se la patente scade entro 60 giorni o è già scaduta, dovrai rinnovarla.",
      "Se hai più di 70 anni, il rinnovo va fatto ogni 2 anni; se hai meno di 70 anni, ogni 10 anni.",
    ],
    notes: [
      {
        label: "Se non riesci a leggere la data:",
        content: "chiedi a un familiare di aiutarti o vai in un'autoscuola: loro sapranno dirti se la patente è ancora valida.",
      },
    ],
  },
  {
    id: "preparazione",
    title: "Fase 2 — Prepariamo tutti i documenti necessari",
    intro:
      "Ora raccogliamo tutto ciò che ci servirà per il rinnovo. Avere i documenti pronti rende tutto più semplice e ci fa sentire più organizzati.",
    reminders: [
      "Patente attuale (anche se scaduta) e documento d'identità valido.",
      "Codice fiscale e tessera sanitaria.",
      "Due foto tessera recenti identiche (se non le hai, puoi farle in molte farmacie o tabaccherie).",
    ],
    notes: [
      {
        label: "Per le foto tessera:",
        content: "devono essere a colori, recenti, con sfondo bianco e formato 35x45 mm. Se non ne hai, non preoccuparti: molte autoscuole offrono questo servizio.",
      },
    ],
  },
  {
    id: "visita",
    title: "Fase 3 — Prenotiamo la visita medica",
    intro:
      "Per rinnovare la patente serve sempre una visita medica. Non è nulla di complicato: il medico verificherà che tu possa guidare in sicurezza.",
    reminders: [
      "Prenota una visita presso un medico della commissione medica locale o un'autoscuola abilitata.",
      "La visita include controllo della vista, dell'udito e delle capacità di reazione.",
      "Porta con te eventuali certificati medici se hai patologie che potrebbero influenzare la guida.",
    ],
    notes: [
      {
        label: "Se porti occhiali o lenti:",
        content: "ricorda di portarli alla visita: il medico dovrà verificare che tu veda bene con le correzioni.",
      },
    ],
  },
  {
    id: "domanda",
    title: "Fase 4 — Presentiamo la domanda di rinnovo",
    intro:
      "Ora presentiamo la richiesta di rinnovo. Puoi farlo online, di persona o tramite autoscuola: scegli il modo che ti fa sentire più sicuro.",
    reminders: [
      "Compila il modulo di richiesta rinnovo con tutti i tuoi dati personali.",
      "Allega il certificato medico di idoneità alla guida ottenuto dalla visita.",
      "Presenta tutto presso la motorizzazione civile o invia online se hai SPID/CIE.",
    ],
    notes: [
      {
        label: "Se vai di persona:",
        content: "l'operatore ti aiuterà a verificare che la domanda sia compilata correttamente e completa di tutti gli allegati.",
      },
    ],
  },
  {
    id: "attesa",
    title: "Fase 5 — Aspettiamo insieme la nuova patente",
    intro:
      "Dopo aver presentato la domanda, non resta che aspettare. I tempi sono indicativi, ma la tua nuova patente arriverà.",
    reminders: [
      "I tempi di rilascio sono generalmente di 30-60 giorni lavorativi.",
      "La nuova patente può arrivare a casa per posta o dovrai ritirarla presso la motorizzazione.",
      "Conserva la ricevuta della richiesta: ti servirà se dovessi fare verifiche o se ci fossero ritardi.",
    ],
    notes: [
      {
        label: "Durante l'attesa:",
        content: "puoi continuare a guidare con la vecchia patente se non è ancora scaduta. Se è scaduta, non guidare fino al ricevimento della nuova.",
      },
    ],
  },
  {
    id: "ricevimento",
    title: "Fase 6 — Riceviamo la nuova patente",
    intro:
      "Quando arriva la nuova patente, è un momento di soddisfazione. Verifichiamo insieme che tutto sia corretto e prepariamo tutto per continuare a guidare in sicurezza.",
    reminders: [
      "Controlla che tutti i tuoi dati siano corretti sulla nuova patente.",
      "Verifica la nuova data di scadenza e segnala sul calendario quando sarà il prossimo rinnovo.",
      "Se hai cambiato indirizzo, aggiorna anche la carta di circolazione del veicolo.",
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
    id: "autoscuola",
    title: "Autoscuole",
    description:
      "Le autoscuole offrono servizio completo per il rinnovo patente: prenotano visite mediche, compilano domande e seguono tutta la pratica.",
  },
  {
    id: "motorizzazione",
    title: "Sportelli motorizzazione",
    description:
      "Gli operatori della motorizzazione civile possono aiutarti a compilare la domanda e rispondere a tutte le tue domande sul processo.",
  },
];

export default function GuidaRinnovoPatente() {
  const [completedPhases, setCompletedPhases] = useState<string[]>([]);
  const [expandedPhases, setExpandedPhases] = useState<string[]>(phases.map(p => p.id));
  const [isProgressFixed, setIsProgressFixed] = useState(false);

  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev =>
      prev.includes(phaseId)
        ? prev.filter(id => id !== phaseId)
        : [...prev, phaseId]
    );
  };

  const toggleAll = () => {
    if (expandedPhases.length === phases.length) {
      setExpandedPhases([]);
    } else {
      setExpandedPhases(phases.map(p => p.id));
    }
  };

  const toggleComplete = (phaseId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedPhases(prev =>
      prev.includes(phaseId)
        ? prev.filter(id => id !== phaseId)
        : [...prev, phaseId]
    );
  };

  const progress = (completedPhases.length / phases.length) * 100;

  useEffect(() => {
    const savedProgress = localStorage.getItem('guida-patente-progress');
    if (savedProgress) {
      setCompletedPhases(JSON.parse(savedProgress));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('guida-patente-progress', JSON.stringify(completedPhases));
  }, [completedPhases]);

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
      <h1 className="title is-3 guide-title">Guida: Rinnovare la Patente di Guida</h1>

      <p className="guide-intro">
        Rinnovare la patente di guida è una procedura importante per continuare a guidare in sicurezza. Questa guida ti accompagna passo dopo passo,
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

      <div className="guide-story">
        {phases.map((phase, index) => {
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
              {(option.id === 'autoscuola' || option.id === 'motorizzazione') && (
                <Link to="/trova-struttura" className="guide-support-link">
                  📍 Trova strutture vicine
                </Link>
              )}
            </div>
          ))}
        </div>
      </aside>

      <div className="guide-actions">
        <a className="button is-light custom-btn guide-btn" href="https://www.ilportaledellautomobilista.it" target="_blank" rel="noreferrer">
          Portale dell'Automobilista
        </a>
        <a className="button is-light custom-btn guide-btn" href="https://www.mit.gov.it" target="_blank" rel="noreferrer">
          Ministero delle Infrastrutture e Trasporti
        </a>
        <a className="button is-light custom-btn guide-btn" href="/trova-struttura">
          Trova Autoscuola/Motorizzazione
        </a>
      </div>
    </div>
  );
}

