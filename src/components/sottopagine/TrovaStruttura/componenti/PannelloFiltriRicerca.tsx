/**
 * PannelloFiltriRicerca - Form filtri ricerca strutture
 * 
 * 6 criteri: CAP, Tipologia, Regione/Provincia/Città (cascading), Nome.
 * Controlled component: valori gestiti dal parent (TrovaStruttura.tsx).
 * Province/città calcolate dinamicamente dal parent in base a selezione.
 */

import React from "react";
import { sanitizeCap } from "../utilità/formattaIndirizzo";

// Tipologie strutture disponibili con emoji
const TIPOLOGIE = [
  { value: "Ospedale", icon: "🏥" },
  { value: "ASL", icon: "🏢" },
  { value: "Farmacia", icon: "💊" },
  { value: "Ambulatorio", icon: "⚕️" },
  { value: "CUP", icon: "📋" }
];

// Regioni italiane
const REGIONI = [
  "Abruzzo",
  "Basilicata",
  "Calabria",
  "Campania",
  "Emilia-Romagna",
  "Friuli-Venezia Giulia",
  "Lazio",
  "Liguria",
  "Lombardia",
  "Marche",
  "Molise",
  "Piemonte",
  "Puglia",
  "Sardegna",
  "Sicilia",
  "Toscana",
  "Trentino-Alto Adige",
  "Umbria",
  "Valle d'Aosta",
  "Veneto"
];

// Props del componente (tutti controlled)
export interface FilterPanelProps {
  cap: string;
  onCapChange: (value: string) => void;
  tipologia: string;
  onTipologiaChange: (value: string) => void;
  regione: string;
  onRegioneChange: (value: string) => void;
  provincia: string;
  onProvinciaChange: (value: string) => void;
  citta: string;
  onCittaChange: (value: string) => void;
  nomeStruttura: string;
  onNomeStrutturaChange: (value: string) => void;
  provinceDisponibili: string[];
  cittaDisponibili: string[];
  onReset: () => void;
}

const PannelloFiltriRicercaComponent: React.FC<FilterPanelProps> = ({
  cap,
  onCapChange,
  tipologia,
  onTipologiaChange,
  regione,
  onRegioneChange,
  provincia,
  onProvinciaChange,
  citta,
  onCittaChange,
  nomeStruttura,
  onNomeStrutturaChange,
  provinceDisponibili,
  cittaDisponibili,
  onReset
}) => {
  return (
    <section className="trova-filters" aria-label="Filtri di ricerca">
      <div className="trova-field">
        <label htmlFor="cap">CAP</label>
        <input
          id="cap"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={cap}
          onChange={(event) => onCapChange(sanitizeCap(event.target.value))}
          placeholder="Es. 70100"
        />
      </div>

      <div className="trova-field">
        <label htmlFor="tipologia">Tipologia (elenco interno)</label>
        <select
          id="tipologia"
          value={tipologia}
          onChange={(event) => onTipologiaChange(event.target.value)}
        >
          <option value="">Tutte</option>
          {TIPOLOGIE.map((tipo) => (
            <option key={tipo.value} value={tipo.value}>
              {tipo.icon} {tipo.value}
            </option>
          ))}
        </select>
      </div>

      <div className="trova-field">
        <label htmlFor="regione">Regione (elenco interno)</label>
        <select
          id="regione"
          value={regione}
          onChange={(event) => onRegioneChange(event.target.value)}
        >
          <option value="">Tutte</option>
          {REGIONI.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      {/* Provincia: disabilitata se regione non selezionata */}
      <div className="trova-field">
        <label htmlFor="provincia">Provincia</label>
        <select
          id="provincia"
          value={provincia}
          onChange={(event) => onProvinciaChange(event.target.value)}
          disabled={!regione}
        >
          <option value="">Seleziona provincia</option>
          {provinceDisponibili.map((value: string) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      {/* Città: disabilitata se provincia non selezionata */}
      <div className="trova-field">
        <label htmlFor="citta">Città</label>
        <select
          id="citta"
          value={citta}
          onChange={(event) => onCittaChange(event.target.value)}
          disabled={!provincia}
        >
          <option value="">Seleziona città</option>
          {cittaDisponibili.map((value: string) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <div className="trova-field">
        <label htmlFor="nomeStruttura">Nome struttura</label>
        <input
          id="nomeStruttura"
          type="text"
          value={nomeStruttura}
          onChange={(event) => onNomeStrutturaChange(event.target.value)}
          placeholder="Es. Ospedale San Giovanni"
        />
      </div>

      <div className="trova-actions">
        <button
          className="button is-light custom-btn"
          type="button"
          onClick={onReset}
        >
          Reimposta filtri
        </button>
      </div>
    </section>
  );
};

// Memoizzato: re-render solo se props cambiano
export const PannelloFiltriRicerca = React.memo(PannelloFiltriRicercaComponent);

export default PannelloFiltriRicerca;
