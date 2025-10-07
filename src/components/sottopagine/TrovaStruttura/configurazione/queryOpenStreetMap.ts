/**
 * overpassQueries.ts
 * 
 * Configurazione e builder per query Overpass API (OpenStreetMap).
 * Centralizza la costruzione delle query per recuperare POI sanitari.
 * 
 * Overpass API permette di interrogare il database OpenStreetMap
 * per recuperare nodi con specifici tag in un'area geografica.
 * 
 * @module overpassQueries
 * @see https://wiki.openstreetmap.org/wiki/Overpass_API
 */

/**
 * Timeout query Overpass (in secondi)
 * Tempo massimo di esecuzione della query sul server
 */
export const OVERPASS_TIMEOUT = 25;

/**
 * Limite massimo risultati
 * Numero massimo di POI da recuperare per evitare overload
 */
export const OVERPASS_MAX_RESULTS = 120;

/**
 * Tag amenity da cercare (strutture sanitarie)
 * @see https://wiki.openstreetmap.org/wiki/Key:amenity
 */
export const AMENITY_TAGS = [
  "hospital",      // Ospedali
  "clinic",        // Cliniche
  "doctors",       // Studi medici
  "pharmacy",      // Farmacie
  "dentist",       // Dentisti
  "nursing_home",  // Case di riposo
  "social_facility" // Strutture sociali
];

/**
 * Tag healthcare da cercare (categorie specifiche sanitarie)
 * @see https://wiki.openstreetmap.org/wiki/Key:healthcare
 */
export const HEALTHCARE_TAGS = [
  "hospital",      // Ospedali
  "clinic",        // Cliniche
  "doctor",        // Medici
  "pharmacy",      // Farmacie
  "dentist",       // Dentisti
  "physiotherapist", // Fisioterapisti
  "alternative",   // Medicine alternative
  "laboratory",    // Laboratori analisi
  "optometrist",   // Ottici
  "rehabilitation", // Centri riabilitazione
  "blood_donation", // Centri donazione sangue
  "birthing_center" // Centri nascita
];

/**
 * Tag office da cercare (uffici amministrativi sanitari)
 * @see https://wiki.openstreetmap.org/wiki/Key:office
 */
export const OFFICE_TAGS = [
  "government",      // Uffici governativi
  "administrative",  // Uffici amministrativi
  "association",     // Associazioni
  "ngo"              // ONG
];

/**
 * Costruisce una query Overpass per recuperare POI sanitari in un bbox
 * 
 * La query usa la sintassi Overpass QL e recupera:
 * - Nodi con tag amenity sanitari
 * - Nodi con tag healthcare
 * - Nodi con tag office (filtrati per ASL/sanità)
 * 
 * @param bbox - Bounding box [sud, nord, ovest, est]
 * @returns Query Overpass pronta per essere eseguita
 * 
 * @example
 * ```ts
 * const query = buildOverpassQuery([41.8, 41.9, 12.4, 12.5]);
 * const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
 * const response = await fetch(url);
 * ```
 */
export const buildOverpassQuery = (bbox: [number, number, number, number]): string => {
  const [south, north, west, east] = bbox;

  // Costruisci la lista di tag amenity
  const amenityUnion = AMENITY_TAGS.map(tag =>
    `node["amenity"="${tag}"](${south},${west},${north},${east});`
  ).join('\n    ');

  // Costruisci la lista di tag healthcare
  const healthcareUnion = HEALTHCARE_TAGS.map(tag =>
    `node["healthcare"="${tag}"](${south},${west},${north},${east});`
  ).join('\n    ');

  // Costruisci la lista di tag office
  const officeUnion = OFFICE_TAGS.map(tag =>
    `node["office"="${tag}"](${south},${west},${north},${east});`
  ).join('\n    ');

  // Query Overpass completa
  return `
    [out:json][timeout:${OVERPASS_TIMEOUT}];
    (
    ${amenityUnion}
    ${healthcareUnion}
    ${officeUnion}
    );
    out body ${OVERPASS_MAX_RESULTS};
  `.trim();
};

/**
 * URL base Overpass API (endpoint principale)
 */
export const OVERPASS_API_URL = "https://overpass-api.de/api/interpreter";

/**
 * URL alternativi Overpass API (fallback in caso di problemi)
 * Usare in caso di timeout o errori del server principale
 */
export const OVERPASS_API_FALLBACK_URLS = [
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.openstreetmap.ru/api/interpreter"
];

/**
 * Costruisce URL completo per query Overpass
 * 
 * @param bbox - Bounding box geografica
 * @param useGET - Se true usa GET, altrimenti POST (default: true)
 * @returns URL completo con query encoded
 * 
 * @example
 * ```ts
 * const url = buildOverpassUrl([41.8, 41.9, 12.4, 12.5]);
 * const response = await fetch(url);
 * ```
 */
export const buildOverpassUrl = (
  bbox: [number, number, number, number],
  useGET = true
): string => {
  const query = buildOverpassQuery(bbox);

  if (useGET) {
    return `${OVERPASS_API_URL}?data=${encodeURIComponent(query)}`;
  }

  // Per POST, ritorna solo l'URL base (query va nel body)
  return OVERPASS_API_URL;
};

/**
 * Mapping categorie amenity → descrizione italiana
 */
export const AMENITY_DESCRIPTIONS: Record<string, string> = {
  hospital: "Ospedale",
  clinic: "Clinica",
  doctors: "Studio medico",
  pharmacy: "Farmacia",
  dentist: "Dentista",
  nursing_home: "Casa di riposo",
  social_facility: "Servizio sociale"
};

/**
 * Mapping categorie healthcare → descrizione italiana
 */
export const HEALTHCARE_DESCRIPTIONS: Record<string, string> = {
  hospital: "Ospedale",
  clinic: "Clinica",
  doctor: "Studio medico",
  pharmacy: "Farmacia",
  dentist: "Dentista",
  physiotherapist: "Fisioterapista",
  alternative: "Medicina alternativa",
  laboratory: "Laboratorio analisi",
  optometrist: "Ottico",
  rehabilitation: "Centro riabilitazione",
  blood_donation: "Centro donazione sangue",
  birthing_center: "Centro nascita"
};

/**
 * Mapping categorie office → descrizione italiana
 */
export const OFFICE_DESCRIPTIONS: Record<string, string> = {
  government: "Ufficio amministrativo",
  administrative: "Ufficio amministrativo",
  association: "Associazione",
  ngo: "ONG",
  townhall: "Municipio"
};

// NOTA: describeAmenity è stato spostato in utilità/formattaIndirizzo.ts per evitare duplicazioni

export default {
  OVERPASS_TIMEOUT,
  OVERPASS_MAX_RESULTS,
  AMENITY_TAGS,
  HEALTHCARE_TAGS,
  OFFICE_TAGS,
  OVERPASS_API_URL,
  OVERPASS_API_FALLBACK_URLS,
  buildOverpassQuery,
  buildOverpassUrl,
  AMENITY_DESCRIPTIONS,
  HEALTHCARE_DESCRIPTIONS,
  OFFICE_DESCRIPTIONS
};
