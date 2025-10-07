// Città della provincia di Ravenna
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_RAVENNA: Citta[] = [
  { nome: "Ravenna", cap: "48100", lat: 44.4167, lon: 12.2000 },
  { nome: "Alfonsine", cap: "48011", lat: 44.5000, lon: 12.0500 },
  { nome: "Bagnacavallo", cap: "48012", lat: 44.4167, lon: 11.9833 },
  { nome: "Bagnara di Romagna", cap: "48010", lat: 44.3833, lon: 11.8167 },
  { nome: "Brisighella", cap: "48013", lat: 44.2167, lon: 11.7667 },
  { nome: "Casola Valsenio", cap: "48010", lat: 44.2167, lon: 11.6167 },
  { nome: "Castel Bolognese", cap: "48014", lat: 44.3167, lon: 11.8000 },
  { nome: "Cervia", cap: "48015", lat: 44.2500, lon: 12.3500 },
  { nome: "Conselice", cap: "48017", lat: 44.5167, lon: 11.8333 },
  { nome: "Cotignola", cap: "48010", lat: 44.3833, lon: 11.9333 },
  { nome: "Faenza", cap: "48018", lat: 44.2833, lon: 11.8833 },
  { nome: "Fusignano", cap: "48010", lat: 44.4667, lon: 11.9667 },
  { nome: "Lugo", cap: "48022", lat: 44.4167, lon: 11.9167 },
  { nome: "Massa Lombarda", cap: "48024", lat: 44.4500, lon: 11.8167 },
  { nome: "Ravenna", cap: "48100", lat: 44.4167, lon: 12.2000 },
  { nome: "Riolo Terme", cap: "48025", lat: 44.2667, lon: 11.7167 },
  { nome: "Russi", cap: "48026", lat: 44.3667, lon: 12.0333 },
  { nome: "Sant'Agata sul Santerno", cap: "48020", lat: 44.4500, lon: 11.8667 },
  { nome: "Solarolo", cap: "48027", lat: 44.3500, lon: 11.8500 }
];

// Funzioni helper per la provincia di Ravenna
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_RAVENNA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_RAVENNA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_RAVENNA.map(citta => citta.nome);
};
