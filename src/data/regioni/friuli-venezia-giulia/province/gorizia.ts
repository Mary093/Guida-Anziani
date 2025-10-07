// Città della provincia di Gorizia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_GORIZIA: Citta[] = [
  { nome: "Gorizia", cap: "34170", lat: 45.9333, lon: 13.6167 },
  { nome: "Capriva del Friuli", cap: "34070", lat: 45.9333, lon: 13.5167 },
  { nome: "Cormons", cap: "34071", lat: 45.9500, lon: 13.4667 },
  { nome: "Doberdò del Lago", cap: "34070", lat: 45.8500, lon: 13.5500 },
  { nome: "Dolegna del Collio", cap: "34070", lat: 46.0333, lon: 13.4667 },
  { nome: "Farra d'Isonzo", cap: "34070", lat: 45.9000, lon: 13.5167 },
  { nome: "Fogliano Redipuglia", cap: "34070", lat: 45.8667, lon: 13.4833 },
  { nome: "Gorizia", cap: "34170", lat: 45.9333, lon: 13.6167 },
  { nome: "Gradisca d'Isonzo", cap: "34072", lat: 45.8833, lon: 13.5000 },
  { nome: "Grado", cap: "34073", lat: 45.6667, lon: 13.4000 },
  { nome: "Mariano del Friuli", cap: "34070", lat: 45.9167, lon: 13.4667 },
  { nome: "Medea", cap: "34070", lat: 45.9167, lon: 13.4167 },
  { nome: "Monfalcone", cap: "34074", lat: 45.8000, lon: 13.5333 },
  { nome: "Moraro", cap: "34070", lat: 45.9333, lon: 13.5000 },
  { nome: "Mossa", cap: "34070", lat: 45.9333, lon: 13.5500 },
  { nome: "Romans d'Isonzo", cap: "34076", lat: 45.8833, lon: 13.4333 },
  { nome: "Ronchi dei Legionari", cap: "34077", lat: 45.8167, lon: 13.5000 },
  { nome: "Sagrado", cap: "34078", lat: 45.8667, lon: 13.4667 },
  { nome: "San Canzian d'Isonzo", cap: "34075", lat: 45.8000, lon: 13.4667 },
  { nome: "San Floriano del Collio", cap: "34070", lat: 45.9833, lon: 13.5833 },
  { nome: "San Lorenzo Isontino", cap: "34070", lat: 45.9333, lon: 13.5333 },
  { nome: "San Pier d'Isonzo", cap: "34070", lat: 45.8500, lon: 13.4500 },
  { nome: "Savogna d'Isonzo", cap: "34070", lat: 45.9000, lon: 13.5667 },
  { nome: "Staranzano", cap: "34079", lat: 45.8000, lon: 13.5000 },
  { nome: "Turriaco", cap: "34070", lat: 45.8167, lon: 13.4333 },
  { nome: "Villesse", cap: "34070", lat: 45.8667, lon: 13.4333 }
];

// Funzioni helper per la provincia di Gorizia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_GORIZIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_GORIZIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_GORIZIA.map(citta => citta.nome);
};
