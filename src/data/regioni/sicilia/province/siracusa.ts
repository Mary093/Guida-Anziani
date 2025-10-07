// Città principali della provincia di Siracusa
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_SIRACUSA: Citta[] = [
  { nome: "Siracusa", cap: "96100", lat: 37.0667, lon: 15.2833 },
  { nome: "Augusta", cap: "96011", lat: 37.2333, lon: 15.2167 },
  { nome: "Avola", cap: "96012", lat: 36.9167, lon: 15.1333 },
  { nome: "Buccheri", cap: "96010", lat: 37.1167, lon: 14.8500 },
  { nome: "Buscemi", cap: "96010", lat: 37.0833, lon: 14.8833 },
  { nome: "Canicattini Bagni", cap: "96010", lat: 37.0333, lon: 15.0667 },
  { nome: "Carlentini", cap: "96013", lat: 37.2833, lon: 15.0167 },
  { nome: "Cassaro", cap: "96010", lat: 37.1000, lon: 14.9500 },
  { nome: "Ferla", cap: "96010", lat: 37.1167, lon: 14.9333 },
  { nome: "Floridia", cap: "96014", lat: 37.0833, lon: 15.1500 },
  { nome: "Francofonte", cap: "96015", lat: 37.2333, lon: 14.8833 },
  { nome: "Lentini", cap: "96016", lat: 37.2833, lon: 14.9833 },
  { nome: "Melilli", cap: "96010", lat: 37.1833, lon: 15.1167 },
  { nome: "Noto", cap: "96017", lat: 36.8833, lon: 15.0667 },
  { nome: "Pachino", cap: "96018", lat: 36.7167, lon: 15.0833 },
  { nome: "Palazzolo Acreide", cap: "96010", lat: 37.0667, lon: 14.9000 },
  { nome: "Portopalo di Capo Passero", cap: "96010", lat: 36.6833, lon: 15.1333 },
  { nome: "Priolo Gargallo", cap: "96010", lat: 37.1500, lon: 15.1833 },
  { nome: "Rosolini", cap: "96019", lat: 36.8167, lon: 14.9500 },
  { nome: "Siracusa", cap: "96100", lat: 37.0667, lon: 15.2833 },
  { nome: "Solarino", cap: "96010", lat: 37.1000, lon: 15.1167 },
  { nome: "Sortino", cap: "96010", lat: 37.1500, lon: 15.0333 }
];

// Funzioni helper per la provincia di Siracusa
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_SIRACUSA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_SIRACUSA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_SIRACUSA.map(citta => citta.nome);
};
