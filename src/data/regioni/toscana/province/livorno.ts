// Città principali della provincia di Livorno
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_LIVORNO: Citta[] = [
  { nome: "Livorno", cap: "57100", lat: 43.5500, lon: 10.3167 },
  { nome: "Bibbona", cap: "57020", lat: 43.2667, lon: 10.5833 },
  { nome: "Campiglia Marittima", cap: "57021", lat: 43.0667, lon: 10.6167 },
  { nome: "Campo nell'Elba", cap: "57034", lat: 42.7500, lon: 10.2333 },
  { nome: "Capoliveri", cap: "57031", lat: 42.7500, lon: 10.3833 },
  { nome: "Capraia Isola", cap: "57032", lat: 43.0500, lon: 9.8333 },
  { nome: "Castagneto Carducci", cap: "57022", lat: 43.1667, lon: 10.6000 },
  { nome: "Cecina", cap: "57023", lat: 43.3167, lon: 10.5167 },
  { nome: "Collesalvetti", cap: "57014", lat: 43.5833, lon: 10.4667 },
  { nome: "Livorno", cap: "57100", lat: 43.5500, lon: 10.3167 },
  { nome: "Marciana", cap: "57030", lat: 42.8000, lon: 10.1667 },
  { nome: "Marciana Marina", cap: "57033", lat: 42.8000, lon: 10.2000 },
  { nome: "Piombino", cap: "57025", lat: 42.9167, lon: 10.5167 },
  { nome: "Porto Azzurro", cap: "57036", lat: 42.7667, lon: 10.4000 },
  { nome: "Portoferraio", cap: "57037", lat: 42.8167, lon: 10.3167 },
  { nome: "Rio", cap: "57038", lat: 42.8167, lon: 10.4000 },
  { nome: "Rosignano Marittimo", cap: "57016", lat: 43.4000, lon: 10.4667 },
  { nome: "San Vincenzo", cap: "57027", lat: 43.1000, lon: 10.5333 },
  { nome: "Sassetta", cap: "57020", lat: 43.1333, lon: 10.6500 },
  { nome: "Suvereto", cap: "57028", lat: 43.0833, lon: 10.6667 }
];

// Funzioni helper per la provincia di Livorno
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_LIVORNO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_LIVORNO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_LIVORNO.map(citta => citta.nome);
};
