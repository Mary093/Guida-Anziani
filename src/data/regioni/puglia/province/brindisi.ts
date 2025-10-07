/**
 * FILE: brindisi.ts
 * SCOPO: Dati geografici della provincia di Brindisi
 * 
 * La provincia di Brindisi è un importante porto adriatico che rappresenta
 * il punto di collegamento principale tra l'Italia e i Balcani.
 * 
 * CARATTERISTICHE GEOGRAFICHE:
 * - Superficie: 1.839 km²
 * - Popolazione: ~400.000 abitanti
 * - Confina con: Bari, Taranto, Lecce
 * - Affacciata sul: Mar Adriatico
 * 
 * IMPORTANZA STRATEGICA:
 * - Porto di Brindisi (collegamenti con Albania, Montenegro, Grecia)
 * - Aeroporto internazionale
 * - Base militare NATO
 * - Centro industriale (petrolchimico, aeronautico)
 * - Turismo balneare (Ostuni, Fasano)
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
 * ARRAY: CITTA_BRINDISI
 * SCOPO: Contiene tutte le città della provincia di Brindisi con i relativi dati geografici
 * 
 * Questo array include 20 comuni della provincia di Brindisi, dal capoluogo Brindisi
 * ai comuni dell'entroterra e della costa.
 * 
 * CITTÀ PRINCIPALI:
 * - Brindisi: Capoluogo di provincia, importante porto adriatico
 * - Fasano: Città turistica con zoo safari e grotte
 * - Ostuni: "Città Bianca", importante centro turistico
 * - Francavilla Fontana: Centro agricolo e industriale
 * - Ceglie Messapica: Città storica con centro medievale
 * 
 * CITTÀ TURISTICHE:
 * - Ostuni: Patrimonio architettonico e turismo balneare
 * - Fasano: Zoo safari, grotte di Castellana, turismo
 * - Carovigno: Torre Guaceto, riserva naturale
 * - Cisternino: Borgo medievale, turismo rurale
 */
export const CITTA_BRINDISI: Citta[] = [
  // Capoluogo di provincia
  { nome: "Brindisi", cap: "72100", lat: 40.6388, lon: 17.9448 },
  
  // Città principali
  { nome: "Fasano", cap: "72015", lat: 40.8333, lon: 17.3667 },
  { nome: "Ostuni", cap: "72017", lat: 40.7333, lon: 17.5833 },
  { nome: "Francavilla Fontana", cap: "72021", lat: 40.5333, lon: 17.5833 },
  { nome: "Ceglie Messapica", cap: "72013", lat: 40.6500, lon: 17.5167 },
  { nome: "San Vito dei Normanni", cap: "72019", lat: 40.6500, lon: 17.7000 },
  
  // Città turistiche
  { nome: "Carovigno", cap: "72012", lat: 40.7000, lon: 17.6500 },
  { nome: "Cisternino", cap: "72014", lat: 40.7333, lon: 17.4333 },
  
  // Altri comuni
  { nome: "Villa Castelli", cap: "72029", lat: 40.5833, lon: 17.4833 },
  { nome: "Mesagne", cap: "72023", lat: 40.5667, lon: 17.8000 },
  { nome: "Latiano", cap: "72022", lat: 40.5333, lon: 17.7167 },
  { nome: "Erchie", cap: "72020", lat: 40.4333, lon: 17.7333 },
  { nome: "Oria", cap: "72024", lat: 40.5000, lon: 17.6333 },
  { nome: "San Donaci", cap: "72025", lat: 40.4500, lon: 17.9167 },
  { nome: "San Michele Salentino", cap: "72018", lat: 40.6333, lon: 17.6333 },
  { nome: "San Pancrazio Salentino", cap: "72026", lat: 40.4167, lon: 17.8333 },
  { nome: "San Pietro Vernotico", cap: "72027", lat: 40.4833, lon: 17.9833 },
  { nome: "Torchiarolo", cap: "72028", lat: 40.4833, lon: 18.0500 },
  { nome: "Cellino San Marco", cap: "72020", lat: 40.4667, lon: 17.9667 },
  { nome: "Torre Santa Susanna", cap: "72028", lat: 40.4667, lon: 17.7333 },
];

// ===== FUNZIONI HELPER =====

/**
 * FUNZIONE: getCittaByName
 * SCOPO: Trova una città per nome (ricerca case-insensitive)
 * 
 * @param nome - Nome della città da cercare
 * @returns Oggetto Citta se trovata, undefined altrimenti
 * 
 * ESEMPIO: getCittaByName("brindisi") → { nome: "Brindisi", cap: "72100", ... }
 */
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_BRINDISI.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

/**
 * FUNZIONE: getCittaByCap
 * SCOPO: Trova una città per codice postale
 * 
 * @param cap - Codice postale da cercare
 * @returns Oggetto Citta se trovata, undefined altrimenti
 * 
 * ESEMPIO: getCittaByCap("72100") → { nome: "Brindisi", cap: "72100", ... }
 */
export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_BRINDISI.find(citta => citta.cap === cap);
};

/**
 * FUNZIONE: getAllCittaNames
 * SCOPO: Restituisce l'elenco alfabetico di tutte le città della provincia
 * 
 * @returns Array di stringhe con i nomi delle città in ordine alfabetico
 * 
 * ESEMPIO: getAllCittaNames() → ["Brindisi", "Carovigno", "Ceglie Messapica", ...]
 */
export const getAllCittaNames = (): string[] => {
  return CITTA_BRINDISI.map(citta => citta.nome).sort();
};
