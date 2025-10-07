// Città principali della provincia di Enna
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_ENNA: Citta[] = [
  { nome: "Enna", cap: "94100", lat: 37.5667, lon: 14.2667 },
  { nome: "Agira", cap: "94011", lat: 37.6500, lon: 14.5167 },
  { nome: "Aidone", cap: "94010", lat: 37.4167, lon: 14.4500 },
  { nome: "Assoro", cap: "94010", lat: 37.6167, lon: 14.4167 },
  { nome: "Barrafranca", cap: "94012", lat: 37.3667, lon: 14.2000 },
  { nome: "Calascibetta", cap: "94010", lat: 37.5833, lon: 14.2667 },
  { nome: "Catenanuova", cap: "94010", lat: 37.5667, lon: 14.6833 },
  { nome: "Centuripe", cap: "94010", lat: 37.6167, lon: 14.7333 },
  { nome: "Cerami", cap: "94010", lat: 37.8167, lon: 14.5000 },
  { nome: "Enna", cap: "94100", lat: 37.5667, lon: 14.2667 },
  { nome: "Gagliano Castelferrato", cap: "94013", lat: 37.7167, lon: 14.5333 },
  { nome: "Leonforte", cap: "94013", lat: 37.6500, lon: 14.4000 },
  { nome: "Nicosia", cap: "94014", lat: 37.7500, lon: 14.4000 },
  { nome: "Nissoria", cap: "94010", lat: 37.6500, lon: 14.4500 },
  { nome: "Piazza Armerina", cap: "94015", lat: 37.3833, lon: 14.3667 },
  { nome: "Pietraperzia", cap: "94016", lat: 37.4167, lon: 14.1333 },
  { nome: "Regalbuto", cap: "94017", lat: 37.6500, lon: 14.6333 },
  { nome: "Sperlinga", cap: "94010", lat: 37.7667, lon: 14.3500 },
  { nome: "Troina", cap: "94018", lat: 37.7833, lon: 14.6000 },
  { nome: "Valguarnera Caropepe", cap: "94019", lat: 37.5000, lon: 14.3833 },
  { nome: "Villarosa", cap: "94010", lat: 37.5833, lon: 14.1667 }
];

// Funzioni helper per la provincia di Enna
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_ENNA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_ENNA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_ENNA.map(citta => citta.nome);
};
