// Città principali della provincia di Siena
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_SIENA: Citta[] = [
  { nome: "Siena", cap: "53100", lat: 43.3167, lon: 11.3333 },
  { nome: "Abbadia San Salvatore", cap: "53021", lat: 42.8833, lon: 11.6667 },
  { nome: "Asciano", cap: "53041", lat: 43.2333, lon: 11.5667 },
  { nome: "Buonconvento", cap: "53022", lat: 43.1333, lon: 11.4833 },
  { nome: "Casole d'Elsa", cap: "53031", lat: 43.3500, lon: 11.0333 },
  { nome: "Castellina in Chianti", cap: "53011", lat: 43.4667, lon: 11.2833 },
  { nome: "Castelnuovo Berardenga", cap: "53019", lat: 43.3333, lon: 11.5000 },
  { nome: "Castiglione d'Orcia", cap: "53023", lat: 43.0000, lon: 11.6167 },
  { nome: "Cetona", cap: "53040", lat: 42.9667, lon: 11.9000 },
  { nome: "Chianciano Terme", cap: "53042", lat: 43.0500, lon: 11.8167 },
  { nome: "Chiusdino", cap: "53012", lat: 43.1500, lon: 11.0833 },
  { nome: "Chiusi", cap: "53043", lat: 43.0167, lon: 11.9500 },
  { nome: "Colle di Val d'Elsa", cap: "53034", lat: 43.4167, lon: 11.1167 },
  { nome: "Gaiole in Chianti", cap: "53013", lat: 43.4667, lon: 11.4333 },
  { nome: "Montalcino", cap: "53024", lat: 43.0500, lon: 11.4833 },
  { nome: "Montepulciano", cap: "53045", lat: 43.1000, lon: 11.7833 },
  { nome: "Monteriggioni", cap: "53035", lat: 43.3833, lon: 11.2167 },
  { nome: "Monteroni d'Arbia", cap: "53014", lat: 43.2167, lon: 11.4167 },
  { nome: "Monticiano", cap: "53015", lat: 43.1333, lon: 11.1833 },
  { nome: "Murlo", cap: "53016", lat: 43.1667, lon: 11.3833 },
  { nome: "Piancastagnaio", cap: "53025", lat: 42.8500, lon: 11.6833 },
  { nome: "Pienza", cap: "53026", lat: 43.0667, lon: 11.6667 },
  { nome: "Poggibonsi", cap: "53036", lat: 43.4667, lon: 11.1500 },
  { nome: "Radda in Chianti", cap: "53017", lat: 43.4833, lon: 11.3667 },
  { nome: "Radicofani", cap: "53040", lat: 42.9000, lon: 11.7667 },
  { nome: "Radicondoli", cap: "53030", lat: 43.2667, lon: 11.0500 },
  { nome: "Rapolano Terme", cap: "53040", lat: 43.2833, lon: 11.6000 },
  { nome: "San Casciano dei Bagni", cap: "53040", lat: 42.8667, lon: 11.8667 },
  { nome: "San Gimignano", cap: "53037", lat: 43.4667, lon: 11.0333 },
  { nome: "San Quirico d'Orcia", cap: "53027", lat: 43.0667, lon: 11.6000 },
  { nome: "Sarteano", cap: "53047", lat: 42.9833, lon: 11.8667 },
  { nome: "Siena", cap: "53100", lat: 43.3167, lon: 11.3333 },
  { nome: "Sinalunga", cap: "53048", lat: 43.2167, lon: 11.7333 },
  { nome: "Sovicille", cap: "53018", lat: 43.2667, lon: 11.2167 },
  { nome: "Torrita di Siena", cap: "53049", lat: 43.1667, lon: 11.7667 },
  { nome: "Trequanda", cap: "53020", lat: 43.1833, lon: 11.6667 }
];

// Funzioni helper per la provincia di Siena
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_SIENA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_SIENA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_SIENA.map(citta => citta.nome);
};
