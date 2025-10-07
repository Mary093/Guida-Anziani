/**
 * Guida: Richiedere dispositivi medici
 * 
 * Componente che fornisce una guida passo-passo per richiedere dispositivi medici.
 * Include funzionalità di espansione/collasso e tracciamento del progresso.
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
    id: "valutazione",
    title: "Fase 1 — Iniziamo con una visita medica",
    intro:
      "Il primo passo è sempre una valutazione medica. Il tuo medico di base o lo specialista ti aiuterà a capire quale dispositivo è più adatto alle tue esigenze.",
    reminders: [
      "Prenota una visita con il tuo medico di base o con lo specialista appropriato (ortopedico, fisiatra, ecc.).",
      "Spiega chiaramente le tue difficoltà e le attività che vorresti riuscire a fare meglio.",
      "Il medico valuterà la necessità e ti fornirà una prescrizione dettagliata del dispositivo.",
    ],
    notes: [
      {
        label: "Se hai urgenze:",
        content: "segnala al medico se hai bisogno urgente del dispositivo, così potrà indicarlo nella prescrizione per accelerare i tempi.",
      },
    ],
  },
  {
    id: "preparazione",
    title: "Fase 2 — Prepariamo tutta la documentazione",
    intro:
      "Ora raccogliamo tutti i documenti necessari. Avere tutto sotto mano rende la richiesta più semplice e completa.",
    reminders: [
      "Prescrizione medica dettagliata con la descrizione del dispositivo richiesto.",
      "Documento d'identità valido, tessera sanitaria e codice fiscale.",
      "Eventuale certificazione di invalidità o piano assistenziale individuale, se già in possesso.",
    ],
    notes: [
      {
        label: "Se manca qualche documento:",
        content: "non preoccuparti, chiedi al medico o all'ASL quali documenti aggiuntivi potrebbero servire nel tuo caso specifico.",
      },
    ],
  },
  {
    id: "domanda",
    title: "Fase 3 — Presentiamo la domanda all'ASL",
    intro:
      "Ora presentiamo la richiesta all'ASL. Puoi farlo di persona o online, scegli il modo che ti fa sentire più sicuro.",
    reminders: [
      "Compila il modulo ASL per protesi e ausili (Allegato 2) con tutti i tuoi dati personali.",
      "Allega la prescrizione medica e tutti i documenti richiesti.",
      "Consegna tutto allo sportello protesico della tua ASL di competenza o invia tramite PEC se previsto.",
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
    title: "Fase 4 — Aspettiamo l'autorizzazione con serenità",
    intro:
      "Dopo aver presentato la domanda, l'ASL valuterà la richiesta. I tempi possono variare, ma la tua pratica sarà esaminata con attenzione.",
    reminders: [
      "L'ASL valuta generalmente la richiesta in 15-30 giorni lavorativi.",
      "In caso di urgenza sanitaria, segnala la necessità di consegna prioritaria.",
      "Conserva la ricevuta di presentazione della domanda: ti servirà per eventuali verifiche.",
    ],
    notes: [
      {
        label: "Se i tempi si allungano:",
        content: "contatta l'ASL per verificare lo stato della pratica. Spesso è solo un ritardo burocratico normale.",
      },
    ],
  },
  {
    id: "ritiro",
    title: "Fase 5 — Ritiriamo o riceviamo il dispositivo",
    intro:
      "Una volta ottenuta l'autorizzazione, potrai ritirare o ricevere il dispositivo. È un momento importante, prendiamoci tutto il tempo necessario.",
    reminders: [
      "L'ASL ti indicherà il fornitore convenzionato presso cui ritirare il dispositivo.",
      "Porta con te un documento d'identità e la comunicazione di autorizzazione dell'ASL.",
      "Se il dispositivo viene consegnato a domicilio, assicurati di essere presente al momento della consegna.",
    ],
    notes: [
      {
        label: "Durante il ritiro:",
        content: "verifica che il dispositivo sia quello prescritto e che funzioni correttamente. Firma il verbale di consegna solo se tutto è a posto.",
      },
    ],
  },
  {
    id: "manutenzione",
    title: "Fase 6 — Impariamo a prendercene cura",
    intro:
      "Ora che hai il dispositivo, è importante sapere come mantenerlo e quando fare controlli. È come prendersi cura di un buon amico che ti aiuta.",
    reminders: [
      "Fissa eventuali collaudi o controlli periodici presso il fornitore.",
      "Conserva tutta la documentazione per future verifiche o rinnovi.",
      "Se il dispositivo si rompe o non funziona più bene, contatta subito il fornitore o l'ASL.",
    ],
    notes: [
      {
        label: "Per la manutenzione:",
        content: "segui le istruzioni del produttore e non esitare a chiedere aiuto se qualcosa non ti è chiaro.",
      },
    ],
  },
];

const supportOptions: SupportOption[] = [
  {
    id: "asl",
    title: "Sportelli protesici ASL",
    description:
      "Gli operatori dello sportello protesico possono aiutarti a compilare la domanda, verificare i documenti e rispondere a tutte le tue domande.",
  },
  {
    id: "fornitori",
    title: "Fornitori convenzionati",
    description:
      "I fornitori convenzionati offrono assistenza per la scelta del dispositivo, il ritiro e la manutenzione. Non esitare a chiedere aiuto.",
  },
];

const GuidaDispositivi = () => {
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
    const savedProgress = localStorage.getItem('guida-dispositivi-progress');
    if (savedProgress) {
      setCompletedPhases(JSON.parse(savedProgress));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('guida-dispositivi-progress', JSON.stringify(completedPhases));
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
      <h1 className="title is-3 guide-title">Guida: Richiedere dispositivi medici e ausili</h1>

      <p className="guide-intro">
        I dispositivi medici e gli ausili possono migliorare significativamente la qualità della vita. Questa guida ti accompagna passo dopo passo,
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
          rende tutto più leggero e ti dà maggiore sicurezza in un momento importante come questo.
        </p>
        <div className="guide-support-cards">
          {supportOptions.map((option) => (
            <div key={option.id} className="guide-support-card">
              <div className="guide-support-title">{option.title}</div>
              <p>{option.description}</p>
              {(option.id === 'asl' || option.id === 'fornitori') && (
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
          href="https://www.salute.gov.it/portale/documentazione/p2_6.jsp?lingua=italiano&id=3667"
          target="_blank"
          rel="noreferrer"
        >
          Modulistica nazionale (Allegato 2 ASL)
        </a>
        <a
          className="button is-light custom-btn guide-btn"
          href="https://www.salute.gov.it/portale/temi/p2_6.jsp?lingua=italiano&id=3667&area=disabili&menu=rete"
          target="_blank"
          rel="noreferrer"
        >
          Rete fornitori convenzionati
        </a>
        <a
          className="button is-light custom-btn guide-btn"
          href="https://www.inps.it/prestazioni-servizi/ausili-e-protesi-per-disabili"
          target="_blank"
          rel="noreferrer"
        >
          Agevolazioni e contributi (INPS/Regioni)
        </a>
      </div>
    </div>
  );
};

export default GuidaDispositivi;

