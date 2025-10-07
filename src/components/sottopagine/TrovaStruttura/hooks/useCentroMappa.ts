/**
 * Custom hook per gestire il centro della mappa in base ai filtri regionali.
 * Aggiorna automaticamente le coordinate del centro quando l'utente seleziona
 * una regione, provincia o città, fornendo un'esperienza di navigazione fluida.
 */

import { useEffect, useState } from "react";
import { DEFAULT_CENTER, BBOX_OFFSET } from "../configurazione/configurazioneMappa";
import { getCoordinateCitta } from "../utilità/mappatoreRegioni";

/**
 * Interfaccia per i parametri di input dell'hook
 */
interface UseMapCenterParams {
    /** Nome della regione selezionata */
    regione: string;
    /** Nome della provincia selezionata */
    provincia: string;
    /** Nome della città selezionata */
    citta: string;
}

/**
 * Interfaccia per il valore di ritorno dell'hook
 */
interface UseMapCenterReturn {
    /** Coordinate del centro della mappa [latitudine, longitudine] */
    center: [number, number];
    /** Bounding box della mappa [south, north, west, east] o null */
    bbox: [number, number, number, number] | null;
    /** Funzione per resettare il centro alla posizione di default (Roma) */
    resetCenter: () => void;
}

/**
 * Hook personalizzato per gestire il centro della mappa in base ai filtri geografici.
 * 
 * Quando l'utente seleziona una città o provincia, la mappa si centra automaticamente
 * sulle coordinate corrispondenti. Se nessun filtro è attivo, la mappa torna alla
 * posizione di default (Roma).
 * 
 * @param params - Parametri contenenti regione, provincia e città selezionate
 * @returns Oggetto contenente center, bbox e funzione resetCenter
 * 
 * @example
 * ```tsx
 * const { center, bbox, resetCenter } = useMapCenter({
 *   regione: "Puglia",
 *   provincia: "Bari",
 *   citta: "Bari"
 * });
 * 
 * // center sarà [41.1171, 16.8719] (coordinate di Bari)
 * // bbox avrà un offset di ±0.01 gradi
 * ```
 */
export const useCentroMappa = ({ regione, provincia, citta }: UseMapCenterParams): UseMapCenterReturn => {
    const [center, setCenter] = useState<[number, number]>(DEFAULT_CENTER);
    const [bbox, setBbox] = useState<[number, number, number, number] | null>(null);

    /**
     * Effect che aggiorna il centro della mappa quando cambiano i filtri geografici.
     * Priorità: città > provincia > default
     */
    useEffect(() => {
        // Se sono selezionate città o provincia, cerca le coordinate
        if ((citta || provincia) && regione) {
            const coordinate = getCoordinateCitta(regione, citta || provincia);

            if (coordinate) {
                // Centra la mappa sulle coordinate trovate
                setCenter([coordinate.lat, coordinate.lon]);

                // Imposta un bounding box approssimativo usando BBOX_OFFSET da config
                setBbox([
                    coordinate.lat - BBOX_OFFSET,
                    coordinate.lat + BBOX_OFFSET,
                    coordinate.lon - BBOX_OFFSET,
                    coordinate.lon + BBOX_OFFSET
                ]);
            }
        } else {
            // Se non ci sono filtri attivi, reset alla posizione di default
            setCenter(DEFAULT_CENTER);
            setBbox(null);
        }
    }, [citta, provincia, regione]);

    /**
     * Funzione per resettare manualmente il centro alla posizione di default.
     * Utile quando si vuole annullare tutti i filtri geografici.
     */
    const resetCenter = () => {
        setCenter(DEFAULT_CENTER);
        setBbox(null);
    };

    return {
        center,
        bbox,
        resetCenter
    };
};
