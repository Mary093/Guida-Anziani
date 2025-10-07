// Città della provincia di Latina
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_LATINA: Citta[] = [
  { nome: "Latina", cap: "04100", lat: 41.4667, lon: 12.9000 },
  { nome: "Aprilia", cap: "04011", lat: 41.5833, lon: 12.6500 },
  { nome: "Bassiano", cap: "04010", lat: 41.5500, lon: 13.0333 },
  { nome: "Campodimele", cap: "04020", lat: 41.3833, lon: 13.5333 },
  { nome: "Castelforte", cap: "04021", lat: 41.3000, lon: 13.8333 },
  { nome: "Cisterna di Latina", cap: "04012", lat: 41.5833, lon: 12.8333 },
  { nome: "Cori", cap: "04010", lat: 41.6500, lon: 12.9167 },
  { nome: "Fondi", cap: "04022", lat: 41.3500, lon: 13.4167 },
  { nome: "Formia", cap: "04023", lat: 41.2500, lon: 13.6000 },
  { nome: "Gaeta", cap: "04024", lat: 41.2167, lon: 13.5667 },
  { nome: "Itri", cap: "04020", lat: 41.2833, lon: 13.5333 },
  { nome: "Lenola", cap: "04025", lat: 41.4000, lon: 13.4667 },
  { nome: "Maenza", cap: "04010", lat: 41.5167, lon: 13.1833 },
  { nome: "Minturno", cap: "04026", lat: 41.2667, lon: 13.7500 },
  { nome: "Monte San Biagio", cap: "04020", lat: 41.3500, lon: 13.3500 },
  { nome: "Norma", cap: "04010", lat: 41.5833, lon: 12.9667 },
  { nome: "Pontinia", cap: "04014", lat: 41.4167, lon: 13.0333 },
  { nome: "Ponza", cap: "04027", lat: 40.9000, lon: 12.9667 },
  { nome: "Priverno", cap: "04015", lat: 41.4667, lon: 13.1833 },
  { nome: "Prossedi", cap: "04010", lat: 41.5167, lon: 13.2500 },
  { nome: "Roccagorga", cap: "04010", lat: 41.5167, lon: 13.1500 },
  { nome: "Rocca Massima", cap: "04010", lat: 41.6667, lon: 12.9167 },
  { nome: "Roccasecca dei Volsci", cap: "04010", lat: 41.4667, lon: 13.2167 },
  { nome: "Sabaudia", cap: "04016", lat: 41.3000, lon: 13.0167 },
  { nome: "San Felice Circeo", cap: "04017", lat: 41.2333, lon: 13.1000 },
  { nome: "Santi Cosma e Damiano", cap: "04020", lat: 41.3000, lon: 13.8167 },
  { nome: "Sermoneta", cap: "04013", lat: 41.5500, lon: 12.9833 },
  { nome: "Sezze", cap: "04018", lat: 41.5000, lon: 13.0667 },
  { nome: "Sonnino", cap: "04010", lat: 41.4167, lon: 13.2500 },
  { nome: "Sperlonga", cap: "04029", lat: 41.2500, lon: 13.4333 },
  { nome: "Spigno Saturnia", cap: "04020", lat: 41.3000, lon: 13.7333 },
  { nome: "Terracina", cap: "04019", lat: 41.2833, lon: 13.2500 },
  { nome: "Ventotene", cap: "04020", lat: 40.8000, lon: 13.4333 },
  { nome: "Villa Santo Stefano", cap: "04020", lat: 41.5167, lon: 13.3167 }
];

// Funzioni helper per la provincia di Latina
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_LATINA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_LATINA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_LATINA.map(citta => citta.nome);
};
