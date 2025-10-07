/**
 * Guida: Come ottenere e usare SPID
 * 
 * Componente che fornisce una guida passo-passo per ottenere e utilizzare SPID.
 * Include gestione dello stato di completamento e espansione delle fasi.
 * Il progresso viene salvato automaticamente nel localStorage.
 */

import { useState, useEffect } from 'react';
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
    id: "preparazione",
    title: "Fase 1 — Prepariamoci con tutto il necessario",
    intro:
      "Prima di iniziare, dedichiamo qualche minuto a raccogliere tutto ciò che ci servirà. Avere i documenti sotto mano rende il processo più semplice e ci fa sentire più tranquilli.",
    reminders: [
      "Documento d'identità valido (carta d'identità o passaporto) e tessera sanitaria o codice fiscale.",
      "Un indirizzo email che controlli regolarmente e un numero di telefono cellulare.",
      "Prepara un foglio per annotare le informazioni importanti durante il processo.",
    ],
    notes: [
      {
        label: "Se hai dubbi sui documenti:",
        content: "chiedi a un familiare o al tuo medico di base di aiutarti a verificare che siano tutti in regola.",
      },
    ],
  },
  {
    id: "scelta",
    title: "Fase 2 — Scegliamo il fornitore che ci ispira più fiducia",
    intro:
      "SPID è offerto da diversi fornitori (come Poste Italiane, TIM, Aruba). Scegli quello che ti fa sentire più sicuro: non c'è una scelta migliore, conta quello che ti tranquillizza di più.",
    reminders: [
      "Visita il sito spid.gov.it per vedere tutti i fornitori disponibili e le loro caratteristiche.",
      "Verifica se il fornitore che preferisci offre assistenza telefonica o sportelli fisici.",
      "Controlla i costi: alcuni sono gratuiti, altri hanno un piccolo costo una tantum.",
    ],
    notes: [
      {
        label: "Consiglio:",
        content: "se preferisci avere qualcuno vicino, chiedi a un familiare di accompagnarti o di seguire insieme il processo.",
      },
    ],
  },
  {
    id: "registrazione",
    title: "Fase 3 — Registriamoci con calma",
    intro:
      "Ora procediamo con la registrazione. Prenditi tutto il tempo che ti serve: puoi sempre fermarti e riprendere quando ti senti pronto.",
    reminders: [
      "Vai sul sito del fornitore scelto e clicca su 'Richiedi SPID' o 'Registrati'.",
      "Compila il modulo con i tuoi dati personali, usando esattamente quelli che compaiono sui documenti.",
      "Completa il riconoscimento: potrai farlo online con una videochiamata o di persona presso uno sportello.",
    ],
    notes: [
      {
        label: "Durante il riconoscimento:",
        content: "l'operatore ti guiderà passo dopo passo. Non aver paura di chiedere di ripetere qualcosa se non hai capito.",
      },
    ],
  },
  {
    id: "attivazione",
    title: "Fase 4 — Attiviamo il tuo SPID",
    intro:
      "Una volta che la tua identità è stata verificata, attiviamo SPID e configuriamo la sicurezza. È come mettere una serratura robusta sulla porta di casa.",
    reminders: [
      "Riceverai le credenziali (username e password) via email o SMS.",
      "Scarica l'app del fornitore sul tuo smartphone per avere un accesso più sicuro.",
      "Configura il codice OTP (One Time Password) che ti verrà chiesto per accedere ai servizi.",
    ],
    notes: [
      {
        label: "Per la sicurezza:",
        content: "conserva le credenziali in un posto sicuro, come un quaderno che tieni a casa, e non condividerle mai con nessuno.",
      },
    ],
  },
  {
    id: "utilizzo",
    title: "Fase 5 — Iniziamo a usare SPID",
    intro:
      "Ora che hai SPID, puoi accedere a tutti i servizi pubblici online. Iniziamo con calma, magari provando su un servizio semplice.",
    reminders: [
      "Vai su un sito della pubblica amministrazione (come quello del tuo Comune o dell'ASL).",
      "Cerca il pulsante 'Entra con SPID' e cliccalo.",
      "Seleziona il tuo fornitore, inserisci le credenziali e conferma con il codice OTP.",
    ],
    notes: [
      {
        label: "Prima volta:",
        content: "potresti sentirti un po' spaesato, ma è normale. Prova con un familiare accanto e vedrai che diventerà sempre più familiare.",
      },
    ],
  },
];

const supportOptions: SupportOption[] = [
  {
    id: "assistenza",
    title: "Assistenza telefonica",
    description:
      "Tutti i fornitori SPID offrono supporto telefonico. Puoi chiamare e parlare con un operatore che ti guiderà passo dopo passo.",
  },
  {
    id: "sportelli",
    title: "Sportelli fisici",
    description:
      "Alcuni fornitori (come Poste Italiane) hanno sportelli fisici dove puoi completare l'attivazione con l'aiuto di un operatore.",
  },
];

export default function GuidaSpid() {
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
    const savedProgress = localStorage.getItem('guida-spid-progress');
    if (savedProgress) {
      setCompletedPhases(JSON.parse(savedProgress));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('guida-spid-progress', JSON.stringify(completedPhases));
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
      <h1 className="title is-3 guide-title">Guida: Come ottenere e usare SPID</h1>

      <p className="guide-intro">
        SPID è la tua identità digitale per accedere ai servizi pubblici online. Questa guida ti accompagna passo dopo passo,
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
            </div>
          ))}
        </div>
      </aside>

      <div className="guide-actions">
        <a className="button is-light custom-btn guide-btn" href="https://www.spid.gov.it" target="_blank" rel="noreferrer">
          Elenco Identity Provider SPID
        </a>
        <a className="button is-light custom-btn guide-btn" href="https://www.agid.gov.it/it/piattaforme/spid" target="_blank" rel="noreferrer">
          Informazioni ufficiali SPID
        </a>
      </div>
    </div>
  );
}


