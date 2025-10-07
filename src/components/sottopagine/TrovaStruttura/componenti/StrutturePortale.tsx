/**
 * StrutturePortale - Lista strutture curate dal database interno
 * 
 * Mostra risultati del portale (dati verificati) separati da OSM.
 * Posizionata sotto mappa/OpenStreetMap. Include ordinamento e empty state.
 */

import React from "react";
import type { StrutturaSanitaria } from "../../../../data/strutture";

// Emoji per badge tipologie strutture
const TIPOLOGIA_ICONS: Record<string, string> = {
  "Ospedale": "🏥",
  "ASL": "🏢",
  "Farmacia": "💊",
  "Ambulatorio": "⚕️",
  "CUP": "📋",
};

// Genera classe CSS badge dalla tipologia
const getTipologiaClass = (tipologia: string): string => {
  const normalized = tipologia.toLowerCase().replace(/\s+/g, "-");
  return `trova-tag trova-tag-${normalized}`;
};

// Costruisce URL Google Maps per navigazione
const buildMapsUrl = (struttura: StrutturaSanitaria) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${struttura.nome} ${struttura.indirizzo} ${struttura.cap} ${struttura.citta}`,
  )}`;

// Props del componente
export interface StrutturePortaleProps {
  staticStructures: StrutturaSanitaria[];
  ordinamento: string;
  onOrdinamentoChange: (value: string) => void;
  hasSearchStarted: boolean;
}

const StrutturePortaleComponent: React.FC<StrutturePortaleProps> = ({
  staticStructures,
  ordinamento,
  onOrdinamentoChange,
  hasSearchStarted
}) => {
  // Placeholder iniziale: utente non ha ancora cercato
  if (!hasSearchStarted) {
    return (
      <section className="trova-portale-section trova-portale-idle">
        <div className="trova-portale-placeholder">
          <div className="trova-portale-placeholder-icon">🔍</div>
          <h3 className="trova-portale-placeholder-title">Cerca strutture nel database del portale</h3>
          <p className="trova-portale-placeholder-description">
            Utilizza i filtri sopra per cercare strutture sanitarie verificate nel nostro database.
          </p>
        </div>
      </section>
    );
  }

  // Ricerca attiva: mostra risultati ordinati
  return (
    <section className="trova-portale-section">
      <header>
        <h2 className="trova-results-title">📋 Strutture curate dal portale</h2>
        <div className="trova-results-controls">
          <span className="trova-summary" role="status">
            {staticStructures.length} struttura{staticStructures.length === 1 ? "" : "e"} trovata{staticStructures.length === 1 ? "" : "e"}
          </span>
          <div className="trova-sort-field">
            <label htmlFor="ordinamento">Ordina per:</label>
            <select
              id="ordinamento"
              value={ordinamento}
              onChange={(event) => onOrdinamentoChange(event.target.value)}
            >
              <option value="nome">Nome struttura</option>
              <option value="tipologia">Tipologia</option>
              <option value="citta">Città</option>
              <option value="provincia">Provincia</option>
              <option value="regione">Regione</option>
            </select>
          </div>
        </div>
      </header>

      {staticStructures.length === 0 && (
        <div className="trova-empty-state">
          <div className="trova-empty-icon">🔍</div>
          <h3 className="trova-empty-title">Nessun risultato trovato</h3>
          <p className="trova-empty-description">
            Non sono state trovate strutture sanitarie con i criteri selezionati nel database del portale.
          </p>
          <div className="trova-empty-suggestions">
            <p className="trova-empty-suggestions-title">Suggerimenti:</p>
            <ul>
              <li>Prova a modificare i filtri di ricerca</li>
              <li>Rimuovi alcuni filtri per ampliare i risultati</li>
              <li>Verifica che regione/provincia/città siano corretti</li>
              <li>Prova a cercare con un CAP diverso</li>
            </ul>
          </div>
        </div>
      )}

      {/* Lista strutture: card con dati completi + link Google Maps */}
      <ol className="trova-results">
        {staticStructures.map((struttura) => (
          <li key={struttura.id} className="trova-card">
            <div className="trova-card-head">
              <h3>{struttura.nome}</h3>
              <span className={getTipologiaClass(struttura.tipologia)}>
                <span className="trova-tag-icon" aria-hidden="true">
                  {TIPOLOGIA_ICONS[struttura.tipologia] || "🏥"}
                </span>
                {struttura.tipologia}
              </span>
            </div>

            <div className="trova-card-body">
              <p>
                {struttura.indirizzo} — {struttura.cap} {struttura.citta} ({struttura.provincia})
              </p>
              <p>{struttura.regione}</p>
              {struttura.telefono && (
                <p>
                  Tel: <a href={`tel:${struttura.telefono.replace(/\s/g, "")}`}>{struttura.telefono}</a>
                </p>
              )}
              {struttura.orari && <p>Orari: {struttura.orari}</p>}
            </div>

            {/* Servizi disponibili come chip */}
            <div className="trova-servizi" aria-label="Servizi disponibili">
              {struttura.servizi.map((servizio) => (
                <span key={servizio} className="trova-chip">
                  {servizio}
                </span>
              ))}
            </div>

            <div className="trova-card-actions">
              <a
                className="button is-light custom-btn"
                href={buildMapsUrl(struttura)}
                target="_blank"
                rel="noreferrer"
              >
                Apri in Google Maps
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

// Memoizzato: re-render solo se props cambiano
export const StrutturePortale = React.memo(StrutturePortaleComponent);

export default StrutturePortale;
