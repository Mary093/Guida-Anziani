// Città principali della provincia di Trapani
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_TRAPANI: Citta[] = [
  { nome: "Trapani", cap: "91100", lat: 38.0167, lon: 12.5167 },
  { nome: "Alcamo", cap: "91011", lat: 37.9667, lon: 12.9667 },
  { nome: "Buseto Palizzolo", cap: "91012", lat: 37.8167, lon: 12.7167 },
  { nome: "Calatafimi-Segesta", cap: "91013", lat: 37.9000, lon: 12.8667 },
  { nome: "Campobello di Mazara", cap: "91021", lat: 37.6333, lon: 12.7500 },
  { nome: "Castellammare del Golfo", cap: "91014", lat: 38.0167, lon: 12.8833 },
  { nome: "Castelvetrano", cap: "91022", lat: 37.6667, lon: 12.7833 },
  { nome: "Custonaci", cap: "91015", lat: 38.0833, lon: 12.6667 },
  { nome: "Erice", cap: "91016", lat: 38.0333, lon: 12.5833 },
  { nome: "Favignana", cap: "91023", lat: 37.9167, lon: 12.3167 },
  { nome: "Gibellina", cap: "91024", lat: 37.8167, lon: 12.8667 },
  { nome: "Marsala", cap: "91025", lat: 37.8000, lon: 12.4333 },
  { nome: "Mazara del Vallo", cap: "91026", lat: 37.6500, lon: 12.5833 },
  { nome: "Paceco", cap: "91027", lat: 37.9833, lon: 12.5500 },
  { nome: "Pantelleria", cap: "91017", lat: 36.8333, lon: 11.9500 },
  { nome: "Partanna", cap: "91028", lat: 37.7167, lon: 12.8833 },
  { nome: "Petrosino", cap: "91020", lat: 37.7167, lon: 12.5000 },
  { nome: "Poggioreale", cap: "91029", lat: 37.7667, lon: 13.0333 },
  { nome: "Salaparuta", cap: "91020", lat: 37.7500, lon: 13.0000 },
  { nome: "Salemi", cap: "91018", lat: 37.8167, lon: 12.8000 },
  { nome: "San Vito Lo Capo", cap: "91010", lat: 38.1667, lon: 12.7500 },
  { nome: "Santa Ninfa", cap: "91029", lat: 37.7667, lon: 12.8667 },
  { nome: "Trapani", cap: "91100", lat: 38.0167, lon: 12.5167 },
  { nome: "Valderice", cap: "91019", lat: 38.0500, lon: 12.6167 },
  { nome: "Vita", cap: "91010", lat: 37.8667, lon: 12.8167 }
];

// Funzioni helper per la provincia di Trapani
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_TRAPANI.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_TRAPANI.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_TRAPANI.map(citta => citta.nome);
};
