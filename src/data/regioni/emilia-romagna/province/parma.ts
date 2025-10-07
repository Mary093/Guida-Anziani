// Città della provincia di Parma
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PARMA: Citta[] = [
  { nome: "Parma", cap: "43100", lat: 44.8000, lon: 10.3333 },
  { nome: "Albareto", cap: "43051", lat: 44.4500, lon: 9.7000 },
  { nome: "Bardi", cap: "43032", lat: 44.6333, lon: 9.7333 },
  { nome: "Bedonia", cap: "43041", lat: 44.5000, lon: 9.6333 },
  { nome: "Berceto", cap: "43042", lat: 44.5167, lon: 9.9833 },
  { nome: "Bore", cap: "43030", lat: 44.7167, lon: 9.7833 },
  { nome: "Borgo Val di Taro", cap: "43043", lat: 44.4833, lon: 9.7667 },
  { nome: "Busseto", cap: "43011", lat: 44.9833, lon: 10.0500 },
  { nome: "Calestano", cap: "43030", lat: 44.6000, lon: 10.1167 },
  { nome: "Collecchio", cap: "43044", lat: 44.7500, lon: 10.2167 },
  { nome: "Colorno", cap: "43052", lat: 44.9167, lon: 10.3667 },
  { nome: "Compiano", cap: "43053", lat: 44.5000, lon: 9.6667 },
  { nome: "Corniglio", cap: "43021", lat: 44.4667, lon: 10.0833 },
  { nome: "Felino", cap: "43035", lat: 44.7000, lon: 10.2500 },
  { nome: "Fidenza", cap: "43036", lat: 44.8667, lon: 10.0667 },
  { nome: "Fontanellato", cap: "43012", lat: 44.8833, lon: 10.1833 },
  { nome: "Fontevivo", cap: "43010", lat: 44.8500, lon: 10.1833 },
  { nome: "Fornovo di Taro", cap: "43045", lat: 44.6833, lon: 10.1000 },
  { nome: "Langhirano", cap: "43013", lat: 44.6167, lon: 10.2667 },
  { nome: "Lesignano de' Bagni", cap: "43037", lat: 44.6500, lon: 10.3000 },
  { nome: "Medesano", cap: "43055", lat: 44.7500, lon: 10.1333 },
  { nome: "Mezzani", cap: "43055", lat: 44.9167, lon: 10.4333 },
  { nome: "Monchio delle Corti", cap: "43010", lat: 44.4167, lon: 10.1167 },
  { nome: "Montechiarugolo", cap: "43022", lat: 44.7000, lon: 10.4167 },
  { nome: "Neviano degli Arduini", cap: "43024", lat: 44.5833, lon: 10.3167 },
  { nome: "Noceto", cap: "43015", lat: 44.8167, lon: 10.1833 },
  { nome: "Palanzano", cap: "43025", lat: 44.4333, lon: 10.2000 },
  { nome: "Parma", cap: "43100", lat: 44.8000, lon: 10.3333 },
  { nome: "Pellegrino Parmense", cap: "43047", lat: 44.7333, lon: 9.9167 },
  { nome: "Polesine Zibello", cap: "43016", lat: 45.0167, lon: 10.0833 },
  { nome: "Poviglio", cap: "43026", lat: 44.8333, lon: 10.5500 },
  { nome: "Roccabianca", cap: "43010", lat: 45.0000, lon: 10.2167 },
  { nome: "Roccaferrara", cap: "43010", lat: 44.8333, lon: 10.5000 },
  { nome: "Roccavignale", cap: "43010", lat: 44.3667, lon: 9.7500 },
  { nome: "Sala Baganza", cap: "43038", lat: 44.7167, lon: 10.2333 },
  { nome: "Salsomaggiore Terme", cap: "43039", lat: 44.8167, lon: 9.9833 },
  { nome: "San Secondo Parmense", cap: "43017", lat: 44.9167, lon: 10.2333 },
  { nome: "Sissa Trecasali", cap: "43018", lat: 44.9667, lon: 10.2667 },
  { nome: "Solignano", cap: "43040", lat: 44.6167, lon: 9.9833 },
  { nome: "Soragna", cap: "43019", lat: 44.9167, lon: 10.1167 },
  { nome: "Sorbolo Mezzani", cap: "43058", lat: 44.8500, lon: 10.4500 },
  { nome: "Terenzo", cap: "43040", lat: 44.6167, lon: 10.0833 },
  { nome: "Tizzano Val Parma", cap: "43028", lat: 44.5167, lon: 10.2000 },
  { nome: "Tornolo", cap: "43059", lat: 44.4833, lon: 9.6167 },
  { nome: "Torrile", cap: "43056", lat: 44.8833, lon: 10.3167 },
  { nome: "Traversetolo", cap: "43029", lat: 44.6333, lon: 10.3833 },
  { nome: "Trecasali", cap: "43010", lat: 44.9500, lon: 10.2667 },
  { nome: "Valmozzola", cap: "43050", lat: 44.5667, lon: 9.8833 },
  { nome: "Varano de' Melegari", cap: "43040", lat: 44.6833, lon: 10.0167 },
  { nome: "Varsi", cap: "43049", lat: 44.6667, lon: 9.8500 },
  { nome: "Zibello", cap: "43010", lat: 45.0167, lon: 10.1167 }
];

// Funzioni helper per la provincia di Parma
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PARMA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PARMA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PARMA.map(citta => citta.nome);
};
