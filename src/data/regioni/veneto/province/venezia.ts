// Città principali della provincia di Venezia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_VENEZIA: Citta[] = [
  { nome: "Venezia", cap: "30100", lat: 45.4333, lon: 12.3333 },
  { nome: "Annone Veneto", cap: "30020", lat: 45.8000, lon: 12.6833 },
  { nome: "Campagna Lupia", cap: "30010", lat: 45.3500, lon: 12.1000 },
  { nome: "Campolongo Maggiore", cap: "30010", lat: 45.3333, lon: 12.0500 },
  { nome: "Camponogara", cap: "30010", lat: 45.3833, lon: 12.0833 },
  { nome: "Caorle", cap: "30021", lat: 45.6000, lon: 12.8833 },
  { nome: "Cavallino-Treporti", cap: "30013", lat: 45.4667, lon: 12.4500 },
  { nome: "Cavarzere", cap: "30014", lat: 45.1333, lon: 12.0833 },
  { nome: "Ceggia", cap: "30022", lat: 45.6833, lon: 12.6333 },
  { nome: "Chioggia", cap: "30015", lat: 45.2167, lon: 12.2833 },
  { nome: "Cinto Caomaggiore", cap: "30020", lat: 45.8167, lon: 12.7833 },
  { nome: "Cona", cap: "30010", lat: 45.2000, lon: 12.0167 },
  { nome: "Concordia Sagittaria", cap: "30023", lat: 45.7500, lon: 12.8333 },
  { nome: "Dolo", cap: "30031", lat: 45.4167, lon: 12.0667 },
  { nome: "Eraclea", cap: "30020", lat: 45.5833, lon: 12.6667 },
  { nome: "Fiesso d'Artico", cap: "30032", lat: 45.4167, lon: 12.0167 },
  { nome: "Fossalta di Piave", cap: "30020", lat: 45.6500, lon: 12.5167 },
  { nome: "Fossalta di Portogruaro", cap: "30025", lat: 45.7833, lon: 12.9167 },
  { nome: "Fossò", cap: "30030", lat: 45.3833, lon: 12.0500 },
  { nome: "Gruaro", cap: "30020", lat: 45.8333, lon: 12.8333 },
  { nome: "Jesolo", cap: "30016", lat: 45.5333, lon: 12.6333 },
  { nome: "Marcon", cap: "30020", lat: 45.5667, lon: 12.3000 },
  { nome: "Martellago", cap: "30030", lat: 45.5333, lon: 12.1500 },
  { nome: "Meolo", cap: "30020", lat: 45.6167, lon: 12.4500 },
  { nome: "Mira", cap: "30034", lat: 45.4333, lon: 12.1333 },
  { nome: "Mirano", cap: "30035", lat: 45.4833, lon: 12.1000 },
  { nome: "Musile di Piave", cap: "30024", lat: 45.6167, lon: 12.5500 },
  { nome: "Noale", cap: "30033", lat: 45.5500, lon: 12.0667 },
  { nome: "Noventa di Piave", cap: "30020", lat: 45.6667, lon: 12.5333 },
  { nome: "Pianiga", cap: "30030", lat: 45.4500, lon: 12.0167 },
  { nome: "Portogruaro", cap: "30026", lat: 45.7667, lon: 12.8333 },
  { nome: "Pramaggiore", cap: "30020", lat: 45.8167, lon: 12.7333 },
  { nome: "Quarto d'Altino", cap: "30020", lat: 45.5667, lon: 12.3667 },
  { nome: "Salzano", cap: "30030", lat: 45.5167, lon: 12.1167 },
  { nome: "San Donà di Piave", cap: "30027", lat: 45.6333, lon: 12.5667 },
  { nome: "San Michele al Tagliamento", cap: "30028", lat: 45.7667, lon: 12.9833 },
  { nome: "Santa Maria di Sala", cap: "30036", lat: 45.5000, lon: 12.0333 },
  { nome: "San Stino di Livenza", cap: "30029", lat: 45.7333, lon: 12.6833 },
  { nome: "Scorzè", cap: "30037", lat: 45.5667, lon: 12.1000 },
  { nome: "Spinea", cap: "30038", lat: 45.4833, lon: 12.1500 },
  { nome: "Stra", cap: "30039", lat: 45.4000, lon: 12.0000 },
  { nome: "Teglio Veneto", cap: "30020", lat: 45.8167, lon: 12.8667 },
  { nome: "Torre di Mosto", cap: "30020", lat: 45.7000, lon: 12.7167 },
  { nome: "Venezia", cap: "30100", lat: 45.4333, lon: 12.3333 },
  { nome: "Vigonovo", cap: "30030", lat: 45.3833, lon: 12.0000 },
  { nome: "Vigonza", cap: "35010", lat: 45.4500, lon: 11.9833 }
];

// Funzioni helper per la provincia di Venezia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_VENEZIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_VENEZIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_VENEZIA.map(citta => citta.nome);
};
