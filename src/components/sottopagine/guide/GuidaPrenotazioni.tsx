/**
 * Guida: Prenotare una visita medica
 * 
 * Componente che fornisce una guida passo-passo per prenotare visite mediche.
 * Include gestione del progresso e delle fasi espanse/collassate.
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
    id: "preparazione",
    title: "Fase 1 — Prepariamoci con calma",
    intro:
      "Dedichiamo qualche minuto a recuperare tutto ciò che servirà. Avere i documenti sotto mano rende la prenotazione più semplice e ci permette di sentirci pronti.",
    reminders: [
      "Cerca la prescrizione del medico (impegnativa) e verifica che il codice di priorità sia leggibile.",
      "Tieniti vicini tessera sanitaria, documento di identità e codice fiscale: verranno richiesti per confermare i tuoi dati.",
      "Prepara un foglio, un quaderno o l'agenda per annotare data, orario e luogo della visita.",
    ],
    notes: [
      {
        label: "Se manca qualcosa:",
        content: "chiedi a un familiare o al tuo medico di base di aiutarti a recuperare le informazioni necessarie.",
      },
    ],
  },
  {
    id: "canale",
    title: "Fase 2 — Scegliamo il modo che preferiamo",
    intro:
      "Puoi prenotare in diversi modi: scegli quello che ti fa sentire più a tuo agio. Non esiste una scelta giusta per tutti, conta quello che funziona per te.",
    reminders: [
      "Portale regionale: ideale se usi volentieri computer, tablet o smartphone.",
      "Telefono (CUP): parla con un operatore che ascolta le tue esigenze e ti guida passo dopo passo.",
      "Farmacia o sportello abilitato: porta con te la prescrizione e penseranno loro a inserire i dati.",
    ],
    notes: [
      {
        label: "Consiglio:",
        content: "se preferisci parlare con qualcuno, tieni a portata un telefono con viva-voce o chiedi a una persona di fiducia di affiancarti.",
      },
    ],
  },
  {
    id: "prenotazione",
    title: "Fase 3 — Facciamo la prenotazione insieme",
    intro:
      "Quando ti senti pronto, segui con calma i passaggi richiesti. Prenditi il tuo tempo: puoi sempre fermarti e riprendere.",
    reminders: [
      "Accedi al servizio scelto o chiama il numero del CUP. Spiega da subito che stai prenotando una visita o un esame.",
      "Indica il codice della prescrizione, la prestazione richiesta, la struttura preferita e i tuoi recapiti.",
      "Valuta le date proposte: scegli quella che ti permette di organizzarti senza fretta e segnala eventuali necessità (es. accompagnamento).",
    ],
    notes: [
      {
        label: "Ricorda:",
        content: "puoi chiedere all'operatore di ripetere con calma le informazioni o di inviarti un promemoria via SMS o email, se disponibile.",
      },
    ],
  },
  {
    id: "conferma",
    title: "Fase 4 — Prepariamo il promemoria",
    intro:
      "Dopo la prenotazione, fissiamo un promemoria così da arrivare all'appuntamento sereni e ben organizzati.",
    reminders: [
      "Scrivi data, orario e luogo della visita sul foglio che hai preparato o sul calendario che usi di solito.",
      "Se hai un calendario appeso o un'agenda cartacea, segnala l'impegno con un segno ben visibile.",
      "Raccogli in anticipo esami precedenti, referti, farmaci che assumi e qualsiasi documento richiesto nella prescrizione.",
    ],
    notes: [
      {
        label: "Prima di uscire di casa:",
        content: "ricontrolla di avere con te tessera sanitaria, documento di identità e la conferma della prenotazione.",
      },
    ],
  },
];

const supportOptions: SupportOption[] = [
  {
    id: "cup",
    title: "Numero CUP regionale",
    description:
      "Gli operatori possono completare la prenotazione al telefono, suggerire alternative e rispondere ai dubbi.",
  },
  {
    id: "farmacia",
    title: "Farmacie abilitate",
    description:
      "Puoi consegnare la prescrizione e lasciare che il farmacista inserisca i dati. Riceverai la conferma stampata.",
  },
];

/**
 * Componente Guida per prenotare visite ed esami medici.
 * 
 * Funzionalità principali:
 * - Progress tracking: traccia le fasi completate dall'utente
 * - Persistenza: salva il progresso in localStorage
 * - Expand/collapse: permette di espandere/comprimere ogni fase
 * - Progress bar fissa: rimane visibile durante lo scroll
 * - Navigazione a TrovaStruttura: link verso centri CUP e farmacie
 * 
 * L'utente può:
 * - Cliccare sui numeri delle fasi per segnarle come completate
 * - Cliccare sui titoli per espandere/comprimere il contenuto
 * - Vedere il progresso percentuale in tempo reale
 * - Accedere rapidamente a strutture sanitarie tramite i link
 */
