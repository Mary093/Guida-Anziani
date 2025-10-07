// Città della provincia di Teramo
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_TERAMO: Citta[] = [
  { nome: "Teramo", cap: "64100", lat: 42.6667, lon: 13.7000 },
  { nome: "Roseto degli Abruzzi", cap: "64026", lat: 42.6833, lon: 14.0167 },
  { nome: "Giulianova", cap: "64021", lat: 42.7500, lon: 13.9500 },
  { nome: "Martinsicuro", cap: "64014", lat: 42.8833, lon: 13.9167 },
  { nome: "Alba Adriatica", cap: "64011", lat: 42.8333, lon: 13.9167 },
  { nome: "Tortoreto", cap: "64018", lat: 42.8000, lon: 13.9167 },
  { nome: "Pineto", cap: "64025", lat: 42.6167, lon: 14.0667 },
  { nome: "Silvi", cap: "64028", lat: 42.5500, lon: 14.1167 },
  { nome: "Atri", cap: "64032", lat: 42.5833, lon: 13.9833 },
  { nome: "Campli", cap: "64012", lat: 42.7167, lon: 13.6833 },
  { nome: "Civitella del Tronto", cap: "64010", lat: 42.7667, lon: 13.6667 },
  { nome: "Montorio al Vomano", cap: "64046", lat: 42.5833, lon: 13.6333 },
  { nome: "Bellante", cap: "64020", lat: 42.7500, lon: 13.8000 },
  { nome: "Canzano", cap: "64020", lat: 42.6500, lon: 13.8000 },
  { nome: "Castel Castagna", cap: "64030", lat: 42.5500, lon: 13.7167 },
  { nome: "Castellalto", cap: "64020", lat: 42.6833, lon: 13.8167 },
  { nome: "Castelli", cap: "64041", lat: 42.4833, lon: 13.7167 },
  { nome: "Castiglione Messer Raimondo", cap: "64034", lat: 42.5333, lon: 13.8833 },
  { nome: "Castilenti", cap: "64035", lat: 42.5333, lon: 13.9167 },
  { nome: "Cellino Attanasio", cap: "64036", lat: 42.5833, lon: 13.8500 },
  { nome: "Cermignano", cap: "64037", lat: 42.5833, lon: 13.8000 },
  { nome: "Cortino", cap: "64040", lat: 42.6333, lon: 13.5167 },
  { nome: "Crognaleto", cap: "64043", lat: 42.5833, lon: 13.4833 },
  { nome: "Fano Adriano", cap: "64044", lat: 42.5500, lon: 13.5333 },
  { nome: "Isola del Gran Sasso d'Italia", cap: "64045", lat: 42.5000, lon: 13.6500 },
  { nome: "Montefino", cap: "64030", lat: 42.5500, lon: 13.7500 },
  { nome: "Montorio al Vomano", cap: "64046", lat: 42.5833, lon: 13.6333 },
  { nome: "Morro d'Oro", cap: "64020", lat: 42.6667, lon: 13.9167 },
  { nome: "Mosciano Sant'Angelo", cap: "64023", lat: 42.7500, lon: 13.8833 },
  { nome: "Nereto", cap: "64015", lat: 42.8167, lon: 13.8167 },
  { nome: "Notaresco", cap: "64024", lat: 42.6667, lon: 13.8833 },
  { nome: "Penna Sant'Andrea", cap: "64039", lat: 42.6000, lon: 13.7667 },
  { nome: "Pietracamela", cap: "64047", lat: 42.5167, lon: 13.5500 },
  { nome: "Pineto", cap: "64025", lat: 42.6167, lon: 14.0667 },
  { nome: "Rocca Santa Maria", cap: "64010", lat: 42.6167, lon: 13.5167 },
  { nome: "Sant'Egidio alla Vibrata", cap: "64016", lat: 42.8167, lon: 13.7167 },
  { nome: "Sant'Omero", cap: "64027", lat: 42.7833, lon: 13.8000 },
  { nome: "Silvi", cap: "64028", lat: 42.5500, lon: 14.1167 },
  { nome: "Torano Nuovo", cap: "64010", lat: 42.8167, lon: 13.7667 },
  { nome: "Torricella Sicura", cap: "64010", lat: 42.6500, lon: 13.6500 },
  { nome: "Tortoreto", cap: "64018", lat: 42.8000, lon: 13.9167 },
  { nome: "Tossicia", cap: "64049", lat: 42.5500, lon: 13.6500 },
  { nome: "Valle Castellana", cap: "64010", lat: 42.7333, lon: 13.5000 }
];

// Funzioni helper per la provincia di Teramo
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_TERAMO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_TERAMO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_TERAMO.map(citta => citta.nome);
};
