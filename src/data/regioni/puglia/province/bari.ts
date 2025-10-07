/**
 * FILE: bari.ts
 * SCOPO: Dati geografici della provincia di Bari
 * 
 * La provincia di Bari è il capoluogo di regione della Puglia e rappresenta
 * il centro economico, amministrativo e culturale più importante della regione.
 * 
 * CARATTERISTICHE GEOGRAFICHE:
 * - Superficie: 3.821 km²
 * - Popolazione: ~1.250.000 abitanti
 * - Confina con: BAT, Foggia, Potenza (Basilicata)
 * - Affacciata sul: Mar Adriatico
 * 
 * IMPORTANZA ECONOMICA:
 * - Centro industriale e commerciale
 * - Porto di Bari (collegamenti con Albania, Montenegro, Grecia)
 * - Aeroporto internazionale
 * - Sede di università e centri di ricerca
 */

/**
 * INTERFACCIA: Citta
 * SCOPO: Definisce la struttura dati per le città della provincia
 * 
 * Ogni città contiene:
 * - nome: Nome completo della città
 * - cap: Codice postale
 * - lat: Latitudine GPS
 * - lon: Longitudine GPS
 */
export interface Citta {
  nome: string;    // Nome completo della città
  cap: string;     // Codice postale
  lat: number;     // Latitudine GPS
  lon: number;     // Longitudine GPS
}

/**
 * ARRAY: CITTA_BARI
 * SCOPO: Contiene tutte le città della provincia di Bari con i relativi dati geografici
 * 
 * Questo array include 52 comuni della provincia di Bari, dal capoluogo Bari
 * ai comuni più piccoli dell'entroterra e della costa.
 * 
 * CITTÀ PRINCIPALI:
 * - Bari: Capoluogo di provincia e di regione
 * - Altamura: Importante centro storico e culturale
 * - Monopoli: Città costiera con porto turistico
 * - Corato: Centro agricolo e industriale
 * - Molfetta: Porto peschereccio e centro industriale
 * - Bitonto: Città storica con centro medievale
 * 
 * CITTÀ TURISTICHE:
 * - Alberobello: Patrimonio UNESCO per i trulli
 * - Polignano a Mare: Località balneare
 * - Castellana Grotte: Grotte turistiche
 * - Locorotondo: Città dei trulli
 */
