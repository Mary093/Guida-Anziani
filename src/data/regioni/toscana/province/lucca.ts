// Città principali della provincia di Lucca
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_LUCCA: Citta[] = [
  { nome: "Lucca", cap: "55100", lat: 43.8333, lon: 10.5000 },
  { nome: "Altopascio", cap: "55011", lat: 43.8167, lon: 10.6667 },
  { nome: "Bagni di Lucca", cap: "55022", lat: 44.0000, lon: 10.5833 },
  { nome: "Barga", cap: "55051", lat: 44.0667, lon: 10.4833 },
  { nome: "Borgo a Mozzano", cap: "55023", lat: 43.9833, lon: 10.5500 },
  { nome: "Camaiore", cap: "55041", lat: 43.9333, lon: 10.3000 },
  { nome: "Camporgiano", cap: "55031", lat: 44.1500, lon: 10.3333 },
  { nome: "Capannori", cap: "55012", lat: 43.8500, lon: 10.5667 },
  { nome: "Careggine", cap: "55030", lat: 44.1167, lon: 10.3333 },
  { nome: "Castelnuovo di Garfagnana", cap: "55032", lat: 44.1167, lon: 10.4167 },
  { nome: "Castiglione di Garfagnana", cap: "55033", lat: 44.1500, lon: 10.4167 },
  { nome: "Coreglia Antelminelli", cap: "55025", lat: 44.0667, lon: 10.5167 },
  { nome: "Fabbriche di Vergemoli", cap: "55020", lat: 44.0000, lon: 10.4167 },
  { nome: "Forte dei Marmi", cap: "55042", lat: 43.9500, lon: 10.1833 },
  { nome: "Fosciandora", cap: "55020", lat: 44.1167, lon: 10.4500 },
  { nome: "Gallicano", cap: "55027", lat: 44.0667, lon: 10.4333 },
  { nome: "Giuncugnano", cap: "55030", lat: 44.2000, lon: 10.2500 },
  { nome: "Lucca", cap: "55100", lat: 43.8333, lon: 10.5000 },
  { nome: "Massarosa", cap: "55054", lat: 43.8667, lon: 10.3333 },
  { nome: "Minucciano", cap: "55034", lat: 44.1667, lon: 10.2167 },
  { nome: "Molazzana", cap: "55020", lat: 44.0667, lon: 10.4167 },
  { nome: "Montecarlo", cap: "55015", lat: 43.8500, lon: 10.6667 },
  { nome: "Pescaglia", cap: "55064", lat: 43.9667, lon: 10.4167 },
  { nome: "Piazza al Serchio", cap: "55035", lat: 44.1833, lon: 10.3000 },
  { nome: "Pietrasanta", cap: "55045", lat: 43.9500, lon: 10.2333 },
  { nome: "Pieve Fosciana", cap: "55036", lat: 44.1333, lon: 10.4167 },
  { nome: "Porcari", cap: "55016", lat: 43.8333, lon: 10.6167 },
  { nome: "San Romano in Garfagnana", cap: "55038", lat: 44.1667, lon: 10.3500 },
  { nome: "Seravezza", cap: "55047", lat: 43.9833, lon: 10.2333 },
  { nome: "Sillano Giuncugnano", cap: "55030", lat: 44.2000, lon: 10.2500 },
  { nome: "Stazzema", cap: "55040", lat: 44.0000, lon: 10.3000 },
  { nome: "Vagli Sotto", cap: "55030", lat: 44.1167, lon: 10.2833 },
  { nome: "Vergemoli", cap: "55020", lat: 44.0500, lon: 10.3833 },
  { nome: "Viareggio", cap: "55049", lat: 43.8667, lon: 10.2333 },
  { nome: "Villa Basilica", cap: "55019", lat: 43.9167, lon: 10.6500 },
  { nome: "Villa Collemandina", cap: "55030", lat: 44.1500, lon: 10.4000 }
];

// Funzioni helper per la provincia di Lucca
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_LUCCA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_LUCCA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_LUCCA.map(citta => citta.nome);
};
