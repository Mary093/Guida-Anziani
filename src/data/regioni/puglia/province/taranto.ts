/**
 * FILE: taranto.ts
 * SCOPO: Dati geografici della provincia di Taranto
 * 
 * La provincia di Taranto è un importante centro industriale e militare
 * che rappresenta il punto di collegamento tra la Puglia e la Basilicata.
 * 
 * CARATTERISTICHE GEOGRAFICHE:
 * - Superficie: 2.430 km²
 * - Popolazione: ~580.000 abitanti
 * - Confina con: Bari, Brindisi, Lecce, Potenza (Basilicata)
 * - Affacciata sul: Mar Ionio
 * 
 * IMPORTANZA ECONOMICA E STRATEGICA:
 * - Porto di Taranto (importante base navale)
 * - Centro siderurgico (ex ILVA)
 * - Turismo balneare (Mar Piccolo, Mar Grande)
 * - Agricoltura (uva da tavola, olive, agrumi)
 * - Martina Franca (centro storico e turistico)
 * - Valle d'Itria (trulli e masserie)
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

export const CITTA_TARANTO: Citta[] = [
  { nome: "Taranto", cap: "74100", lat: 40.4692, lon: 17.2400 },
  { nome: "Martina Franca", cap: "74015", lat: 40.7000, lon: 17.3333 },
  { nome: "Grottaglie", cap: "74023", lat: 40.5333, lon: 17.4333 },
  { nome: "Massafra", cap: "74016", lat: 40.5833, lon: 16.8667 },
  { nome: "Castellaneta", cap: "74011", lat: 40.6167, lon: 16.9333 },
  { nome: "Mottola", cap: "74017", lat: 40.6333, lon: 17.0333 },
  { nome: "Palagianello", cap: "74018", lat: 40.6000, lon: 16.9667 },
  { nome: "Palagiano", cap: "74019", lat: 40.5667, lon: 17.0333 },
  { nome: "Crispiano", cap: "74012", lat: 40.6167, lon: 17.2333 },
  { nome: "Statte", cap: "74100", lat: 40.5167, lon: 17.2000 },
  { nome: "Manduria", cap: "74024", lat: 40.4000, lon: 17.6333 },
  { nome: "Sava", cap: "74028", lat: 40.4167, lon: 17.5500 },
  { nome: "Maruggio", cap: "74020", lat: 40.3167, lon: 17.5667 },
  { nome: "Lizzano", cap: "74020", lat: 40.3833, lon: 17.4500 },
  { nome: "Pulsano", cap: "74026", lat: 40.3833, lon: 17.3500 },
  { nome: "Monteiasi", cap: "74020", lat: 40.5000, lon: 17.3833 },
  { nome: "Monteparano", cap: "74020", lat: 40.4500, lon: 17.4167 },
  { nome: "Roccaforzata", cap: "74020", lat: 40.4333, lon: 17.4000 },
  { nome: "San Giorgio Ionico", cap: "74027", lat: 40.4500, lon: 17.3667 },
  { nome: "San Marzano di San Giuseppe", cap: "74020", lat: 40.4500, lon: 17.5000 },
  { nome: "Fragagnano", cap: "74022", lat: 40.4333, lon: 17.4667 },
  { nome: "Carosino", cap: "74021", lat: 40.4667, lon: 17.3833 },
  { nome: "Avetrana", cap: "74020", lat: 40.3500, lon: 17.7167 },
  { nome: "Ginosa", cap: "74013", lat: 40.5667, lon: 16.7667 },
  { nome: "Laterza", cap: "74014", lat: 40.6167, lon: 16.8000 },
  { nome: "Montemesola", cap: "74020", lat: 40.5667, lon: 17.1333 },
  { nome: "Faggiano", cap: "74020", lat: 40.4167, lon: 17.3833 },
  { nome: "Leporano", cap: "74020", lat: 40.3833, lon: 17.3333 },
  { nome: "Torricella", cap: "74020", lat: 40.3500, lon: 17.5000 },
];

// Funzioni helper
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_TARANTO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_TARANTO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_TARANTO.map(citta => citta.nome).sort();
};
