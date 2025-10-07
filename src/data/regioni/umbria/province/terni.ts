// Città principali della provincia di Terni
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_TERNI: Citta[] = [
  { nome: "Terni", cap: "05100", lat: 42.5667, lon: 12.6500 },
  { nome: "Acquasparta", cap: "05021", lat: 42.6833, lon: 12.5500 },
  { nome: "Allerona", cap: "05011", lat: 42.8167, lon: 11.9667 },
  { nome: "Alviano", cap: "05020", lat: 42.5833, lon: 12.3000 },
  { nome: "Amelia", cap: "05022", lat: 42.5500, lon: 12.4167 },
  { nome: "Arrone", cap: "05031", lat: 42.5833, lon: 12.7667 },
  { nome: "Attigliano", cap: "05012", lat: 42.5167, lon: 12.3000 },
  { nome: "Avigliano Umbro", cap: "05020", lat: 42.6500, lon: 12.4167 },
  { nome: "Baschi", cap: "05023", lat: 42.6667, lon: 12.2167 },
  { nome: "Calvi dell'Umbria", cap: "05032", lat: 42.4000, lon: 12.5667 },
  { nome: "Castel Giorgio", cap: "05013", lat: 42.7000, lon: 11.9833 },
  { nome: "Castel Viscardo", cap: "05014", lat: 42.7500, lon: 12.0000 },
  { nome: "Fabro", cap: "05015", lat: 42.8667, lon: 12.0167 },
  { nome: "Ferentillo", cap: "05034", lat: 42.6167, lon: 12.7833 },
  { nome: "Ficulle", cap: "05016", lat: 42.8333, lon: 12.0667 },
  { nome: "Giove", cap: "05024", lat: 42.5000, lon: 12.3333 },
  { nome: "Guardea", cap: "05025", lat: 42.6167, lon: 12.3000 },
  { nome: "Lugnano in Teverina", cap: "05020", lat: 42.5667, lon: 12.3333 },
  { nome: "Montecastrilli", cap: "05026", lat: 42.6500, lon: 12.4833 },
  { nome: "Montecchio", cap: "05020", lat: 42.6667, lon: 12.2833 },
  { nome: "Montefranco", cap: "05030", lat: 42.6000, lon: 12.7667 },
  { nome: "Montegabbione", cap: "05010", lat: 42.9167, lon: 12.0833 },
  { nome: "Monteleone d'Orvieto", cap: "05017", lat: 42.9167, lon: 12.0500 },
  { nome: "Narni", cap: "05035", lat: 42.5167, lon: 12.5167 },
  { nome: "Orvieto", cap: "05018", lat: 42.7167, lon: 12.1167 },
  { nome: "Otricoli", cap: "05020", lat: 42.4167, lon: 12.4667 },
  { nome: "Parrano", cap: "05010", lat: 42.8667, lon: 12.1167 },
  { nome: "Penna in Teverina", cap: "05028", lat: 42.5000, lon: 12.3500 },
  { nome: "Polino", cap: "05030", lat: 42.5833, lon: 12.8333 },
  { nome: "Porano", cap: "05010", lat: 42.6833, lon: 12.1000 },
  { nome: "San Gemini", cap: "05029", lat: 42.6167, lon: 12.5500 },
  { nome: "San Venanzo", cap: "05010", lat: 42.8667, lon: 12.2667 },
  { nome: "Stroncone", cap: "05039", lat: 42.5000, lon: 12.6667 },
  { nome: "Terni", cap: "05100", lat: 42.5667, lon: 12.6500 }
];

// Funzioni helper per la provincia di Terni
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_TERNI.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_TERNI.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_TERNI.map(citta => citta.nome);
};
