/**
 * Custom hook per la ricerca di POI (Points of Interest) tramite Overpass API.
 * Recupera strutture sanitarie e uffici pubblici da OpenStreetMap in una specifica area geografica.
 */

import { useEffect, useState } from "react";
import type { OverpassResponse, OsmFeature } from "../types";
import { featureName, featureAddress } from "../utilità/formattaIndirizzo";
import { OVERPASS_CONFIG } from "../configurazione/configurazioneAPI";
import { buildOverpassQuery, buildOverpassUrl, OVERPASS_MAX_RESULTS } from "../configurazione/queryOpenStreetMap";

/**
 * Stati possibili della ricerca Overpass
 */
type OverpassStatus = "idle" | "loading" | "error";

/**
 * Interfaccia per i parametri di input dell'hook
 */
interface UseOverpassSearchParams {
    /** Bounding box dell'area da cercare [south, north, west, east] o null */
    bbox: [number, number, number, number] | null;
    /** Funzione helper per descrivere il tipo di amenity */
    describeAmenity: (tags: Record<string, string>) => string;
}

/**
 * Interfaccia per il valore di ritorno dell'hook
 */
interface UseOverpassSearchReturn {
    /** Array di feature OSM trovate */
    features: OsmFeature[];
    /** Stato della ricerca (idle/loading/error) */
    status: OverpassStatus;
    /** Messaggio di errore, se presente */
    error: string | null;
    /** Feature attualmente selezionata */
    selectedFeature: OsmFeature | null;
    /** Funzione per selezionare una feature */
    selectFeature: (feature: OsmFeature | null) => void;
    /** Funzione per resettare lo stato della ricerca */
    reset: () => void;
}

/**
 * Hook personalizzato per la ricerca di POI tramite Overpass API di OpenStreetMap.
 * 
 * Questo hook gestisce la ricerca di strutture sanitarie (ospedali, farmacie, cliniche,
 * ambulatori) e uffici pubblici all'interno di un'area geografica definita da un bounding box.
 * 
 * **Categorie cercate:**
 * - amenity: hospital, clinic, doctors, dentist, pharmacy, nursing_home, social_facility
 * - healthcare: hospital, clinic, doctor, centre
 * - office: government, administrative, townhall
 * 
 * **Note importanti:**
 * - La ricerca viene avviata solo se è presente un bounding box valido
 * - Limite massimo: 120 risultati
 * - Timeout: 25 secondi
 * - La prima feature trovata viene selezionata automaticamente
 * 
 * @param params - Parametri contenenti bbox e funzione describeAmenity
 * @returns Oggetto contenente features, status, error, selectedFeature e funzioni di utilità
 * 
 * @example
 * ```tsx
 * const { features, status, error, selectedFeature } = useOverpassSearch({
 *   bbox: [41.0, 41.2, 16.8, 17.0],
 *   describeAmenity: (tags) => tags.amenity || "Struttura"
 * });
 * 
 * if (status === "loading") {
 *   return <p>Caricamento POI...</p>;
 * }
 * 
 * return (
 *   <ul>
 *     {features.map(feature => (
 *       <li key={feature.id}>{feature.name}</li>
 *     ))}
 *   </ul>
 * );
 * ```
 */
export const useRicercaStrutture = ({
    bbox,
    describeAmenity
}: UseOverpassSearchParams): UseOverpassSearchReturn => {
    const [features, setFeatures] = useState<OsmFeature[]>([]);
    const [status, setStatus] = useState<OverpassStatus>("idle");
    const [error, setError] = useState<string | null>(null);
    const [selectedFeature, setSelectedFeature] = useState<OsmFeature | null>(null);

    /**
     * Effect che gestisce la ricerca Overpass quando cambia il bounding box.
     * Cancella automaticamente le richieste pendenti quando il bbox cambia.
     */
    useEffect(() => {
        // Se non c'è un bounding box, reset lo stato
        if (!bbox) {
            setFeatures([]);
            setStatus("idle");
            setError(null);
            setSelectedFeature(null);
            return;
        }

        // Controller per cancellare la richiesta fetch
        const controller = new AbortController();

        /**
         * Funzione asincrona per recuperare i dati da Overpass API
         */
        const fetchOverpass = async () => {
            setStatus("loading");
            setError(null);

            // Costruisci query usando la funzione centralizzata
            const query = buildOverpassQuery(bbox);

            // Costruisci URL usando la funzione centralizzata (POST, quindi useGET=false)
            const url = buildOverpassUrl(bbox, false);

            const body = new URLSearchParams();
            body.set("data", query);

            try {
                const response = await fetch(url, {
                    method: "POST",
                    body,
                    headers: {
                        ...OVERPASS_CONFIG.headers,
                    },
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(`Risposta Overpass ${response.status}`);
                }

                const data = (await response.json()) as OverpassResponse;

                // Mappa gli elementi Overpass in OsmFeature
                const mapped: OsmFeature[] = data.elements
                    .map((element) => {
                        const tags = element.tags ?? {};

                        // Estrai coordinate (priorità: lat/lon diretti > center)
                        const coords =
                            element.lat && element.lon
                                ? { lat: element.lat, lon: element.lon }
                                : element.center;

                        // Se non ci sono coordinate, salta questo elemento
                        if (!coords) return null;

                        const address = featureAddress(tags);

                        return {
                            id: element.id,
                            name: featureName(tags, describeAmenity(tags)),
                            lat: coords.lat,
                            lon: coords.lon,
                            category: describeAmenity(tags),
                            ...(address && { address }),
                            tags,
                        } satisfies OsmFeature;
                    })
                    .filter((value): value is OsmFeature => value !== null)
                    .slice(0, OVERPASS_MAX_RESULTS); // Limita usando config

                setFeatures(mapped);
                setStatus("idle");
                setError(null);

                // Seleziona automaticamente la prima feature se disponibile
                setSelectedFeature(mapped.length > 0 ? mapped[0] : null);
            } catch (err) {
                // Se la richiesta è stata abortita, non fare nulla
                if (err instanceof DOMException && err.name === "AbortError") {
                    return;
                }

                // Gestisci altri errori
                setStatus("error");
                setError("Servizio Overpass temporaneamente non disponibile. Riprova più tardi.");
                setFeatures([]);
                setSelectedFeature(null);
            }
        };

        fetchOverpass();

        // Cleanup: abort fetch quando il component unmounts o bbox cambia
        return () => {
            controller.abort();
        };
    }, [bbox, describeAmenity]);

    /**
     * Funzione per selezionare manualmente una feature.
     * Utile per centrare la mappa su una struttura specifica.
     */
    const selectFeature = (feature: OsmFeature | null) => {
        setSelectedFeature(feature);
    };

    /**
     * Funzione per resettare completamente lo stato della ricerca.
     */
    const reset = () => {
        setFeatures([]);
        setStatus("idle");
        setError(null);
        setSelectedFeature(null);
    };

    return {
        features,
        status,
        error,
        selectedFeature,
        selectFeature,
        reset
    };
};
