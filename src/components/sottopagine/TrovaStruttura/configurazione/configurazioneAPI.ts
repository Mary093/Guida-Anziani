/**
 * apiConfig.ts
 * 
 * Configurazione centralizzata per le API esterne.
 * Contiene URL, timeout, debounce e altre impostazioni per Nominatim e Overpass.
 * 
 * @module apiConfig
 */

/**
 * Configurazione Nominatim API (geocoding CAP → coordinate)
 */
export const NOMINATIM_CONFIG = {
  /** URL base API */
  baseUrl: "https://nominatim.openstreetmap.org/search",

  /** Timeout richiesta (ms) */
  timeout: 10000,

  /** Debounce input CAP (ms) - attesa prima di lanciare la ricerca */
  debounceDelay: 450,

  /** Formato risposta */
  format: "json",

  /** Paese per limitare risultati */
  countrycodes: "it",

  /** Headers richiesta */
  headers: {
    "Accept": "application/json",
    "User-Agent": "SeniorSupport/1.0" // Identificativo applicazione (richiesto da Nominatim)
  },

  /** Numero minimo caratteri CAP per attivare ricerca */
  minCapLength: 5,

  /** Lunghezza massima CAP italiano */
  maxCapLength: 5
};

/**
 * Configurazione Overpass API (ricerca POI OpenStreetMap)
 */
export const OVERPASS_CONFIG = {
  /** URL base API principale */
  baseUrl: "https://overpass-api.de/api/interpreter",

  /** URL fallback (in caso di errori sul principale) */
  fallbackUrls: [
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.openstreetmap.org.ru/api/interpreter"
  ],

  /** Timeout query (secondi) - tempo massimo esecuzione sul server */
  queryTimeout: 25,

  /** Timeout richiesta HTTP (ms) */
  requestTimeout: 30000,

  /** Limite massimo risultati */
  maxResults: 120,

  /** Headers richiesta */
  headers: {
    "Accept": "application/json",
    "Content-Type": "application/x-www-form-urlencoded"
  },

  /** Retry automatici in caso di errore */
  retryAttempts: 1,

  /** Delay tra retry (ms) */
  retryDelay: 2000
};

/**
 * Configurazione generale API
 */
export const API_CONFIG = {
  /** Abilita cache locale (localStorage) per ridurre chiamate */
  enableCache: true,

  /** Durata cache (ms) - 1 ora */
  cacheDuration: 3600000,

  /** Abilita logging richieste API (per debug) */
  enableLogging: false,

  /** Mostra toast errori all'utente */
  showErrorToasts: true
};

/**
 * Messaggi di errore standard
 */
export const ERROR_MESSAGES = {
  nominatim: {
    timeout: "Timeout ricerca CAP. Riprova più tardi.",
    network: "Errore di connessione. Verifica la tua connessione internet.",
    notFound: "CAP non trovato. Verifica il codice inserito.",
    generic: "Errore durante la ricerca. Riprova più tardi."
  },
  overpass: {
    timeout: "Timeout caricamento strutture. L'area potrebbe essere troppo grande.",
    network: "Errore di connessione. Verifica la tua connessione internet.",
    tooManyResults: "Troppi risultati trovati. Prova a restringere l'area di ricerca.",
    generic: "Errore durante il caricamento delle strutture. Riprova più tardi."
  }
};

/**
 * Costruisce URL Nominatim per ricerca CAP
 * 
 * @param cap - Codice postale da cercare
 * @returns URL completo per la richiesta
 * 
 * @example
 * ```ts
 * const url = buildNominatimUrl("00100");
 * // "https://nominatim.openstreetmap.org/search?postalcode=00100&country=Italy&format=json&countrycodes=it"
 * ```
 */
export const buildNominatimUrl = (cap: string): string => {
  const params = new URLSearchParams({
    postalcode: cap,
    country: "Italy",
    format: NOMINATIM_CONFIG.format,
    countrycodes: NOMINATIM_CONFIG.countrycodes
  });

  return `${NOMINATIM_CONFIG.baseUrl}?${params.toString()}`;
};

/**
 * Valida un CAP italiano
 * 
 * @param cap - CAP da validare
 * @returns true se il CAP è valido (5 cifre)
 * 
 * @example
 * ```ts
 * validateCap("00100"); // true
 * validateCap("123");   // false
 * validateCap("abcde"); // false
 * ```
 */
export const validateCap = (cap: string): boolean => {
  const capRegex = /^\d{5}$/;
  return capRegex.test(cap);
};

/**
 * Sanitizza input CAP (rimuove caratteri non numerici)
 * 
 * @param value - Valore da sanitizzare
 * @returns CAP sanitizzato (solo numeri, max 5 cifre)
 * 
 * @example
 * ```ts
 * sanitizeCap("001-00"); // "00100"
 * sanitizeCap("abc123"); // "123"
 * ```
 */
// NOTA: sanitizeCap è stato spostato in utilità/formattaIndirizzo.ts per evitare duplicazioni

/**
 * Ottiene messaggio di errore user-friendly
 * 
 * @param api - API che ha generato l'errore ("nominatim" | "overpass")
 * @param errorType - Tipo di errore
 * @returns Messaggio localizzato
 */
export const getErrorMessage = (
  api: "nominatim" | "overpass",
  errorType: "timeout" | "network" | "notFound" | "tooManyResults" | "generic"
): string => {
  const messages = ERROR_MESSAGES[api];
  if (errorType in messages) {
    return messages[errorType as keyof typeof messages];
  }
  return messages.generic;
};

export default {
  NOMINATIM_CONFIG,
  OVERPASS_CONFIG,
  API_CONFIG,
  ERROR_MESSAGES,
  buildNominatimUrl,
  validateCap,
  getErrorMessage
};
