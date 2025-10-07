/**
 * FILE: bat.ts
 * SCOPO: Dati geografici della provincia di Barletta-Andria-Trani (BAT)
 * 
 * La provincia BAT è la più recente della Puglia, istituita nel 2004,
 * e rappresenta un importante centro storico e culturale della regione.
 * 
 * CARATTERISTICHE GEOGRAFICHE:
 * - Superficie: 1.543 km²
 * - Popolazione: ~390.000 abitanti
 * - Confina con: Bari, Foggia, Potenza (Basilicata)
 * - Affacciata sul: Mar Adriatico
 * 
 * IMPORTANZA STORICA E CULTURALE:
 * - Barletta: Sfida di Barletta (1503), Colosso di Barletta
 * - Andria: Castel del Monte (Patrimonio UNESCO)
 * - Trani: Cattedrale romanica, centro storico
 * - Canosa di Puglia: Sito archeologico romano
 * - Margherita di Savoia: Saline storiche
 * - Bisceglie: Dolmen e menhir preistorici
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

export const CITTA_BAT: Citta[] = [
  { nome: "Barletta", cap: "76121", lat: 41.3215, lon: 16.2875 },
  { nome: "Andria", cap: "76123", lat: 41.2215, lon: 16.2950 },
  { nome: "Trani", cap: "76125", lat: 41.2744, lon: 16.4161 },
  { nome: "Canosa di Puglia", cap: "76012", lat: 41.2222, lon: 16.0672 },
  { nome: "Margherita di Savoia", cap: "76016", lat: 41.3667, lon: 16.0333 },
  { nome: "Minervino Murge", cap: "76013", lat: 41.0833, lon: 16.0833 },
  { nome: "San Ferdinando di Puglia", cap: "76017", lat: 41.3000, lon: 16.0667 },
  { nome: "Trinitapoli", cap: "76015", lat: 41.3500, lon: 16.0833 },
  { nome: "Bisceglie", cap: "76011", lat: 41.2425, lon: 16.5039 },
  { nome: "Spinazzola", cap: "70058", lat: 40.9667, lon: 16.0833 },
];

// Funzioni helper
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_BAT.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_BAT.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_BAT.map(citta => citta.nome).sort();
};
