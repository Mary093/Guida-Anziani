/**
 * ListaRisultati - Lista risultati da OpenStreetMap
 * 
 * Mostra strutture ottenute da Overpass API (dati pubblici).
 * Click su struttura → animazione flyTo sulla mappa.
 * Include stati: loading (skeleton), vuoto, errore.
 */

import React from "react";
import type { OsmFeature } from "../types";

// Genera URL per OpenStreetMap
const buildOpenStreetMapUrl = (lat: number, lon: number) =>
  `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`;

// Props del componente
export interface SearchResultsProps {
  osmFeatures: OsmFeature[];
  overpassStatus: "idle" | "loading" | "error";
  selectedFeature: OsmFeature | null;
  onSelectFeature: (feature: OsmFeature) => void;
}

const ListaRisultatiComponent: React.FC<SearchResultsProps> = ({
  osmFeatures,
  overpassStatus,
  selectedFeature,
  onSelectFeature
}) => {
  return (
    <div className="trova-results-section">
      {/* Risultati OpenStreetMap */}
      <section className="trova-osm" aria-live="polite">
        <header className="trova-osm-header">
          <h2>Risultati da OpenStreetMap</h2>
          <span className="trova-osm-badge">Ricerca dinamica</span>
        </header>

        {/* Stato caricamento: progress bar + 3 skeleton placeholder */}
        {overpassStatus === "loading" && (
          <>
            <div className="trova-progress-container">
              <div className="trova-progress-bar"></div>
            </div>
            <div className="trova-osm-skeleton">
              {[1, 2, 3].map((i) => (
                <div key={i} className="trova-osm-skeleton-item">
                  <div className="skeleton-line title"></div>
                  <div className="skeleton-line medium"></div>
                  <div className="skeleton-line short"></div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Stato vuoto: nessun risultato trovato */}
        {osmFeatures.length === 0 && overpassStatus === "idle" && (
          <div className="trova-osm-empty">
            <div className="trova-osm-empty-icon">🗺️</div>
            <p className="trova-osm-empty-text">
              Nessun risultato da OpenStreetMap. Inserisci un CAP valido per cercare strutture nelle vicinanze.
            </p>
            <p className="trova-osm-empty-hint">
              La ricerca dinamica richiede un CAP per localizzare l'area geografica.
            </p>
          </div>
        )}

        {/* Lista risultati: ogni feature ha click handler → sincronizza mappa */}
        {osmFeatures.length > 0 && (
          <ol className="trova-osm-list">
            {osmFeatures.map((feature) => {
              const isActive = selectedFeature?.id === feature.id;
              return (
                <li
                  key={feature.id}
                  className={`trova-osm-item${isActive ? " is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="trova-osm-button"
                    onClick={() => onSelectFeature(feature)} // Click → flyTo animato sulla mappa
                  >
                    <div className="trova-osm-main">
                      <strong>{feature.name}</strong>
                      <span className="trova-osm-tag">{feature.category}</span>
                    </div>
                    {feature.address && (
                      <div className="trova-osm-address">{feature.address}</div>
                    )}
                    <div className="trova-osm-actions">
                      <a
                        href={buildOpenStreetMapUrl(feature.lat, feature.lon)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Apri su OSM
                      </a>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${feature.lat},${feature.lon}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Indicazioni
                      </a>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <p className="trova-osm-note">
        Dati dinamici forniti da <a href="https://www.openstreetmap.org" target="_blank" rel="noreferrer">OpenStreetMap</a>,
        Nominatim e Overpass API. Rispetta i termini d'uso e valuta caching/proxy per produzione.
      </p>
    </div>
  );
};

// Memoizzato: re-render solo se osmFeatures/status/selectedFeature cambiano
export const ListaRisultati = React.memo(ListaRisultatiComponent);

export default ListaRisultati;
