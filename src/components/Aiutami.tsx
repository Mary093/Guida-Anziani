import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./sottopagine/CSS/Aiutami.css";
import { useAuth } from "../AuthContext"

export type Option = {
  id: string;
  label: string;
  nextId?: string;
  url?: string;
};

// Tipo per definire un singolo nodo (stato)
export type Node = {
  id: string;
  text: string;
  options?: Option[];
};

export type AiutamiProps = {
  open: boolean;
  onClose: () => void;
  tree?: Node[];
  onNavigate?: (url: string) => void;
};

// Albero decisionale: struttura completa wizard assistenza
export const defaultTree: Node[] = [
  {
    id: "start",
    text:
      "Troviamo insieme il percorso da fare, sono qui per guidarti passo passo. Qual è il tuo obiettivo?",
    options: [
      { id: "o1", label: "Servizi Sanitari (Visite, Dispositivi)", nextId: "sanitari" },
      { id: "o2", label: "Servizi Amministrativi (SPID, Moduli)", nextId: "amministrativi" },
      {
        id: "o3",
        label: "Documenti Personali (Carta d'identita, Tessera Sanitaria, Patente)",
        nextId: "personali",
      },
      { id: "o4", label: "Dizionari / Spiegazioni (Truffe, Termini difficili)", nextId: "dizionari" },
      { id: "o5", label: "Pulsanti Rapidi (Salva, Prenota)", nextId: "quick-actions" },
      { id: "o6", label: "Assistenza tecnica / Problemi", nextId: "tech" },
    ],
  },

  // --- SERVIZI SANITARI ---
  {
    id: "sanitari",
    text: "Cosa vuoi fare riguardo ai servizi sanitari?",
    options: [
      { id: "s1", label: "Prenotare visita o esame", nextId: "guida-prenotazioni" },
      { id: "s2", label: "Richiedere dispositivi medici/autonomia", nextId: "guida-dispositivi" },
      { id: "s3", label: "Trova struttura sanitaria / ufficio", nextId: "trova-struttura" },
      { id: "s4", label: "Torna al menu principale", nextId: "start" },
    ],
  },
  {
    id: "guida-prenotazioni",
    text: "Hai bisogno di una guida per prenotare visite o esami? Hai già la prescrizione?",
    options: [
      { id: "gp1", label: "Guida Prenotazioni", url: "/guida/prenotazioni" },
      { id: "gp2", label: "Trova struttura sanitaria", url: "/trova-struttura" },
      { id: "gp3", label: "Torna a Servizi Sanitari", nextId: "sanitari" },
    ],
  },
  {
    id: "guida-dispositivi",
    text: "Vuoi sapere come richiedere dispositivi medici (es. deambulatore)?",
    options: [
      { id: "gd1", label: "Guida Dispositivi Medici", url: "/guida/dispositivi" },
      { id: "gd2", label: "Scarica Moduli", nextId: "area-moduli" },
      { id: "gd3", label: "Torna a Servizi Sanitari", nextId: "sanitari" },
    ],
  },
  {
    id: "trova-struttura",
    text: "Hai bisogno di trovare una struttura o un ufficio sanitario vicino a te?",
    options: [
      { id: "ts1", label: "Apri 'Trova struttura' (con CAP/Posizione)", url: "/trova-struttura" },
      { id: "ts2", label: "Torna a Servizi Sanitari", nextId: "sanitari" },
    ],
  },

  // --- SERVIZI AMMINISTRATIVI ---
  {
    id: "amministrativi",
    text: "Cosa cerchi nell'area amministrativa?",
    options: [
      { id: "a1", label: "Guida SPID", url: "/guida/spid" },
      { id: "a2", label: "Area moduli amministrativi (scarica/compila)", nextId: "area-moduli" },
      { id: "a3", label: "Torna al menu principale", nextId: "start" },
    ],
  },
  {
    id: "area-moduli",
    text: "Vuoi scaricare o preparare un modulo amministrativo?",
    options: [
      { id: "am1", label: "Vai ad Area Moduli", url: "/Moduli" },
      { id: "am2", label: "Salva bozza (se loggato)", nextId: "save-draft" },
      { id: "am3", label: "Torna a Servizi Amministrativi", nextId: "amministrativi" },
    ],
  },

  // --- DOCUMENTI PERSONALI ---
  {
    id: "personali",
    text: "Su quale documento personale hai bisogno di assistenza?",
    options: [
      { id: "p1", label: "Richiedere/Rinnovare Tessera Sanitaria (guida)", nextId: "guida-ts" },
      { id: "p2", label: "Rinnovo della Patente di guida (guida)", nextId: "guida-patente" },
      { id: "p3", label: "Richiedere/Rinnovare Carta d'Identità (guida)", nextId: "guida-ci" },
      { id: "p4", label: "Torna al menu principale", nextId: "start" },
    ],
  },
  {
    id: "guida-ts",
    text: "Guida per Tessera Sanitaria. Vuoi un promemoria per la scadenza?",
    options: [
      { id: "gts1", label: "Guida Tessera Sanitaria", url: "/guida/tessera-sanitaria" },
      { id: "gts2", label: "Aggiungi promemoria", nextId: "add-promemoria" },
      { id: "gts3", label: "Torna a Documenti Personali", nextId: "personali" },
    ],
  },
  {
    id: "guida-patente",
    text: "Guida per Rinnovo Patente. Vuoi un promemoria per l'appuntamento?",
    options: [
      { id: "gpa1", label: "Guida Rinnovo Patente", url: "/guida/rinnovo-patente" },
      { id: "gpa2", label: "Trova Motorizzazione/Autoscuola", url: "/trova-struttura" },
      { id: "gpa3", label: "Aggiungi promemoria", nextId: "add-promemoria" },
      { id: "gpa4", label: "Torna a Documenti Personali", nextId: "personali" },
    ],
  },
  {
    id: "guida-ci",
    text: "Guida per Carta d'Identità. Vuoi un promemoria per l'appuntamento?",
    options: [
      { id: "gci1", label: "Guida Carta d'Identità", url: "/guida/carta-identita" },
      { id: "gci2", label: "Aggiungi promemoria", nextId: "add-promemoria" },
      { id: "gci3", label: "Torna a Documenti Personali", nextId: "personali" },
    ],
  },

  // --- DIZIONARI ---
  {
    id: "dizionari",
    text: "Quale strumento di spiegazione vuoi usare?",
    options: [
      { id: "d1", label: "Dizionario Antitruffa (Analisi testi)", url: "/DizionarioAntitruffa" },
      { id: "d2", label: "Spiega Parole (Slang e termini difficili)", url: "/SpiegaParola" },
      { id: "d3", label: "Torna al menu principale", nextId: "start" },
    ],
  },

  // --- PULSANTI RAPIDI ---
  {
    id: "quick-actions",
    text: "Scegli l'azione rapida che devi compiere ora:",
    options: [
      { id: "qa3", label: "Salva Bozza (moduli incompleti)", nextId: "save-draft" },
      { id: "qa4", label: "Prenota (link ai canali ufficiali)", nextId: "guida-prenotazioni" },
      { id: "qa5", label: "Torna al menu principale", nextId: "start" },
    ],
  },

  // nodi azione
  {
    id: "add-promemoria",
    text: "I promemoria vengono salvati ne 'Il mio spazio'. Vuoi procedere?",
    options: [
      { id: "ap1", label: "Vai a 'Il mio spazio' (Promemoria)", nextId: "redirect-myspace" },
      { id: "ap2", label: "Torna indietro", nextId: "start" },
    ],
  },
  {
    id: "save-draft",
    text: "Il salvataggio in bozza avviene ne 'Il mio spazio' (solo per utenti loggati). Vuoi procedere?",
    options: [
      { id: "sd1", label: "Vai a 'Il mio spazio' (Bozze salvate)", nextId: "redirect-bozze" },
      { id: "sd2", label: "Torna indietro", nextId: "start" },
    ],
  },

  // assistenza tecnica
  {
    id: "tech",
    text: "Problema tecnico? Seleziona una delle opzioni:",
    options: [
      { id: "t2", label: "Connessione assente", nextId: "problem-network" },
      { id: "t4", label: "Torna al menu principale", nextId: "start" },
    ],
  },
  {
    id: "problem-network",
    text: "Connessione assente o upload non riuscito. Quale opzione preferisci?",
    options: [
      { id: "pn3", label: "Trova truttura sanitaria e amministrativa", url: "/trova-struttura" },
      { id: "pn4", label: "Torna indietro", nextId: "tech" },
    ],
  },

  // redirect intermedi (usati per logica)
  { id: "redirect-myspace", text: "Redirecting...", options: [] },
  { id: "redirect-bozze", text: "Redirecting...", options: [] },
];

