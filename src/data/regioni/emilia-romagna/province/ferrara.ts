// Città della provincia di Ferrara
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_FERRARA: Citta[] = [
  { nome: "Ferrara", cap: "44100", lat: 44.8333, lon: 11.6167 },
  { nome: "Argenta", cap: "44011", lat: 44.6167, lon: 11.8333 },
  { nome: "Berra", cap: "44033", lat: 44.9833, lon: 11.9667 },
  { nome: "Bondeno", cap: "44012", lat: 44.8833, lon: 11.4167 },
  { nome: "Cento", cap: "44042", lat: 44.7333, lon: 11.2833 },
  { nome: "Codigoro", cap: "44021", lat: 44.8333, lon: 12.1167 },
  { nome: "Comacchio", cap: "44022", lat: 44.7000, lon: 12.1833 },
  { nome: "Copparo", cap: "44034", lat: 44.9000, lon: 11.8333 },
  { nome: "Ferrara", cap: "44100", lat: 44.8333, lon: 11.6167 },
  { nome: "Formignana", cap: "44039", lat: 44.8500, lon: 11.8667 },
  { nome: "Goro", cap: "44020", lat: 44.8500, lon: 12.3000 },
  { nome: "Jolanda di Savoia", cap: "44037", lat: 44.8833, lon: 11.9833 },
  { nome: "Lagosanto", cap: "44023", lat: 44.7667, lon: 12.1333 },
  { nome: "Masi Torello", cap: "44020", lat: 44.8000, lon: 11.8000 },
  { nome: "Mesola", cap: "44026", lat: 44.9167, lon: 12.2333 },
  { nome: "Migliarino", cap: "44027", lat: 44.7667, lon: 11.9333 },
  { nome: "Migliaro", cap: "44027", lat: 44.7667, lon: 11.9333 },
  { nome: "Mirabello", cap: "44015", lat: 44.8167, lon: 11.4500 },
  { nome: "Ostellato", cap: "44020", lat: 44.7500, lon: 11.9167 },
  { nome: "Poggio Renatico", cap: "44028", lat: 44.7667, lon: 11.4833 },
  { nome: "Portomaggiore", cap: "44015", lat: 44.7000, lon: 11.8000 },
  { nome: "Ro", cap: "44030", lat: 44.9500, lon: 11.7500 },
  { nome: "Sant'Agostino", cap: "44047", lat: 44.7833, lon: 11.3833 },
  { nome: "Tresigallo", cap: "44039", lat: 44.8167, lon: 11.9000 },
  { nome: "Vigarano Mainarda", cap: "44049", lat: 44.8500, lon: 11.5000 },
  { nome: "Voghiera", cap: "44019", lat: 44.7500, lon: 11.7500 }
];

// Funzioni helper per la provincia di Ferrara
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_FERRARA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_FERRARA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_FERRARA.map(citta => citta.nome);
};
