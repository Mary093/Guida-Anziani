// Città della provincia di Crotone
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_CROTONE: Citta[] = [
  { nome: "Crotone", cap: "88900", lat: 39.0833, lon: 17.1167 },
  { nome: "Isola di Capo Rizzuto", cap: "88841", lat: 38.9667, lon: 17.1000 },
  { nome: "Cutro", cap: "88842", lat: 39.0333, lon: 16.9833 },
  { nome: "Cirò", cap: "88813", lat: 39.3833, lon: 17.0667 },
  { nome: "Cirò Marina", cap: "88811", lat: 39.3667, lon: 17.1167 },
  { nome: "Crucoli", cap: "88812", lat: 39.4167, lon: 17.0000 },
  { nome: "Melissa", cap: "88817", lat: 39.3000, lon: 17.0333 },
  { nome: "Pallagorio", cap: "88818", lat: 39.3000, lon: 16.9167 },
  { nome: "Petilia Policastro", cap: "88837", lat: 39.1167, lon: 16.7833 },
  { nome: "Rocca di Neto", cap: "88821", lat: 39.1833, lon: 17.0000 },
  { nome: "San Mauro Marchesato", cap: "88831", lat: 39.1000, lon: 16.9167 },
  { nome: "Santa Severina", cap: "88832", lat: 39.1500, lon: 16.9167 },
  { nome: "Savelli", cap: "88825", lat: 39.3167, lon: 16.7833 },
  { nome: "Scandale", cap: "88831", lat: 39.1167, lon: 16.9500 },
  { nome: "Strongoli", cap: "88816", lat: 39.2667, lon: 17.0500 },
  { nome: "Umbriatico", cap: "88823", lat: 39.3500, lon: 16.9167 },
  { nome: "Verzino", cap: "88819", lat: 39.3167, lon: 16.8500 }
];

// Funzioni helper per la provincia di Crotone
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_CROTONE.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_CROTONE.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_CROTONE.map(citta => citta.nome);
};
