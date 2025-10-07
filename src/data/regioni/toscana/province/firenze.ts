// Città principali della provincia di Firenze
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_FIRENZE: Citta[] = [
  { nome: "Firenze", cap: "50100", lat: 43.7667, lon: 11.2500 },
  { nome: "Bagno a Ripoli", cap: "50012", lat: 43.7500, lon: 11.3167 },
  { nome: "Barberino di Mugello", cap: "50031", lat: 44.0167, lon: 11.2333 },
  { nome: "Barberino Tavarnelle", cap: "50028", lat: 43.5500, lon: 11.1667 },
  { nome: "Borgo San Lorenzo", cap: "50032", lat: 43.9500, lon: 11.3833 },
  { nome: "Calenzano", cap: "50041", lat: 43.8500, lon: 11.1667 },
  { nome: "Campi Bisenzio", cap: "50013", lat: 43.8167, lon: 11.1333 },
  { nome: "Capraia e Limite", cap: "50050", lat: 43.7500, lon: 10.9833 },
  { nome: "Castelfiorentino", cap: "50051", lat: 43.6000, lon: 10.9667 },
  { nome: "Cerreto Guidi", cap: "50050", lat: 43.7500, lon: 10.8667 },
  { nome: "Certaldo", cap: "50052", lat: 43.5500, lon: 11.0333 },
  { nome: "Dicomano", cap: "50062", lat: 43.9000, lon: 11.5167 },
  { nome: "Empoli", cap: "50053", lat: 43.7167, lon: 10.9500 },
  { nome: "Fiesole", cap: "50014", lat: 43.8000, lon: 11.3000 },
  { nome: "Figline e Incisa Valdarno", cap: "50063", lat: 43.6167, lon: 11.4667 },
  { nome: "Firenze", cap: "50100", lat: 43.7667, lon: 11.2500 },
  { nome: "Firenzuola", cap: "50033", lat: 44.1167, lon: 11.3833 },
  { nome: "Fucecchio", cap: "50054", lat: 43.7333, lon: 10.8000 },
  { nome: "Gambassi Terme", cap: "50050", lat: 43.5333, lon: 10.9500 },
  { nome: "Greve in Chianti", cap: "50022", lat: 43.5833, lon: 11.3167 },
  { nome: "Impruneta", cap: "50023", lat: 43.6833, lon: 11.2500 },
  { nome: "Lastra a Signa", cap: "50055", lat: 43.7667, lon: 11.1000 },
  { nome: "Londa", cap: "50060", lat: 43.8667, lon: 11.5667 },
  { nome: "Marradi", cap: "50034", lat: 44.0833, lon: 11.6167 },
  { nome: "Montaione", cap: "50050", lat: 43.5500, lon: 10.9167 },
  { nome: "Montelupo Fiorentino", cap: "50056", lat: 43.7333, lon: 11.0167 },
  { nome: "Montespertoli", cap: "50025", lat: 43.6500, lon: 11.0833 },
  { nome: "Palazzuolo sul Senio", cap: "50035", lat: 44.1167, lon: 11.5500 },
  { nome: "Pelago", cap: "50060", lat: 43.7667, lon: 11.5000 },
  { nome: "Pontassieve", cap: "50065", lat: 43.7667, lon: 11.4167 },
  { nome: "Reggello", cap: "50066", lat: 43.6833, lon: 11.5167 },
  { nome: "Rignano sull'Arno", cap: "50067", lat: 43.7167, lon: 11.4500 },
  { nome: "Rufina", cap: "50068", lat: 43.8167, lon: 11.4833 },
  { nome: "San Casciano in Val di Pesa", cap: "50026", lat: 43.6500, lon: 11.1833 },
  { nome: "San Godenzo", cap: "50060", lat: 43.9167, lon: 11.6167 },
  { nome: "San Piero a Sieve", cap: "50037", lat: 43.9667, lon: 11.3167 },
  { nome: "Scandicci", cap: "50018", lat: 43.7500, lon: 11.1833 },
  { nome: "Scarperia e San Piero", cap: "50038", lat: 44.0000, lon: 11.3500 },
  { nome: "Sesto Fiorentino", cap: "50019", lat: 43.8333, lon: 11.2000 },
  { nome: "Signa", cap: "50058", lat: 43.7833, lon: 11.1000 },
  { nome: "Tavarnelle Val di Pesa", cap: "50028", lat: 43.5500, lon: 11.1667 },
  { nome: "Vaglia", cap: "50036", lat: 43.9000, lon: 11.2833 },
  { nome: "Vicchio", cap: "50039", lat: 43.9333, lon: 11.4667 },
  { nome: "Vinci", cap: "50059", lat: 43.7833, lon: 10.9167 }
];

// Funzioni helper per la provincia di Firenze
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_FIRENZE.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_FIRENZE.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_FIRENZE.map(citta => citta.nome);
};
