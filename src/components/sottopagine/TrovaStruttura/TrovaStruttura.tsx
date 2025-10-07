import { useCallback, useEffect, useMemo, useState, lazy, Suspense } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./TrovaStruttura.css";
import { struttureSanitarie } from "../../../data/strutture";

// Lazy loading per componenti pesanti (performance)
const DashboardStatistiche = lazy(() => import("./componenti/DashboardStatistiche/DashboardStatistiche"));
const ElencoComuni = lazy(() => import("../ElencoComuni"));

// Import dei moduli modularizzati
import { getProvinceDisponibili } from "./utilità/mappatoreRegioni";
import { describeAmenity } from "./utilità/formattaIndirizzo";

// Import dei custom hooks
import { useCentroMappa } from "./hooks/useCentroMappa";
import { useRicercaCAP } from "./hooks/useRicercaCAP";
import { useRicercaStrutture } from "./hooks/useRicercaStrutture";
import { useFiltraggio } from "./hooks/useFiltraggio";

// Import dei componenti UI
import { PannelloFiltriRicerca } from "./componenti/PannelloFiltriRicerca";
import { MappaInterattiva } from "./componenti/MappaInterattiva";
import { ListaRisultati } from "./componenti/ListaRisultati";
import { StrutturePortale } from "./componenti/StrutturePortale";
import { ViewSizeControl, type ViewSize } from "./componenti/ViewSizeControl";

/**
 * Componente principale per la ricerca e visualizzazione di strutture sanitarie.
 */
