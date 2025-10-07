// Città principali della provincia di Arezzo
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_AREZZO: Citta[] = [
  { nome: "Arezzo", cap: "52100", lat: 43.4667, lon: 11.8833 },
  { nome: "Anghiari", cap: "52031", lat: 43.5333, lon: 12.0500 },
  { nome: "Arezzo", cap: "52100", lat: 43.4667, lon: 11.8833 },
  { nome: "Badia Tedalda", cap: "52032", lat: 43.7000, lon: 12.1833 },
  { nome: "Bibbiena", cap: "52011", lat: 43.7000, lon: 11.8167 },
  { nome: "Bucine", cap: "52021", lat: 43.4667, lon: 11.6167 },
  { nome: "Capolona", cap: "52010", lat: 43.5667, lon: 11.8667 },
  { nome: "Caprese Michelangelo", cap: "52033", lat: 43.6333, lon: 12.0000 },
  { nome: "Castel Focognano", cap: "52016", lat: 43.6500, lon: 11.7833 },
  { nome: "Castelfranco Piandiscò", cap: "52026", lat: 43.6167, lon: 11.5500 },
  { nome: "Castel San Niccolò", cap: "52018", lat: 43.7333, lon: 11.7000 },
  { nome: "Castiglion Fibocchi", cap: "52029", lat: 43.5167, lon: 11.7667 },
  { nome: "Castiglion Fiorentino", cap: "52043", lat: 43.3500, lon: 11.9167 },
  { nome: "Cavriglia", cap: "52022", lat: 43.5167, lon: 11.4833 },
  { nome: "Chitignano", cap: "52010", lat: 43.6667, lon: 11.8833 },
  { nome: "Chiusi della Verna", cap: "52010", lat: 43.7000, lon: 11.9333 },
  { nome: "Civitella in Val di Chiana", cap: "52041", lat: 43.4167, lon: 11.7667 },
  { nome: "Cortona", cap: "52044", lat: 43.2667, lon: 11.9833 },
  { nome: "Foiano della Chiana", cap: "52045", lat: 43.2500, lon: 11.8167 },
  { nome: "Laterina Pergine Valdarno", cap: "52020", lat: 43.5000, lon: 11.7167 },
  { nome: "Loro Ciuffenna", cap: "52024", lat: 43.5833, lon: 11.6167 },
  { nome: "Lucignano", cap: "52046", lat: 43.2667, lon: 11.7500 },
  { nome: "Marciano della Chiana", cap: "52047", lat: 43.3000, lon: 11.7833 },
  { nome: "Monte San Savino", cap: "52048", lat: 43.3333, lon: 11.7167 },
  { nome: "Monterchi", cap: "52035", lat: 43.4833, lon: 12.1000 },
  { nome: "Montevarchi", cap: "52025", lat: 43.5167, lon: 11.5667 },
  { nome: "Ortignano Raggiolo", cap: "52010", lat: 43.6833, lon: 11.7500 },
  { nome: "Pergine Valdarno", cap: "52020", lat: 43.4667, lon: 11.6833 },
  { nome: "Pian di Scò", cap: "52026", lat: 43.6333, lon: 11.5500 },
  { nome: "Pieve Santo Stefano", cap: "52036", lat: 43.6667, lon: 12.0333 },
  { nome: "Poppi", cap: "52014", lat: 43.7167, lon: 11.7667 },
  { nome: "Pratovecchio Stia", cap: "52017", lat: 43.7833, lon: 11.7000 },
  { nome: "San Giovanni Valdarno", cap: "52027", lat: 43.5667, lon: 11.5333 },
  { nome: "Sansepolcro", cap: "52037", lat: 43.5667, lon: 12.1333 },
  { nome: "Sestino", cap: "52038", lat: 43.7000, lon: 12.3000 },
  { nome: "Stia", cap: "52017", lat: 43.8000, lon: 11.7000 },
  { nome: "Subbiano", cap: "52010", lat: 43.5667, lon: 11.8667 },
  { nome: "Talla", cap: "52010", lat: 43.6000, lon: 11.7833 },
  { nome: "Terranuova Bracciolini", cap: "52028", lat: 43.5500, lon: 11.5833 }
];

// Funzioni helper per la provincia di Arezzo
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_AREZZO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_AREZZO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_AREZZO.map(citta => citta.nome);
};
