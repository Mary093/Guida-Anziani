/**
 * MappaInterattiva - Componente mappa interattiva con Leaflet
 * 
 * Mostra strutture sanitarie da due fonti:
 * - OpenStreetMap (dati pubblici via Overpass API)
 * - Database portale (strutture curate manualmente)
 * 
 * Features: icone colorate per categoria, popup informativi, legenda, animazioni flyTo
 */

import React, { useEffect, useMemo } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L, { type LatLngBoundsExpression } from "leaflet";
import type { OsmFeature } from "../types";
import type { StrutturaSanitaria } from "../../../../data/strutture";
import {
  TILE_LAYER,
  getCategoryIcon,
  getTypeIcon,
  DEFAULT_ZOOM,
  MIN_FOCUS_ZOOM,
  FLY_DURATION,
  BOUNDS_PADDING
} from "../configurazione/configurazioneMappa";

// Struttura dati per le icone personalizzate
interface IconData {
  color: string;  // Gradiente CSS (es: "linear-gradient(...)")
  icon: string;   // Emoji (es: "🏥")
  text: string;   // Abbreviazione (es: "OSP")
}

// Genera URL per Google Maps
const buildMapsUrl = (struttura: StrutturaSanitaria) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${struttura.nome} ${struttura.indirizzo} ${struttura.cap} ${struttura.citta}`,
  )}`;

// Genera URL per OpenStreetMap
const buildOpenStreetMapUrl = (lat: number, lon: number) =>
  `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`;

// Ottiene dati icona per categoria OSM
const getOsmIconForCategory = (category: string): IconData => {
  return getCategoryIcon(category);
};

// Ottiene dati icona per tipologia portale
const getIconForType = (tipologia: string): IconData => {
  return getTypeIcon(tipologia);
};

