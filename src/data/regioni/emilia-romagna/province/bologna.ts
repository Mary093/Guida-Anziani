// Città della provincia di Bologna
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_BOLOGNA: Citta[] = [
  { nome: "Bologna", cap: "40100", lat: 44.5000, lon: 11.3500 },
  { nome: "Anzola dell'Emilia", cap: "40011", lat: 44.5500, lon: 11.2000 },
  { nome: "Argelato", cap: "40050", lat: 44.6333, lon: 11.3500 },
  { nome: "Baricella", cap: "40052", lat: 44.6500, lon: 11.5333 },
  { nome: "Bentivoglio", cap: "40010", lat: 44.6333, lon: 11.4167 },
  { nome: "Bologna", cap: "40100", lat: 44.5000, lon: 11.3500 },
  { nome: "Borgo Tossignano", cap: "40021", lat: 44.2833, lon: 11.5833 },
  { nome: "Budrio", cap: "40054", lat: 44.5333, lon: 11.5333 },
  { nome: "Calderara di Reno", cap: "40012", lat: 44.5667, lon: 11.2667 },
  { nome: "Camugnano", cap: "40032", lat: 44.1667, lon: 11.0833 },
  { nome: "Casalecchio di Reno", cap: "40033", lat: 44.4833, lon: 11.2833 },
  { nome: "Casalfiumanese", cap: "40020", lat: 44.3000, lon: 11.6167 },
  { nome: "Castel d'Aiano", cap: "40034", lat: 44.2667, lon: 11.0000 },
  { nome: "Castel del Rio", cap: "40022", lat: 44.2167, lon: 11.5000 },
  { nome: "Castel di Casio", cap: "40030", lat: 44.1667, lon: 11.0333 },
  { nome: "Castel Guelfo di Bologna", cap: "40023", lat: 44.4333, lon: 11.6833 },
  { nome: "Castello d'Argile", cap: "40050", lat: 44.6833, lon: 11.3000 },
  { nome: "Castel Maggiore", cap: "40013", lat: 44.5667, lon: 11.3500 },
  { nome: "Castel San Pietro Terme", cap: "40024", lat: 44.4000, lon: 11.5833 },
  { nome: "Castenaso", cap: "40055", lat: 44.5167, lon: 11.4667 },
  { nome: "Castiglione dei Pepoli", cap: "40035", lat: 44.1500, lon: 11.1500 },
  { nome: "Crevalcore", cap: "40014", lat: 44.7167, lon: 11.1500 },
  { nome: "Dozza", cap: "40060", lat: 44.3667, lon: 11.6167 },
  { nome: "Fontanelice", cap: "40025", lat: 44.2500, lon: 11.5500 },
  { nome: "Gaggio Montano", cap: "40041", lat: 44.2000, lon: 10.9333 },
  { nome: "Galliera", cap: "40015", lat: 44.7500, lon: 11.4167 },
  { nome: "Granarolo dell'Emilia", cap: "40057", lat: 44.5500, lon: 11.4500 },
  { nome: "Grizzana Morandi", cap: "40030", lat: 44.2500, lon: 11.1500 },
  { nome: "Imola", cap: "40026", lat: 44.3500, lon: 11.7167 },
  { nome: "Lizzano in Belvedere", cap: "40042", lat: 44.1667, lon: 10.9000 },
  { nome: "Loiano", cap: "40050", lat: 44.2667, lon: 11.3167 },
  { nome: "Malalbergo", cap: "40051", lat: 44.7167, lon: 11.5333 },
  { nome: "Marzabotto", cap: "40043", lat: 44.3333, lon: 11.2000 },
  { nome: "Medicina", cap: "40059", lat: 44.4667, lon: 11.6333 },
  { nome: "Minerbio", cap: "40061", lat: 44.6167, lon: 11.4833 },
  { nome: "Molinella", cap: "40062", lat: 44.6167, lon: 11.6667 },
  { nome: "Monghidoro", cap: "40063", lat: 44.2167, lon: 11.3167 },
  { nome: "Monterenzio", cap: "40050", lat: 44.2667, lon: 11.4000 },
  { nome: "Monte San Pietro", cap: "40050", lat: 44.4333, lon: 11.2000 },
  { nome: "Monzuno", cap: "40036", lat: 44.2833, lon: 11.2667 },
  { nome: "Mordano", cap: "40027", lat: 44.4000, lon: 11.8167 },
  { nome: "Ozzano dell'Emilia", cap: "40064", lat: 44.4500, lon: 11.4667 },
  { nome: "Pianoro", cap: "40065", lat: 44.3833, lon: 11.3500 },
  { nome: "Pieve di Cento", cap: "40066", lat: 44.7167, lon: 11.3000 },
  { nome: "Sala Bolognese", cap: "40010", lat: 44.6167, lon: 11.2500 },
  { nome: "San Benedetto Val di Sambro", cap: "40048", lat: 44.2167, lon: 11.2333 },
  { nome: "San Giorgio di Piano", cap: "40016", lat: 44.6500, lon: 11.3833 },
  { nome: "San Giovanni in Persiceto", cap: "40017", lat: 44.6333, lon: 11.1833 },
  { nome: "San Lazzaro di Savena", cap: "40068", lat: 44.4667, lon: 11.4000 },
  { nome: "San Pietro in Casale", cap: "40018", lat: 44.7000, lon: 11.4000 },
  { nome: "Sant'Agata Bolognese", cap: "40019", lat: 44.6667, lon: 11.1333 },
  { nome: "Sasso Marconi", cap: "40037", lat: 44.4000, lon: 11.2500 },
  { nome: "Vergato", cap: "40038", lat: 44.2833, lon: 11.1167 },
  { nome: "Zola Predosa", cap: "40069", lat: 44.4833, lon: 11.2167 }
];

// Funzioni helper per la provincia di Bologna
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_BOLOGNA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_BOLOGNA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_BOLOGNA.map(citta => citta.nome);
};
