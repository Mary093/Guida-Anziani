/**
 * FILE: foggia.ts
 * SCOPO: Dati geografici della provincia di Foggia
 * 
 * La provincia di Foggia è la più estesa della Puglia e rappresenta
 * il cuore agricolo della regione, con il Tavoliere delle Puglie.
 * 
 * CARATTERISTICHE GEOGRAFICHE:
 * - Superficie: 7.007 km² (la più estesa della Puglia)
 * - Popolazione: ~600.000 abitanti
 * - Confina con: Bari, BAT, Campania, Molise
 * - Affacciata sul: Mar Adriatico (Gargano)
 * 
 * IMPORTANZA ECONOMICA:
 * - Tavoliere delle Puglie (granaio d'Italia)
 * - Parco Nazionale del Gargano
 * - Turismo balneare (Vieste, Peschici, Rodi Garganico)
 * - Agricoltura intensiva (cereali, pomodori, olive)
 * - San Giovanni Rotondo (santuario di Padre Pio)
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

export const CITTA_FOGGIA: Citta[] = [
  { nome: "Foggia", cap: "71100", lat: 41.4622, lon: 15.5439 },
  { nome: "San Severo", cap: "71016", lat: 41.6833, lon: 15.3833 },
  { nome: "Cerignola", cap: "71040", lat: 41.2667, lon: 15.9000 },
  { nome: "Manfredonia", cap: "71043", lat: 41.6333, lon: 15.9167 },
  { nome: "Lucera", cap: "71036", lat: 41.5000, lon: 15.3333 },
  { nome: "San Giovanni Rotondo", cap: "71013", lat: 41.7000, lon: 15.7333 },
  { nome: "Vieste", cap: "71019", lat: 41.8833, lon: 16.1667 },
  { nome: "Torremaggiore", cap: "71017", lat: 41.6833, lon: 15.2833 },
  { nome: "Apricena", cap: "71011", lat: 41.7833, lon: 15.4333 },
  { nome: "Monte Sant'Angelo", cap: "71037", lat: 41.7000, lon: 15.9667 },
  { nome: "Rodi Garganico", cap: "71012", lat: 41.9167, lon: 15.8833 },
  { nome: "Mattinata", cap: "71030", lat: 41.7167, lon: 16.0500 },
  { nome: "Lesina", cap: "71010", lat: 41.8667, lon: 15.3500 },
  { nome: "Peschici", cap: "71010", lat: 41.9333, lon: 16.0167 },
  { nome: "Vico del Gargano", cap: "71018", lat: 41.9000, lon: 15.9667 },
  { nome: "Ischitella", cap: "71010", lat: 41.9167, lon: 15.9000 },
  { nome: "Carpino", cap: "71010", lat: 41.8500, lon: 15.8500 },
  { nome: "Cagnano Varano", cap: "71010", lat: 41.8333, lon: 15.7667 },
  { nome: "San Nicandro Garganico", cap: "71015", lat: 41.8333, lon: 15.5667 },
  { nome: "Poggio Imperiale", cap: "71010", lat: 41.8167, lon: 15.3667 },
  { nome: "Accadia", cap: "71021", lat: 41.1667, lon: 15.3333 },
  { nome: "Alberona", cap: "71031", lat: 41.4333, lon: 15.1167 },
  { nome: "Anzano di Puglia", cap: "71020", lat: 41.1167, lon: 15.2833 },
  { nome: "Ascoli Satriano", cap: "71022", lat: 41.2000, lon: 15.5667 },
  { nome: "Biccari", cap: "71032", lat: 41.4000, lon: 15.2000 },
  { nome: "Bovino", cap: "71023", lat: 41.2500, lon: 15.3500 },
  { nome: "Candela", cap: "71024", lat: 41.1333, lon: 15.5167 },
  { nome: "Carapelle", cap: "71041", lat: 41.3667, lon: 15.7000 },
  { nome: "Carlantino", cap: "71033", lat: 41.6000, lon: 14.9833 },
  { nome: "Casalnuovo Monterotaro", cap: "71034", lat: 41.6167, lon: 15.1000 },
  { nome: "Casalvecchio di Puglia", cap: "71035", lat: 41.5833, lon: 15.1167 },
  { nome: "Castelluccio dei Sauri", cap: "71025", lat: 41.3000, lon: 15.4833 },
  { nome: "Castelluccio Valmaggiore", cap: "71026", lat: 41.3500, lon: 15.2000 },
  { nome: "Castelnuovo della Daunia", cap: "71027", lat: 41.5833, lon: 15.1167 },
  { nome: "Celenza Valfortore", cap: "71028", lat: 41.5667, lon: 15.0667 },
  { nome: "Celle di San Vito", cap: "71029", lat: 41.3333, lon: 15.1833 },
  { nome: "Chieuti", cap: "71010", lat: 41.8500, lon: 15.1667 },
  { nome: "Deliceto", cap: "71026", lat: 41.2167, lon: 15.3833 },
  { nome: "Faeto", cap: "71020", lat: 41.3167, lon: 15.1500 },
  { nome: "Isole Tremiti", cap: "71040", lat: 42.1167, lon: 15.5000 },
  { nome: "Monteleone di Puglia", cap: "71020", lat: 41.1667, lon: 15.2500 },
  { nome: "Motta Montecorvino", cap: "71030", lat: 41.5000, lon: 15.1167 },
  { nome: "Ordona", cap: "71040", lat: 41.3167, lon: 15.6333 },
  { nome: "Orsara di Puglia", cap: "71027", lat: 41.2833, lon: 15.2667 },
  { nome: "Orta Nova", cap: "71045", lat: 41.3333, lon: 15.7000 },
  { nome: "Panni", cap: "71020", lat: 41.2167, lon: 15.2833 },
  { nome: "Pietramontecorvino", cap: "71038", lat: 41.5333, lon: 15.1333 },
  { nome: "Rignano Garganico", cap: "71039", lat: 41.6833, lon: 15.5833 },
  { nome: "Rocchetta Sant'Antonio", cap: "71020", lat: 41.1000, lon: 15.4667 },
  { nome: "Roseto Valfortore", cap: "71026", lat: 41.3667, lon: 15.1000 },
  { nome: "San Marco in Lamis", cap: "71014", lat: 41.7167, lon: 15.6333 },
  { nome: "San Marco la Catola", cap: "71030", lat: 41.5833, lon: 15.0000 },
  { nome: "San Paolo di Civitate", cap: "71010", lat: 41.7333, lon: 15.2667 },
  { nome: "Sant'Agata di Puglia", cap: "71028", lat: 41.1500, lon: 15.3833 },
  { nome: "Serracapriola", cap: "71010", lat: 41.8000, lon: 15.1667 },
  { nome: "Stornara", cap: "71047", lat: 41.2833, lon: 15.7667 },
  { nome: "Stornarella", cap: "71048", lat: 41.2500, lon: 15.7333 },
  { nome: "Volturara Appula", cap: "71030", lat: 41.5000, lon: 15.0500 },
  { nome: "Volturino", cap: "71030", lat: 41.4833, lon: 15.1167 },
  { nome: "San Ferdinando di Puglia", cap: "76017", lat: 41.3000, lon: 16.0667 },
  { nome: "Troia", cap: "71029", lat: 41.3667, lon: 15.3000 },
];

// Funzioni helper
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_FOGGIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_FOGGIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_FOGGIA.map(citta => citta.nome).sort();
};
