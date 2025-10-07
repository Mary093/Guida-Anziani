// Città principali della provincia di Rovigo
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_ROVIGO: Citta[] = [
  { nome: "Rovigo", cap: "45100", lat: 45.0667, lon: 11.7833 },
  { nome: "Adria", cap: "45011", lat: 45.0500, lon: 12.0500 },
  { nome: "Ariano nel Polesine", cap: "45012", lat: 44.9500, lon: 12.1167 },
  { nome: "Arquà Polesine", cap: "45031", lat: 45.0167, lon: 11.7333 },
  { nome: "Badia Polesine", cap: "45021", lat: 45.1000, lon: 11.4833 },
  { nome: "Bagnolo di Po", cap: "45022", lat: 45.0167, lon: 11.5000 },
  { nome: "Bergantino", cap: "45032", lat: 45.0667, lon: 11.2500 },
  { nome: "Bosaro", cap: "45033", lat: 45.0000, lon: 11.7667 },
  { nome: "Calto", cap: "45030", lat: 45.0000, lon: 11.3500 },
  { nome: "Canaro", cap: "45034", lat: 44.9333, lon: 11.6667 },
  { nome: "Canda", cap: "45020", lat: 45.0333, lon: 11.5167 },
  { nome: "Castelguglielmo", cap: "45020", lat: 45.0167, lon: 11.5333 },
  { nome: "Castelmassa", cap: "45035", lat: 45.0167, lon: 11.3167 },
  { nome: "Castelnovo Bariano", cap: "45030", lat: 45.0167, lon: 11.2833 },
  { nome: "Ceneselli", cap: "45030", lat: 45.0167, lon: 11.3667 },
  { nome: "Ceregnano", cap: "45010", lat: 45.0500, lon: 11.8667 },
  { nome: "Corbola", cap: "45015", lat: 45.0000, lon: 12.0833 },
  { nome: "Costa di Rovigo", cap: "45023", lat: 45.0500, lon: 11.7000 },
  { nome: "Crespino", cap: "45030", lat: 44.9833, lon: 11.8833 },
  { nome: "Ficarolo", cap: "45036", lat: 44.9500, lon: 11.4333 },
  { nome: "Fiesso Umbertiano", cap: "45024", lat: 44.9667, lon: 11.6000 },
  { nome: "Frassinelle Polesine", cap: "45030", lat: 44.9833, lon: 11.7000 },
  { nome: "Fratta Polesine", cap: "45025", lat: 45.0333, lon: 11.6333 },
  { nome: "Gaiba", cap: "45030", lat: 44.9500, lon: 11.4833 },
  { nome: "Gavello", cap: "45010", lat: 45.0167, lon: 11.9167 },
  { nome: "Giacciano con Baruchella", cap: "45020", lat: 45.0667, lon: 11.4500 },
  { nome: "Guarda Veneta", cap: "45030", lat: 44.9833, lon: 11.8000 },
  { nome: "Lendinara", cap: "45026", lat: 45.0833, lon: 11.6000 },
  { nome: "Loreo", cap: "45017", lat: 45.0667, lon: 12.1833 },
  { nome: "Lusia", cap: "45020", lat: 45.1000, lon: 11.6667 },
  { nome: "Melara", cap: "45037", lat: 45.0667, lon: 11.2000 },
  { nome: "Occhiobello", cap: "45030", lat: 44.9167, lon: 11.5833 },
  { nome: "Papozze", cap: "45010", lat: 45.0000, lon: 12.0333 },
  { nome: "Pettorazza Grimani", cap: "45010", lat: 45.1333, lon: 12.0000 },
  { nome: "Pincara", cap: "45020", lat: 45.0000, lon: 11.6167 },
  { nome: "Polesella", cap: "45038", lat: 44.9667, lon: 11.7500 },
  { nome: "Pontecchio Polesine", cap: "45030", lat: 45.0167, lon: 11.8167 },
  { nome: "Porto Tolle", cap: "45018", lat: 44.9500, lon: 12.3167 },
  { nome: "Porto Viro", cap: "45014", lat: 45.0167, lon: 12.2167 },
  { nome: "Rosolina", cap: "45010", lat: 45.0667, lon: 12.2500 },
  { nome: "Rovigo", cap: "45100", lat: 45.0667, lon: 11.7833 },
  { nome: "Salara", cap: "45030", lat: 44.9833, lon: 11.4167 },
  { nome: "San Bellino", cap: "45020", lat: 45.0333, lon: 11.5833 },
  { nome: "San Martino di Venezze", cap: "45030", lat: 45.1333, lon: 11.8667 },
  { nome: "Stienta", cap: "45039", lat: 44.9333, lon: 11.5333 },
  { nome: "Taglio di Po", cap: "45019", lat: 45.0000, lon: 12.2000 },
  { nome: "Trecenta", cap: "45027", lat: 45.0333, lon: 11.4500 },
  { nome: "Villadose", cap: "45010", lat: 45.0667, lon: 11.9000 },
  { nome: "Villamarzana", cap: "45030", lat: 45.0167, lon: 11.6833 },
  { nome: "Villanova del Ghebbo", cap: "45020", lat: 45.0667, lon: 11.6333 },
  { nome: "Villanova Marchesana", cap: "45030", lat: 44.9833, lon: 11.9667 },
  { nome: "Villanova Monte Argento", cap: "45030", lat: 45.0167, lon: 11.5333 }
];

// Funzioni helper per la provincia di Rovigo
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_ROVIGO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_ROVIGO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_ROVIGO.map(citta => citta.nome);
};