export const optionIcons: Record<string, string> = {
  start: "🧭",
  sanitari: "❤️",
  amministrativi: "📄",
  personali: "🪪",
  dizionari: "📘",
  "quick-actions": "⚡",
  tech: "🛠️",

  "guida-prenotazioni": "🗓️",
  "guida-dispositivi": "🦽",
  "trova-struttura": "🏥",

  "guida-ts": "💳",
  "guida-patente": "🚗",
  "guida-ci": "🆔",

  "add-promemoria": "⏰",
  "save-draft": "💾",
  "area-moduli": "📁",

  "problem-network": "🌐",
  "problem-permissions": "🔒",

  "/guida/prenotazioni": "🗓️",
  "/guida/dispositivi": "🦽",
  "/guida/spid": "🔐",
  "/guida/tessera-sanitaria": "💳",
  "/guida/rinnovo-patente": "🚗",
  "/guida/carta-identita": "🆔",
  "/trova-struttura": "🏥",
  "/Moduli": "📋",
  "/DizionarioAntitruffa": "🛡️",
  "/SpiegaParola": "📚",
  "/Promemoria": "⏰",
  "/Bozze": "💾",
  "/IlMioSpazio": "👤",
  "/": "🏠",
};

export default function Aiutami({ open, onClose, tree = defaultTree, onNavigate }: AiutamiProps) {
  // Stato per l'ID del nodo correntemente visualizzato. Inizia da "start".
  const [currentId, setCurrentId] = useState<string>("start");
  // Stato per la cronologia dei nodi visitati, usato per il pulsante "Indietro"
  const [history, setHistory] = useState<string[]>([]);
  const auth = useAuth();
  const navigate = useNavigate();

   // Effetto per resettare lo stato quando il modale viene aperto
  useEffect(() => {
    if (open) {
      setCurrentId("start");
      setHistory([]);
    }
  }, [open]);

  if (!open) {
    return null;
  }

  // Funzione per trovare un nodo nell'albero dato il suo ID.
  const findNode = (id: string) => tree.find((n) => n.id === id) ?? tree[0];
  const current = findNode(currentId);

  const navigateToUrl = (url: string) => {
    onClose();
    if (onNavigate) {
      onNavigate(url);
    } else {
      // Usa navigate di React Router invece di window.location.assign
      navigate(url);
    }
  };

  // Gestisce i nodi speciali di reindirizzamento (`redirect-myspace`, `redirect-bozze`).
  // Questi nodi richiedono un controllo di autenticazione prima di procedere.
  const handleRedirectNode = (redirectId: string) => {
    const isAuth = auth.isAuthenticated;

    if (redirectId === "redirect-myspace") {
      if (isAuth) {
        navigateToUrl("/IlMioSpazio");
      } else {
        navigateToUrl(`/login?redirect=${encodeURIComponent("/IlMioSpazio")}`);
      }
      return true;
    }
    if (redirectId === "redirect-bozze") {
      if (isAuth) {
        navigateToUrl("/Bozze");
      } else {
        navigateToUrl(`/login?redirect=${encodeURIComponent("/Bozze")}`);
      }
      return true;
    }
    return false;
  };

  // Handler principale chiamato al click di un'opzione.
  const handleOption = (opt: Option) => {
    // 1. Gestione di un URL diretto (chiusura o navigazione esterna)
    if (opt.url) {
      if (opt.url === "close") {
        onClose();
        return;
      }
      navigateToUrl(opt.url);
      return;
    }

    if (opt.nextId) {
      // 2. Gestione dei nodi di reindirizzamento che richiedono l'autenticazione
      if (opt.nextId.startsWith("redirect-")) {
        handleRedirectNode(opt.nextId);
        return;
      }

      // 3. Navigazione a un nodo esistente nell'albero.
      const nodeExists = tree.some((n) => n.id === opt.nextId);
      if (nodeExists) {
        setHistory((h) => [...h, currentId]); // Aggiunge il nodo corrente alla cronologia.
        setCurrentId(opt.nextId!);  // Passa al nodo successivo.
        return;
      }

      // 4. Fallback: se nextId inizia con '/', trattalo come un URL per la navigazione.
      if (opt.nextId.startsWith("/")) {
        navigateToUrl(opt.nextId);
        return;
      }
    }
  };

  const goBack = () => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setCurrentId(prev);
      return h.slice(0, -1);
    });
  };

  return (
    <div className="aiutami-overlay" role="dialog" aria-modal="true" aria-label="Assistente">
      <div className="aiutami-window" onClick={(e) => e.stopPropagation()}>
        <div className="aiutami-header">
          <strong>AIUTAMI</strong>
          <div className="aiutami-actions">
            <button className="button is-small" onClick={goBack} disabled={history.length === 0}>
              ◀ Indietro
            </button>
            <button className="button is-small" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <div className="aiutami-body">
          <div className="aiutami-text">{current.text}</div>

          <div className="aiutami-options">
            {current.options?.map((opt) => {
              const optionKey = opt.nextId ?? opt.url ?? opt.id;
              const icon = optionIcons[optionKey];
              return (
                <button key={opt.id} className="button aiutami-option" onClick={() => handleOption(opt)}>
                  <span className="aiutami-option-content">
                    {icon && <span className="aiutami-option-icon" aria-hidden="true">{icon}</span>}
                    <span>{opt.label}</span>
                  </span>
                </button>
              );
            })}
            {/* Messaggio di fallback se non ci sono opzioni */}
            {!current.options && <div className="muted">Nessuna opzione disponibile.</div>}
          </div>
        </div>

        <div className="aiutami-footer">
          <small>Seleziona un'opzione per proseguire</small>
        </div>
      </div>
      <div className="aiutami-backdrop" onClick={onClose} />
    </div>
  );
}
