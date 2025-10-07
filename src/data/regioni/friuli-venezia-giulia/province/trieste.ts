// Città della provincia di Trieste
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_TRIESTE: Citta[] = [
  { nome: "Trieste", cap: "34100", lat: 45.6500, lon: 13.7667 },
  { nome: "Duino-Aurisina", cap: "34011", lat: 45.7667, lon: 13.6000 },
  { nome: "Monrupino", cap: "34016", lat: 45.7167, lon: 13.7833 },
  { nome: "Muggia", cap: "34015", lat: 45.6000, lon: 13.7667 },
  { nome: "San Dorligo della Valle", cap: "34018", lat: 45.6167, lon: 13.8500 },
  { nome: "Sgonico", cap: "34010", lat: 45.7333, lon: 13.7500 },
  { nome: "Trieste", cap: "34100", lat: 45.6500, lon: 13.7667 }
];

// Funzioni helper per la provincia di Trieste
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_TRIESTE.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_TRIESTE.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_TRIESTE.map(citta => citta.nome);
};