const TrovaStruttura = () => {
  // Inizializzazione icone Leaflet - DISABILITA icone default per evitare sovrapposizioni
  useEffect(() => {
    // Rimuovi completamente le icone default di Leaflet
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconUrl: '',
      iconRetinaUrl: '',
      shadowUrl: '',
      iconSize: [0, 0],
      iconAnchor: [0, 0],
      popupAnchor: [0, 0],
      shadowSize: [0, 0]
    });
  }, []);

  // Stato per Easter Egg ElencoComuni
  const [mostraElencoComuni, setMostraElencoComuni] = useState(false);

  // Stato per dimensione vista (mappa e risultati) - con persistenza localStorage
  const [viewSize, setViewSize] = useState<ViewSize>(() => {
    const saved = localStorage.getItem("trova-view-size");
    return (saved === "compatta" || saved === "normale" || saved === "espansa")
      ? saved
      : "normale";
  });

  // Salva preferenza dimensione vista
  useEffect(() => {
    localStorage.setItem("trova-view-size", viewSize);
  }, [viewSize]);

  // ===== NOTA: Ordine degli hooks modificato per passare osmFeatures reali a useFiltraggio =====

  // Prima otteniamo i filtri iniziali da useFiltraggio con array vuoto
  // Poi useRicercaStrutture userà quei filtri
  // Infine useFiltraggio ri-renderizzerà con osmFeatures reali

  // 1. Custom hook per gestione filtri (primo render con osmFeatures vuoto)
  const {
    cap,
    setCap,
    tipologia,
    setTipologia,
    regione,
    setRegione,
    provincia,
    setProvincia,
    citta,
    setCitta,
    nomeStruttura,
    setNomeStruttura,
    ordinamento,
    setOrdinamento,
    hasLocalFilters,
    resetFilters,
    cittaDisponibili,
    filteredStatic
  } = useFiltraggio({
    struttureSanitarie,
    osmFeatures: []  // Temporaneamente vuoto, verrà popolato al prossimo render
  });

  // 2. Custom hook per gestione centro mappa (filtri regionali)
  const { center: regionalCenter, bbox: regionalBbox } = useCentroMappa({
    regione,
    provincia,
    citta
  });

  // 3. Custom hook per geocoding Nominatim (ricerca per CAP)
  const {
    center: nominatimCenter,
    bbox: nominatimBbox,
    status: nominatimStatus,
    error: nominatimError
  } = useRicercaCAP({
    cap,
    hasLocalFilters
  });

  // 4. Determina quale centro e bbox usare (priorità: filtri regionali > Nominatim)
  const center = hasLocalFilters ? regionalCenter : nominatimCenter;
  const bbox = hasLocalFilters ? regionalBbox : nominatimBbox;

  // 5. Custom hook per ricerca POI Overpass
  const {
    features: osmFeatures,
    status: overpassStatus,
    error: overpassError,
    selectedFeature,
    selectFeature: setSelectedFeature
  } = useRicercaStrutture({
    bbox,
    describeAmenity
  });

  // 6. Filtra osmFeatures (la logica è qui perché useFiltraggio non può ricevere osmFeatures in tempo reale)
  const filteredOsmFeatures = useMemo(() => {
    return osmFeatures.filter((feature) => {
      // Filtra per CAP se presente
      if (cap && cap.length >= 3) {
        const address = feature.address?.toLowerCase() || "";
        if (!address.includes(cap)) return false;
      }

      // Filtra per città se presente
      if (citta) {
        const address = feature.address?.toLowerCase() || "";
        if (!address.includes(citta.toLowerCase())) return false;
      }

      // Filtra per tipologia se presente
      if (tipologia) {
        const category = feature.category.toLowerCase();
        const tipologiaLower = tipologia.toLowerCase();

        // Mappa le categorie OSM alle tipologie del sistema
        switch (tipologiaLower) {
          case "ospedale":
            return category.includes("ospedale") || category.includes("hospital");
          case "farmacia":
            return category.includes("farmacia") || category.includes("pharmacy");
          case "ambulatorio":
            return category.includes("ambulatorio") || category.includes("clinic");
          case "asl":
            return category.includes("asl") || category.includes("health");
          default:
            return true;
        }
      }

      return true;
    });
  }, [osmFeatures, cap, citta, tipologia]);

  // 7. Handler memoizzati per ottimizzare performance
  const handleProvinciaChange = useCallback((value: string) => {
    setProvincia(value);
    setCitta(""); // Reset città quando cambia provincia
  }, [setProvincia, setCitta]);

  const handleMostraElencoComuni = useCallback(() => {
    setMostraElencoComuni(true);
  }, []);

  const handleChiudiElencoComuni = useCallback(() => {
    setMostraElencoComuni(false);
  }, []);

  // 8. Memoizza province disponibili
  const provinceDisponibili = useMemo(() => {
    return regione ? getProvinceDisponibili(regione) : [];
  }, [regione]);

  return (
    <div className={`trova-container view-size-${viewSize}`}>
      <h1 className="title is-3 trova-title">Trova struttura sanitaria o ufficio</h1>
      <p className="trova-subtitle">
        🏥 Cerca ospedali, farmacie, ASL e ambulatori in tutta Italia.
        📍 Filtra per zona e trova la struttura più vicina a te!
      </p>
      <PannelloFiltriRicerca cap={cap} onCapChange={setCap} tipologia={tipologia} onTipologiaChange={setTipologia} regione={regione} onRegioneChange={setRegione} provincia={provincia} onProvinciaChange={handleProvinciaChange} citta={citta} onCittaChange={setCitta} nomeStruttura={nomeStruttura} onNomeStrutturaChange={setNomeStruttura} provinceDisponibili={provinceDisponibili} cittaDisponibili={cittaDisponibili} onReset={resetFilters} />
      <div className="trova-status-group">
        {nominatimStatus === "loading" && <span>Ricerca area CAP con Nominatim…</span>}
        {nominatimStatus === "error" && nominatimError && <span className="trova-error">{nominatimError}</span>}
        {overpassStatus === "loading" && <span>Caricamento strutture dalla banca dati OpenStreetMap…</span>}
        {overpassStatus === "error" && overpassError && <span className="trova-error">{overpassError}</span>}
      </div>
      <div className="trova-main-layout">
        <MappaInterattiva
          center={center}
          bbox={bbox}
          selectedFeature={selectedFeature}
          onSelectFeature={setSelectedFeature}
          osmFeatures={filteredOsmFeatures}
          staticStructures={filteredStatic}
          viewSizeControl={
            <ViewSizeControl
              currentSize={viewSize}
              onSizeChange={setViewSize}
            />
          }
        />
        <ListaRisultati osmFeatures={filteredOsmFeatures} overpassStatus={overpassStatus} selectedFeature={selectedFeature} onSelectFeature={setSelectedFeature} />
      </div>

      {/* Sezione separata per strutture curate dal portale (fuori dalla griglia) */}
      <StrutturePortale
        staticStructures={filteredStatic}
        ordinamento={ordinamento}
        onOrdinamentoChange={setOrdinamento}
        hasSearchStarted={hasLocalFilters || cap.length >= 3}
      />

      {/* Lazy loading Dashboard per performance */}
      <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>📊 Caricamento statistiche...</div>}>
        <DashboardStatistiche />
      </Suspense>

      {/* Easter Egg: Pulsante Portale Database Comuni - Dopo statistiche (posizione tradizionale) */}
      <div className="easter-egg-button-container">
        <button
          onClick={handleMostraElencoComuni}
          className="easter-egg-button"
          title="Easter Egg: Esplora tutti i comuni italiani 🥚"
        >
          🗺️ Database Comuni
        </button>
      </div>

      {/* Modal ElencoComuni - Lazy loaded */}
      {mostraElencoComuni && (
        <div
          className="easter-egg-modal-overlay"
          onClick={handleChiudiElencoComuni}
        >
          <div
            className="easter-egg-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleChiudiElencoComuni}
              className="easter-egg-close-button"
              title="Chiudi"
            >
              ✕
            </button>
            <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Caricamento database comuni...</div>}>
              <ElencoComuni />
            </Suspense>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrovaStruttura;