// Crea icona personalizzata Leaflet con stili inline
const createCustomIcon = (iconData: IconData): L.DivIcon => {
  console.log('Creating icon with data:', iconData);

  // Crea DivIcon con HTML inline (icona quadrata 32x32px con gradiente)
  return L.divIcon({
    className: 'marker-clean',
    html: `
      <div style="
        background: ${iconData.color};
        width: 32px;
        height: 32px;
        border-radius: 8px;
        border: 2px solid white;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 12px;
        font-weight: 700;
      ">
        <div style="font-size: 12px; line-height: 1;">${iconData.icon}</div>
        <div style="font-size: 6px; line-height: 1;">${iconData.text}</div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],      // Centro icona
    popupAnchor: [0, -16]       // Popup sopra icona
  });
};

// Componente helper: adatta la vista per mostrare tutti i marker
const MapBoundsUpdater = ({ bounds }: { bounds: LatLngBoundsExpression | null }) => {
  const map = useMap();

  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: BOUNDS_PADDING as [number, number] });
    }
  }, [bounds, map]);

  return null;
};

// Componente helper: anima il volo verso la struttura selezionata
const MapFlyToFeature = ({ feature }: { feature: OsmFeature | null }) => {
  const map = useMap();

  useEffect(() => {
    if (feature) {
      map.flyTo([feature.lat, feature.lon], Math.max(map.getZoom(), MIN_FOCUS_ZOOM), {
        duration: FLY_DURATION,
      });
    }
  }, [feature, map]);

  return null;
};

// Props del componente mappa
export interface MapViewProps {
  center: [number, number];
  bbox: [number, number, number, number] | null;
  selectedFeature: OsmFeature | null;
  onSelectFeature: (feature: OsmFeature) => void;
  osmFeatures: OsmFeature[];
  staticStructures: StrutturaSanitaria[];
  viewSizeControl?: React.ReactNode;
}

const MappaInterattivaComponent: React.FC<MapViewProps> = ({
  center,
  bbox,
  selectedFeature,
  onSelectFeature,
  osmFeatures,
  staticStructures,
  viewSizeControl
}) => {
  // Converti bbox in formato Leaflet bounds
  const bounds = useMemo<LatLngBoundsExpression | null>(() => {
    if (!bbox) return null;
    const [south, north, west, east] = bbox;
    return [
      [south, west],
      [north, east],
    ];
  }, [bbox]);

  return (
    <div className="trova-map-section">
      {viewSizeControl}
      <MapContainer
        center={center}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom
        className="trova-map"
      >
        {/* Tile layer OpenStreetMap */}
        <TileLayer
          attribution={TILE_LAYER.attribution}
          url={TILE_LAYER.url}
          maxZoom={TILE_LAYER.maxZoom}
          minZoom={TILE_LAYER.minZoom}
        />

        {/* Helper per adattare vista e animazioni */}
        {bounds && <MapBoundsUpdater bounds={bounds} />}
        <MapFlyToFeature feature={selectedFeature} />

        {/* Marker da OpenStreetMap */}
        {osmFeatures.map((feature) => {
          const iconData = getOsmIconForCategory(feature.category);
          console.log(`OSM Marker: ${feature.id} at [${feature.lat}, ${feature.lon}]`);

          return (
            <Marker
              key={`osm-${feature.id}-${feature.lat}-${feature.lon}`}
              position={[feature.lat, feature.lon]}
              icon={createCustomIcon(iconData)}
              eventHandlers={{
                click: () => onSelectFeature(feature),
              }}
            >
              <Popup>
                <div className="trova-popup" style={{ color: '#333333' }}>
                  <strong style={{ color: '#000000', fontWeight: 700, fontSize: '1.2rem' }}>{feature.name}</strong>
                  <div style={{ color: '#333333' }}>{feature.category}</div>
                  {feature.address && <div className="trova-popup-address" style={{ color: '#666666' }}>{feature.address}</div>}
                  <div className="trova-popup-links">
                    <a
                      href={buildOpenStreetMapUrl(feature.lat, feature.lon)}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#2563eb' }}
                    >
                      Apri su OSM
                    </a>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${feature.lat},${feature.lon}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#2563eb' }}
                    >
                      Indicazioni
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Marker da database portale */}
        {staticStructures
          .filter(struttura => struttura.lat && struttura.lon)
          .map((struttura) => {
            const lat = struttura.lat || 41.902782;
            const lon = struttura.lon || 12.496366;
            const iconData = getIconForType(struttura.tipologia);
            console.log(`Static Marker: ${struttura.id} at [${lat}, ${lon}]`);

            return (
              <Marker
                key={`portale-${struttura.id}-${lat}-${lon}`}
                position={[lat, lon]}
                icon={createCustomIcon(iconData)}
              >
                <Popup>
                  <div className="trova-popup" style={{ color: '#333333' }}>
                    <strong style={{ color: '#000000', fontWeight: 700, fontSize: '1.2rem' }}>{struttura.nome}</strong>
                    <div style={{ color: '#333333' }}>{struttura.tipologia}</div>
                    <div className="trova-popup-address" style={{ color: '#666666' }}>
                      {struttura.indirizzo} — {struttura.cap} {struttura.citta} ({struttura.provincia})
                    </div>
                    {struttura.telefono && (
                      <div style={{ color: '#333333' }}><strong style={{ color: '#000000' }}>Tel:</strong> {struttura.telefono}</div>
                    )}
                    {struttura.orari && (
                      <div style={{ color: '#333333' }}><strong style={{ color: '#000000' }}>Orari:</strong> {struttura.orari}</div>
                    )}
                    <div className="trova-popup-links">
                      <a
                        href={buildMapsUrl(struttura)}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#2563eb' }}
                      >
                        Apri in Google Maps
                      </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
      </MapContainer>

      {/* Legenda icone */}
      <div className="trova-legend">
        <h4>Legenda icone</h4>
        <div className="trova-legend-items">
          {[
            { ...getIconForType("Ospedale"), label: "Ospedale" },
            { ...getIconForType("Farmacia"), label: "Farmacia" },
            { ...getIconForType("ASL"), label: "ASL" },
            { ...getIconForType("Ambulatorio"), label: "Ambulatorio" },
            { ...getIconForType("CUP"), label: "CUP" },
            { ...getOsmIconForCategory("openstreetmap"), label: "OpenStreetMap" }
          ].map((item, index) => (
            <div key={index} className="trova-legend-item">
              <div
                className="legend-icon"
                style={{
                  background: item.color,
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  border: "2px solid white",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "12px",
                  fontWeight: "700"
                }}
              >
                <div style={{ fontSize: "12px", lineHeight: "1" }}>{item.icon}</div>
                <div style={{ fontSize: "6px", lineHeight: "1" }}>{item.text}</div>
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Export con memoizzazione per evitare re-render inutili
export const MappaInterattiva = React.memo(MappaInterattivaComponent);

export default MappaInterattiva;