export default function GuidaPrenotazioni() {
  // Array degli ID delle fasi completate dall'utente
  const [completedPhases, setCompletedPhases] = useState<string[]>([]);

  // Array degli ID delle fasi attualmente espanse (visibili)
  const [expandedPhases, setExpandedPhases] = useState<string[]>(phases.map(p => p.id));

  // Flag per rendere la progress bar fissa durante lo scroll
  const [isProgressFixed, setIsProgressFixed] = useState(false);

  /**
   * Alterna lo stato espanso/compresso di una fase.
   * Quando una fase è compressa, il suo contenuto è nascosto.
   * 
   * @param phaseId - ID univoco della fase da espandere/comprimere
   */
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

  /**
   * Segna una fase come completata o non completata.
   * Impedisce la propagazione dell'evento per non attivare il togglePhase.
   * 
   * @param phaseId - ID univoco della fase
   * @param e - Evento del click
   */
  const toggleComplete = (phaseId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedPhases(prev =>
      prev.includes(phaseId)
        ? prev.filter(id => id !== phaseId)
        : [...prev, phaseId]
    );
  };

  // Calcola la percentuale di progresso (0-100%)
  const progress = (completedPhases.length / phases.length) * 100;

  /**
   * Effect eseguito al mount del componente.
   * Recupera il progresso salvato da localStorage.
   */
  useEffect(() => {
    const savedProgress = localStorage.getItem('guida-prenotazioni-progress');
    if (savedProgress) {
      setCompletedPhases(JSON.parse(savedProgress));
    }
  }, []);

  /**
   * Effect che salva il progresso in localStorage ogni volta che cambia.
   * Permette di mantenere il progresso anche dopo il refresh della pagina.
   */
  useEffect(() => {
    localStorage.setItem('guida-prenotazioni-progress', JSON.stringify(completedPhases));
  }, [completedPhases]);

  /**
   * Effect che gestisce il comportamento della progress bar durante lo scroll.
   * Quando l'utente scrolla più di 150px, la barra diventa fissa in alto.
   */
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
      <h1 className="title is-3 guide-title">Guida: Prenotare visita o esame</h1>

      <p className="guide-intro">
        Questa guida ti accompagna passo dopo passo, con un linguaggio semplice e tempi distesi. È pensata per chi
        preferisce ricevere spiegazioni chiare, magari insieme a un familiare o a un amico fidato.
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
          rende tutto più leggero.
        </p>
        <div className="guide-support-cards">
          {supportOptions.map((option) => (
            <div key={option.id} className="guide-support-card">
              <div className="guide-support-title">{option.title}</div>
              <p>{option.description}</p>
              {(option.id === 'cup' || option.id === 'farmacia') && (
                <Link to="/trova-struttura" className="guide-support-link">
                  📍 Trova strutture vicine
                </Link>
              )}
            </div>
          ))}
        </div>
      </aside>

      <div className="guide-actions">
        <a
          className="button is-light custom-btn guide-btn"
          href="https://prenotazioni.sanita.puglia.it/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Portale Prenotazioni Regionale
        </a>
        <a
          className="button is-light custom-btn guide-btn"
          href="https://www.sanita.puglia.it/web/asl-ta/centro-unificato-prenotazioni-cup"
          target="_blank"
          rel="noopener noreferrer"
        >
          Numeri CUP / Farmacie abilitate
        </a>
      </div>
    </div>
  );
}


