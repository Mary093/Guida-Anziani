/**
 * Custom hook per la ricerca geocoding tramite Nominatim API.
 * Converte un codice postale (CAP) in coordinate geografiche e bounding box,
 * permettendo di centrare la mappa su una specifica area.
 */

import { useEffect, useState } from "react";
import { DEFAULT_CENTER } from "../configurazione/configurazioneMappa";
import { NOMINATIM_CONFIG, buildNominatimUrl } from "../configurazione/configurazioneAPI";
import type { NominatimResult } from "../types";

/**
 * Stati possibili della ricerca Nominatim
 */
type NominatimStatus = "idle" | "loading" | "error";

/**
 * Interfaccia per i parametri di input dell'hook
 */
interface UseNominatimSearchParams {
    /** Codice postale (CAP) da cercare */
    cap: string;
    /** Flag che indica se ci sono filtri locali attivi (regione/provincia/città) */
    hasLocalFilters: boolean;
}

/**
 * Interfaccia per il valore di ritorno dell'hook
 */
interface UseNominatimSearchReturn {
    /** Coordinate del centro trovato [latitudine, longitudine] */
    center: [number, number];
    /** Bounding box dell'area trovata [south, north, west, east] o null */
    bbox: [number, number, number, number] | null;
    /** Stato della ricerca (idle/loading/error) */
    status: NominatimStatus;
    /** Messaggio di errore, se presente */
    error: string | null;
    /** Funzione per resettare lo stato della ricerca */
    reset: () => void;
}

/**
 * Hook personalizzato per la ricerca geocoding tramite Nominatim API di OpenStreetMap.
 * 
 * Questo hook gestisce automaticamente la ricerca delle coordinate geografiche
 * quando l'utente inserisce un CAP. Include debouncing (450ms), gestione degli
 * errori e cancellazione delle richieste pendenti.
 * 
 * **Note importanti:**
 * - La ricerca viene disabilitata se ci sono filtri locali attivi (regione/provincia/città)
 * - Il CAP deve avere almeno 3 cifre per avviare la ricerca
 * - Le richieste sono debounced per evitare troppe chiamate API
 * - Rispetta la policy di utilizzo di Nominatim (max 1 req/sec)
 * 
 * @param params - Parametri contenenti CAP e flag dei filtri locali
 * @returns Oggetto contenente center, bbox, status, error e funzione reset
 * 
 * @example
 * ```tsx
 * const { center, bbox, status, error } = useNominatimSearch({
 *   cap: "70100",
 *   hasLocalFilters: false
 * });
 * 
 * if (status === "loading") {
 *   return <p>Ricerca in corso...</p>;
 * }
 * 
 * if (error) {
 *   return <p>Errore: {error}</p>;
 * }
 * ```
 */
export const useRicercaCAP = ({
    cap,
    hasLocalFilters
}: UseNominatimSearchParams): UseNominatimSearchReturn => {
    const [center, setCenter] = useState<[number, number]>(DEFAULT_CENTER);
    const [bbox, setBbox] = useState<[number, number, number, number] | null>(null);
    const [status, setStatus] = useState<NominatimStatus>("idle");
    const [error, setError] = useState<string | null>(null);

    /**
     * Effect che gestisce la ricerca geocoding quando cambia il CAP.
     * Include logica di debouncing e gestione degli errori.
     */
    useEffect(() => {
        // Se ci sono filtri locali attivi, disabilita la ricerca Nominatim
        if (hasLocalFilters) {
            setStatus("idle");
            setError(null);
            return;
        }

        // Se il CAP è troppo corto, reset lo stato
        if (cap.length < NOMINATIM_CONFIG.minCapLength) {
            setBbox(null);
            setCenter(DEFAULT_CENTER);
            setStatus("idle");
            setError(null);
            return;
        }

        // Controller per cancellare la richiesta fetch
        const controller = new AbortController();

        // Debouncing: attendi usando il delay configurato
        const timeoutId = setTimeout(async () => {
            setStatus("loading");
            setError(null);

            try {
                // Costruisci l'URL per Nominatim API usando la funzione del config
                const url = buildNominatimUrl(cap);

                const response = await fetch(url, {
                    signal: controller.signal,
                    headers: {
                        ...NOMINATIM_CONFIG.headers,
                        "Accept-Language": "it",
                    },
                });

                if (!response.ok) {
                    throw new Error(`Risposta Nominatim ${response.status}`);
                }

                const data: NominatimResult[] = await response.json();

                // Se non ci sono risultati
                if (data.length === 0) {
                    setBbox(null);
                    setCenter(DEFAULT_CENTER);
                    setStatus("error");
                    setError("CAP non trovato su OpenStreetMap. Prova con un CAP vicino.");
                    return;
                }

                // Estrai coordinate e bounding box
                const [south, north, west, east] = data[0].boundingbox.map((value) =>
                    Number(value)
                ) as [number, number, number, number];

                setBbox([south, north, west, east]);
                setCenter([Number(data[0].lat), Number(data[0].lon)]);
                setStatus("idle");
                setError(null);
            } catch (err) {
                // Se la richiesta è stata abortita, non fare nulla
                if (err instanceof DOMException && err.name === "AbortError") {
                    return;
                }

                // Gestisci altri errori
                setStatus("error");
                setError("Servizio Nominatim temporaneamente non disponibile. Riprova più tardi.");
                setBbox(null);
                setCenter(DEFAULT_CENTER);
            }
        }, NOMINATIM_CONFIG.debounceDelay); // Debounce configurato

        // Cleanup: cancella timeout e abort fetch
        return () => {
            clearTimeout(timeoutId);
            controller.abort();
        };
    }, [cap, hasLocalFilters]);

    /**
     * Funzione per resettare manualmente lo stato della ricerca.
     * Utile quando si vuole annullare la ricerca corrente.
     */
    const reset = () => {
        setCenter(DEFAULT_CENTER);
        setBbox(null);
        setStatus("idle");
        setError(null);
    };

    return {
        center,
        bbox,
        status,
        error,
        reset
    };
};