export const CITTA_BARI: Citta[] = [
  // Capoluogo di provincia
  { nome: "Bari", cap: "70121", lat: 41.1177, lon: 16.8719 },
  
  // Città principali
  { nome: "Bitonto", cap: "70032", lat: 41.1108, lon: 16.6958 },
  { nome: "Molfetta", cap: "70056", lat: 41.2044, lon: 16.5981 },
  { nome: "Altamura", cap: "70022", lat: 40.8253, lon: 16.5497 },
  { nome: "Monopoli", cap: "70043", lat: 40.9528, lon: 17.2978 },
  { nome: "Gravina in Puglia", cap: "70024", lat: 40.8178, lon: 16.4222 },
  { nome: "Corato", cap: "70033", lat: 41.1519, lon: 16.4125 },
  
  // Comuni dell'entroterra
  { nome: "Bitetto", cap: "70020", lat: 41.0333, lon: 16.7500 },
  { nome: "Bitritto", cap: "70020", lat: 41.0500, lon: 16.8167 },
  { nome: "Cassano delle Murge", cap: "70020", lat: 40.8833, lon: 16.7667 },
  { nome: "Castellana Grotte", cap: "70013", lat: 40.8833, lon: 17.1667 },
  { nome: "Grumo Appula", cap: "70025", lat: 41.0167, lon: 16.7000 },
  { nome: "Palo del Colle", cap: "70027", lat: 41.0500, lon: 16.7000 },
  { nome: "Poggiorsini", cap: "70020", lat: 40.9167, lon: 16.2500 },
  { nome: "Sammichele di Bari", cap: "70010", lat: 40.8833, lon: 16.9500 },
  { nome: "Spinazzola", cap: "70058", lat: 40.9667, lon: 16.0833 },
  { nome: "Turi", cap: "70010", lat: 40.9167, lon: 17.0167 },
  { nome: "Ruvo di Puglia", cap: "70037", lat: 41.1172, lon: 16.4883 },
  { nome: "Terlizzi", cap: "70038", lat: 41.1289, lon: 16.5458 },
  { nome: "Giovinazzo", cap: "70054", lat: 41.1833, lon: 16.6667 },
  { nome: "Modugno", cap: "70026", lat: 41.0833, lon: 16.7833 },
  { nome: "Noicattaro", cap: "70016", lat: 41.0333, lon: 16.9833 },
  { nome: "Rutigliano", cap: "70018", lat: 41.0167, lon: 17.0167 },
  { nome: "Casamassima", cap: "70010", lat: 40.9667, lon: 16.9167 },
  { nome: "Sannicandro di Bari", cap: "70028", lat: 40.8833, lon: 16.8000 },
  { nome: "Acquaviva delle Fonti", cap: "70021", lat: 40.9000, lon: 16.8333 },
  { nome: "Adelfia", cap: "70010", lat: 41.0000, lon: 16.8833 },
  
  // Città turistiche
  { nome: "Alberobello", cap: "70011", lat: 40.7833, lon: 17.2333 },
  { nome: "Polignano a Mare", cap: "70044", lat: 40.9833, lon: 17.2167 },
  { nome: "Locorotondo", cap: "70010", lat: 40.7500, lon: 17.3167 },
  
  // Altri comuni
  { nome: "Binetto", cap: "70020", lat: 41.0167, lon: 16.7167 },
  { nome: "Capurso", cap: "70010", lat: 41.0500, lon: 16.9167 },
  { nome: "Cellamare", cap: "70010", lat: 41.0167, lon: 16.9333 },
  { nome: "Conversano", cap: "70014", lat: 40.9667, lon: 17.1167 },
  { nome: "Gioia del Colle", cap: "70023", lat: 40.8000, lon: 16.9333 },
  { nome: "Noci", cap: "70015", lat: 40.8000, lon: 17.1333 },
  { nome: "Putignano", cap: "70017", lat: 40.8500, lon: 17.1167 },
  { nome: "Santeramo in Colle", cap: "70029", lat: 40.8000, lon: 16.7500 },
  { nome: "Toritto", cap: "70020", lat: 40.9833, lon: 16.6667 },
  { nome: "Triggiano", cap: "70019", lat: 41.0667, lon: 16.9167 },
  { nome: "Valenzano", cap: "70010", lat: 41.0333, lon: 16.8833 },
  { nome: "Mola di Bari", cap: "70042", lat: 41.0600, lon: 17.0900 },
];

// ===== FUNZIONI HELPER =====

/**
 * FUNZIONE: getCittaByName
 * SCOPO: Trova una città per nome (ricerca case-insensitive)
 * 
 * @param nome - Nome della città da cercare
 * @returns Oggetto Citta se trovata, undefined altrimenti
 * 
 * ESEMPIO: getCittaByName("bari") → { nome: "Bari", cap: "70121", ... }
 */
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_BARI.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

/**
 * FUNZIONE: getCittaByCap
 * SCOPO: Trova una città per codice postale
 * 
 * @param cap - Codice postale da cercare
 * @returns Oggetto Citta se trovata, undefined altrimenti
 * 
 * ESEMPIO: getCittaByCap("70121") → { nome: "Bari", cap: "70121", ... }
 */
export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_BARI.find(citta => citta.cap === cap);
};

/**
 * FUNZIONE: getAllCittaNames
 * SCOPO: Restituisce l'elenco alfabetico di tutte le città della provincia
 * 
 * @returns Array di stringhe con i nomi delle città in ordine alfabetico
 * 
 * ESEMPIO: getAllCittaNames() → ["Acquaviva delle Fonti", "Adelfia", "Alberobello", ...]
 */
export const getAllCittaNames = (): string[] => {
  return CITTA_BARI.map(citta => citta.nome).sort();
};
