/**
 * Tipi TypeScript per il componente TrovaStruttura.
 * Definisce le strutture dati utilizzate per geocoding, OSM e features.
 */

/**
 * Risultato della chiamata API Nominatim (geocoding).
 * Utilizzato per convertire indirizzi/CAP in coordinate geografiche.
 */
export type NominatimResult = {
    place_id: number;
    lat: string;
    lon: string;
    display_name: string;
    boundingbox: [string, string, string, string];
};

/**
 * Elemento della risposta API Overpass (dati OpenStreetMap).
 * Rappresenta un nodo, way o relation con metadati.
 */
export type OverpassElement = {
    id: number;
    type: "node" | "way" | "relation";
    lat?: number;
    lon?: number;
    center?: {
        lat: number;
        lon: number;
    };
    tags?: Record<string, string>;
};

/**
 * Risposta completa dall'API Overpass.
 */
export type OverpassResponse = {
    elements: OverpassElement[];
};

/**
 * Feature OSM normalizzata per la visualizzazione.
 * Contiene le informazioni essenziali di una struttura sanitaria.
 */
export type OsmFeature = {
    id: number;
    name: string;
    lat: number;
    lon: number;
    category: string;
    address?: string;
    tags: Record<string, string>;
};
