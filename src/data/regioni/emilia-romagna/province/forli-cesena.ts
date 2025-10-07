// Città della provincia di Forlì-Cesena
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_FORLI_CESENA: Citta[] = [
  { nome: "Forlì", cap: "47100", lat: 44.2167, lon: 12.0500 },
  { nome: "Bagno di Romagna", cap: "47021", lat: 43.8333, lon: 11.9667 },
  { nome: "Bertinoro", cap: "47032", lat: 44.1500, lon: 12.1333 },
  { nome: "Borghi", cap: "47030", lat: 44.0333, lon: 12.3500 },
  { nome: "Castrocaro Terme e Terra del Sole", cap: "47011", lat: 44.1833, lon: 11.9500 },
  { nome: "Cesena", cap: "47023", lat: 44.1333, lon: 12.2333 },
  { nome: "Cesenatico", cap: "47042", lat: 44.2000, lon: 12.4000 },
  { nome: "Civitella di Romagna", cap: "47012", lat: 44.0000, lon: 11.9333 },
  { nome: "Dovadola", cap: "47013", lat: 44.1167, lon: 11.8667 },
  { nome: "Forlimpopoli", cap: "47034", lat: 44.1833, lon: 12.1333 },
  { nome: "Forlì", cap: "47100", lat: 44.2167, lon: 12.0500 },
  { nome: "Galeata", cap: "47010", lat: 44.0000, lon: 11.9167 },
  { nome: "Gambettola", cap: "47035", lat: 44.1167, lon: 12.3333 },
  { nome: "Gatteo", cap: "47043", lat: 44.1000, lon: 12.3833 },
  { nome: "Longiano", cap: "47020", lat: 44.0667, lon: 12.3333 },
  { nome: "Meldola", cap: "47014", lat: 44.1333, lon: 12.0667 },
  { nome: "Mercato Saraceno", cap: "47025", lat: 43.9500, lon: 12.2000 },
  { nome: "Modigliana", cap: "47015", lat: 44.1500, lon: 11.8000 },
  { nome: "Montiano", cap: "47020", lat: 44.0833, lon: 12.3000 },
  { nome: "Portico e San Benedetto", cap: "47010", lat: 44.0167, lon: 11.7833 },
  { nome: "Predappio", cap: "47016", lat: 44.1000, lon: 11.9833 },
  { nome: "Premilcuore", cap: "47010", lat: 43.9833, lon: 11.7833 },
  { nome: "Rocca San Casciano", cap: "47017", lat: 44.0667, lon: 11.8500 },
  { nome: "Roncofreddo", cap: "47020", lat: 44.0333, lon: 12.3000 },
  { nome: "San Mauro Pascoli", cap: "47030", lat: 44.1000, lon: 12.4167 },
  { nome: "Santa Sofia", cap: "47018", lat: 43.9500, lon: 11.9000 },
  { nome: "Sarsina", cap: "47027", lat: 43.9167, lon: 12.1500 },
  { nome: "Savignano sul Rubicone", cap: "47039", lat: 44.0833, lon: 12.4000 },
  { nome: "Sogliano al Rubicone", cap: "47030", lat: 44.0000, lon: 12.3000 },
  { nome: "Tredozio", cap: "47019", lat: 44.0833, lon: 11.7500 },
  { nome: "Verghereto", cap: "47028", lat: 43.8000, lon: 12.0000 }
];

// Funzioni helper per la provincia di Forlì-Cesena
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_FORLI_CESENA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_FORLI_CESENA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_FORLI_CESENA.map(citta => citta.nome);
};
