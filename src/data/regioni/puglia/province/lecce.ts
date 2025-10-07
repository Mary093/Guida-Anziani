/**
 * FILE: lecce.ts
 * SCOPO: Dati geografici della provincia di Lecce
 * 
 * La provincia di Lecce è il cuore del Salento e rappresenta
 * la punta meridionale della Puglia, bagnata da due mari.
 * 
 * CARATTERISTICHE GEOGRAFICHE:
 * - Superficie: 2.759 km²
 * - Popolazione: ~800.000 abitanti
 * - Confina con: Brindisi, Taranto
 * - Affacciata sul: Mar Adriatico e Mar Ionio
 * 
 * IMPORTANZA CULTURALE E TURISTICA:
 * - Lecce: "Firenze del Sud" per il barocco leccese
 * - Salento: Terra dei due mari
 * - Turismo balneare (Gallipoli, Otranto, Santa Maria di Leuca)
 * - Tradizioni popolari (pizzica, tarantismo)
 * - Enogastronomia (olio, vino, prodotti tipici)
 * - Architettura barocca e centri storici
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

export const CITTA_LECCE: Citta[] = [
  { nome: "Lecce", cap: "73100", lat: 40.3573, lon: 18.1720 },
  { nome: "Nardò", cap: "73048", lat: 40.1833, lon: 17.9833 },
  { nome: "Galatina", cap: "73013", lat: 40.1667, lon: 18.1667 },
  { nome: "Casarano", cap: "73042", lat: 40.0167, lon: 18.1667 },
  { nome: "Copertino", cap: "73043", lat: 40.2667, lon: 18.0500 },
  { nome: "Gallipoli", cap: "73014", lat: 40.0500, lon: 17.9833 },
  { nome: "Maglie", cap: "73024", lat: 40.1167, lon: 18.3000 },
  { nome: "Tricase", cap: "73039", lat: 39.9333, lon: 18.3667 },
  { nome: "Galatone", cap: "73044", lat: 40.1500, lon: 18.0667 },
  { nome: "Squinzano", cap: "73018", lat: 40.4333, lon: 18.0500 },
  { nome: "Veglie", cap: "73021", lat: 40.3333, lon: 17.9667 },
  { nome: "San Cesario di Lecce", cap: "73016", lat: 40.3000, lon: 18.1667 },
  { nome: "Surbo", cap: "73010", lat: 40.4000, lon: 18.1333 },
  { nome: "Soleto", cap: "73010", lat: 40.1833, lon: 18.2000 },
  { nome: "Melendugno", cap: "73026", lat: 40.2667, lon: 18.3333 },
  { nome: "Otranto", cap: "73028", lat: 40.1500, lon: 18.4833 },
  { nome: "Lequile", cap: "73010", lat: 40.3000, lon: 18.1333 },
  { nome: "San Pietro in Lama", cap: "73010", lat: 40.3000, lon: 18.1167 },
  { nome: "Alliste", cap: "73040", lat: 39.9500, lon: 18.1000 },
  { nome: "Alessano", cap: "73031", lat: 39.8833, lon: 18.3333 },
  { nome: "Andrano", cap: "73032", lat: 39.9833, lon: 18.3833 },
  { nome: "Aradeo", cap: "73040", lat: 40.1333, lon: 18.1333 },
  { nome: "Bagnolo del Salento", cap: "73020", lat: 40.1500, lon: 18.3500 },
  { nome: "Botrugno", cap: "73020", lat: 40.0667, lon: 18.3167 },
  { nome: "Calimera", cap: "73021", lat: 40.2500, lon: 18.2833 },
  { nome: "Campi Salentina", cap: "73012", lat: 40.4000, lon: 18.0167 },
  { nome: "Cannole", cap: "73020", lat: 40.1667, lon: 18.3500 },
  { nome: "Caprarica di Lecce", cap: "73010", lat: 40.2667, lon: 18.2500 },
  { nome: "Carmiano", cap: "73041", lat: 40.3500, lon: 18.0500 },
  { nome: "Casarano", cap: "73042", lat: 40.0167, lon: 18.1667 },
  { nome: "Castri di Lecce", cap: "73020", lat: 40.2667, lon: 18.2667 },
  { nome: "Castrignano de' Greci", cap: "73020", lat: 40.1833, lon: 18.3000 },
  { nome: "Castrignano del Capo", cap: "73040", lat: 39.8333, lon: 18.3333 },
  { nome: "Acquarica del Capo", cap: "73040", lat: 39.9167, lon: 18.2500 },
  { nome: "Alezio", cap: "73011", lat: 40.0667, lon: 18.0667 },
  { nome: "Arnesano", cap: "73010", lat: 40.3333, lon: 18.0833 },
  { nome: "Carpignano Salentino", cap: "73020", lat: 40.2000, lon: 18.3333 },
  { nome: "Cavallino", cap: "73020", lat: 40.3167, lon: 18.2000 },
  { nome: "Collepasso", cap: "73040", lat: 40.0667, lon: 18.1667 },
  { nome: "Corigliano d'Otranto", cap: "73022", lat: 40.1667, lon: 18.2500 },
  { nome: "Corsano", cap: "73033", lat: 39.8833, lon: 18.3667 },
  { nome: "Cursi", cap: "73020", lat: 40.1500, lon: 18.3167 },
  { nome: "Cutrofiano", cap: "73020", lat: 40.1333, lon: 18.2000 },
  { nome: "Diso", cap: "73030", lat: 40.0167, lon: 18.3833 },
  { nome: "Gagliano del Capo", cap: "73034", lat: 39.8500, lon: 18.3667 },
  { nome: "Giuggianello", cap: "73030", lat: 40.0833, lon: 18.3667 },
  { nome: "Giurdignano", cap: "73020", lat: 40.1167, lon: 18.4333 },
  { nome: "Guagnano", cap: "73010", lat: 40.4000, lon: 17.9500 },
  { nome: "Leverano", cap: "73045", lat: 40.2833, lon: 17.9833 },
  { nome: "Lizzanello", cap: "73023", lat: 40.3000, lon: 18.2333 },
  { nome: "Martano", cap: "73025", lat: 40.2167, lon: 18.3167 },
  { nome: "Martignano", cap: "73020", lat: 40.2333, lon: 18.2500 },
  { nome: "Matino", cap: "73046", lat: 40.0333, lon: 18.1333 },
  { nome: "Melissano", cap: "73040", lat: 39.9667, lon: 18.1167 },
  { nome: "Melpignano", cap: "73020", lat: 40.1500, lon: 18.2833 },
  { nome: "Miggiano", cap: "73035", lat: 39.9667, lon: 18.3167 },
  { nome: "Minervino di Lecce", cap: "73027", lat: 40.0833, lon: 18.4333 },
  { nome: "Monteroni di Lecce", cap: "73047", lat: 40.3167, lon: 18.1000 },
  { nome: "Montesano Salentino", cap: "73030", lat: 39.9667, lon: 18.3167 },
  { nome: "Morciano di Leuca", cap: "73030", lat: 39.8333, lon: 18.3167 },
  { nome: "Muro Leccese", cap: "73036", lat: 40.1000, lon: 18.3333 },
  { nome: "Neviano", cap: "73040", lat: 40.0667, lon: 18.1167 },
  { nome: "Nociglia", cap: "73020", lat: 40.0333, lon: 18.3333 },
  { nome: "Novoli", cap: "73051", lat: 40.3667, lon: 18.0667 },
  { nome: "Ortelle", cap: "73030", lat: 40.0333, lon: 18.3833 },
  { nome: "Palmariggi", cap: "73020", lat: 40.1333, lon: 18.3833 },
  { nome: "Parabita", cap: "73052", lat: 40.0500, lon: 18.1333 },
  { nome: "Patù", cap: "73053", lat: 39.8333, lon: 18.3333 },
  { nome: "Poggiardo", cap: "73037", lat: 40.0500, lon: 18.3833 },
  { nome: "Presicce", cap: "73054", lat: 39.9000, lon: 18.2667 },
  { nome: "Racale", cap: "73055", lat: 39.9500, lon: 18.0833 },
  { nome: "Ruffano", cap: "73049", lat: 39.9833, lon: 18.2500 },
  { nome: "Salice Salentino", cap: "73015", lat: 40.3833, lon: 17.9667 },
  { nome: "Salve", cap: "73050", lat: 39.8500, lon: 18.2833 },
  { nome: "Sanarica", cap: "73020", lat: 40.0833, lon: 18.3500 },
  { nome: "San Donato di Lecce", cap: "73010", lat: 40.2667, lon: 18.1833 },
  { nome: "Sannicola", cap: "73017", lat: 40.0833, lon: 18.0667 },
  { nome: "Santa Cesarea Terme", cap: "73020", lat: 40.0333, lon: 18.4667 },
  { nome: "Scorrano", cap: "73020", lat: 40.0833, lon: 18.3000 },
  { nome: "Seclì", cap: "73050", lat: 40.1333, lon: 18.1000 },
  { nome: "Sogliano Cavour", cap: "73010", lat: 40.1500, lon: 18.2000 },
  { nome: "Specchia", cap: "73040", lat: 39.9333, lon: 18.3000 },
  { nome: "Spongano", cap: "73038", lat: 40.0167, lon: 18.3667 },
  { nome: "Sternatia", cap: "73010", lat: 40.2167, lon: 18.2167 },
  { nome: "Supersano", cap: "73040", lat: 40.0167, lon: 18.2500 },
  { nome: "Surano", cap: "73030", lat: 40.0333, lon: 18.3500 },
  { nome: "Taurisano", cap: "73056", lat: 39.9500, lon: 18.2167 },
  { nome: "Taviano", cap: "73057", lat: 39.9833, lon: 18.0833 },
  { nome: "Tiggiano", cap: "73030", lat: 39.9000, lon: 18.3667 },
  { nome: "Trepuzzi", cap: "73019", lat: 40.4000, lon: 18.0667 },
  { nome: "Tuglie", cap: "73058", lat: 40.0667, lon: 18.1000 },
  { nome: "Ugento", cap: "73059", lat: 39.9333, lon: 18.1667 },
  { nome: "Uggiano la Chiesa", cap: "73020", lat: 40.1000, lon: 18.4500 },
  { nome: "Vernole", cap: "73029", lat: 40.2833, lon: 18.3000 },
  { nome: "Zollino", cap: "73010", lat: 40.2000, lon: 18.2500 },
  { nome: "Presicce-Acquarica", cap: "73054", lat: 39.9000, lon: 18.2667 },
  { nome: "Porto Cesareo", cap: "73010", lat: 40.2667, lon: 17.9000 },
];

// Funzioni helper
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_LECCE.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_LECCE.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_LECCE.map(citta => citta.nome).sort();
};
