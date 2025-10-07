/**
 * Guida: Rinnovare la Tessera Sanitaria
 * 
 * Componente che fornisce una guida passo-passo per il rinnovo della tessera sanitaria.
 * Supporta espansione/collasso delle fasi e tracciamento del progresso.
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
    title: "Fase 1 — Controlliamo insieme la tua tessera",
    intro:
      "Iniziamo con calma controllando la tua tessera sanitaria attuale. Non c'è fretta: prendiamoci il tempo per capire cosa serve fare.",
    reminders: [
      "Prendi la tua tessera sanitaria e cerca la data di scadenza stampata sopra.",
      "Se la tessera scade entro 60 giorni o è già scaduta, dovrai rinnovarla.",
      "Se la tessera è ancora valida per più di 60 giorni, non c'è bisogno di fare nulla per ora.",
    ],
    notes: [
      {
        label: "Se non riesci a leggere la data:",
        content: "chiedi a un familiare di aiutarti o vai in farmacia: loro sapranno dirti se la tessera è ancora valida.",
      },
    ],
  },
  {
    id: "preparazione",
    title: "Fase 2 — Prepariamo tutti i documenti necessari",
    intro:
      "Ora raccogliamo tutto ciò che ci servirà per la richiesta. Avere i documenti pronti rende tutto più semplice e ci fa sentire più organizzati.",
    reminders: [
      "Documento d'identità valido (carta d'identità o passaporto) e codice fiscale.",
      "Una foto tessera recente (se non ne hai una, puoi farla in molte farmacie o tabaccherie).",
      "Autocertificazione di residenza (se richiesta dalla tua ASL di competenza).",
    ],
    notes: [
      {
        label: "Per la foto tessera:",
        content: "deve essere a colori, recente e con sfondo bianco. Se non ne hai una, non preoccuparti: molte ASL hanno servizi fotografici.",
      },
    ],
  },
  {
    id: "modalita",
    title: "Fase 3 — Scegliamo il modo più comodo per te",
    intro:
      "Puoi richiedere la tessera in diversi modi: scegli quello che ti fa sentire più a tuo agio. Non esiste una scelta giusta per tutti, conta quello che ti tranquillizza di più.",
    reminders: [
      "Online tramite il sito della tua ASL (se hai SPID o Carta d'Identità Elettronica).",
      "Di persona presso la tua ASL di competenza o una farmacia abilitata.",
      "Per posta raccomandata inviando il modulo compilato e i documenti richiesti.",
    ],
    notes: [
      {
        label: "Consiglio:",
        content: "se non sei sicuro con internet, vai di persona: gli operatori ti aiuteranno a compilare tutto correttamente.",
      },
    ],
  },
  {
    id: "richiesta",
    title: "Fase 4 — Compiliamo la richiesta con calma",
    intro:
      "Ora procediamo con la richiesta vera e propria. Prenditi tutto il tempo che ti serve: è importante che i dati siano corretti.",
    reminders: [
      "Compila il modulo di richiesta/rinnovo con i tuoi dati personali, usando esattamente quelli che compaiono sui documenti.",
      "Allega tutti i documenti richiesti (foto, documento d'identità, codice fiscale).",
      "Se vai di persona, porta tutto con te: l'operatore ti aiuterà a verificare che sia tutto corretto.",
    ],
    notes: [
      {
        label: "Attenzione ai dati:",
        content: "controlla che nome, cognome e codice fiscale siano scritti esattamente come sui documenti ufficiali.",
      },
    ],
  },
  {
    id: "attesa",
    title: "Fase 5 — Aspettiamo insieme la nuova tessera",
    intro:
      "Dopo aver inviato la richiesta, non resta che aspettare. I tempi sono indicativi, ma la tua tessera arriverà.",
    reminders: [
      "I tempi di rilascio sono generalmente di 15-30 giorni lavorativi.",
      "La nuova tessera può arrivare a casa per posta o dovrai ritirarla presso l'ASL.",
      "Conserva la ricevuta della richiesta: ti servirà se dovessi fare verifiche o se ci fossero ritardi.",
    ],
    notes: [
      {
        label: "Se passano più di 30 giorni:",
        content: "contatta l'ASL per verificare lo stato della pratica. Spesso è solo un piccolo ritardo burocratico.",
      },
    ],
  },
];

const supportOptions: SupportOption[] = [
  {
    id: "asl",
    title: "Sportelli ASL",
    description:
      "Gli operatori ASL possono aiutarti a compilare la richiesta, verificare i documenti e rispondere a tutte le tue domande.",
  },
  {
    id: "farmacia",
    title: "Farmacie abilitate",
    description:
      "Molte farmacie offrono il servizio di richiesta tessera sanitaria. Puoi consegnare i documenti e loro penseranno a tutto.",
  },
];

export default function GuidaTesseraSanitaria() {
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
    const savedProgress = localStorage.getItem('guida-tessera-progress');
    if (savedProgress) {
      setCompletedPhases(JSON.parse(savedProgress));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('guida-tessera-progress', JSON.stringify(completedPhases));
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
      <h1 className="title is-3 guide-title">Guida: Richiedere/Rinnovare Tessera Sanitaria</h1>

      <p className="guide-intro">
        La tessera sanitaria è il tuo documento per accedere ai servizi sanitari. Questa guida ti accompagna passo dopo passo,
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
          rende tutto più leggero e ti dà maggiore sicurezza.
        </p>
        <div className="guide-support-cards">
          {supportOptions.map((option) => (
            <div key={option.id} className="guide-support-card">
              <div className="guide-support-title">{option.title}</div>
              <p>{option.description}</p>
              {(option.id === 'asl' || option.id === 'farmacia') && (
                <Link to="/trova-struttura" className="guide-support-link">
                  📍 Trova strutture vicine
                </Link>
              )}
            </div>
          ))}
        </div>
      </aside>

      <div className="guide-actions">
        <a className="button is-light custom-btn guide-btn" href="https://sistemats1.sanita.finanze.it/portale/richiedere-il-duplicato-cittadini-ts" target="_blank" rel="noreferrer">
          Richiedi nuova Tessera Sanitaria
        </a>
        <a className="button is-light custom-btn guide-btn" href="https://www.salute.gov.it/new/" target="_blank" rel="noreferrer">
          Informazioni Ministero della Salute
        </a>
        <a className="button is-light custom-btn guide-btn" href="/trova-struttura">
          Trova ASL/Farmacia abilitata
        </a>
      </div>
    </div>
  );
}

