// Città principali della provincia di Ragusa
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_RAGUSA: Citta[] = [
  { nome: "Ragusa", cap: "97100", lat: 36.9167, lon: 14.7333 },
  { nome: "Acate", cap: "97011", lat: 37.0167, lon: 14.4833 },
  { nome: "Chiaramonte Gulfi", cap: "97012", lat: 37.0333, lon: 14.7000 },
  { nome: "Comiso", cap: "97013", lat: 36.9500, lon: 14.6000 },
  { nome: "Giarratana", cap: "97010", lat: 37.0500, lon: 14.8000 },
  { nome: "Ispica", cap: "97014", lat: 36.7833, lon: 14.9000 },
  { nome: "Modica", cap: "97015", lat: 36.8667, lon: 14.7667 },
  { nome: "Monterosso Almo", cap: "97010", lat: 37.0833, lon: 14.7500 },
  { nome: "Pozzallo", cap: "97016", lat: 36.7333, lon: 14.8500 },
  { nome: "Ragusa", cap: "97100", lat: 36.9167, lon: 14.7333 },
  { nome: "Santa Croce Camerina", cap: "97017", lat: 36.8167, lon: 14.5167 },
  { nome: "Scicli", cap: "97018", lat: 36.8000, lon: 14.7000 },
  { nome: "Vittoria", cap: "97019", lat: 36.9500, lon: 14.5167 }
];

// Funzioni helper per la provincia di Ragusa
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_RAGUSA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_RAGUSA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_RAGUSA.map(citta => citta.nome);
};
