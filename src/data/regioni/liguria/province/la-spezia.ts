// Città della provincia di La Spezia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_LA_SPEZIA: Citta[] = [
  { nome: "La Spezia", cap: "19100", lat: 44.1000, lon: 9.8167 },
  { nome: "Ameglia", cap: "19031", lat: 44.0667, lon: 9.9667 },
  { nome: "Arcola", cap: "19021", lat: 44.1167, lon: 9.9000 },
  { nome: "Beverino", cap: "19020", lat: 44.2000, lon: 9.7667 },
  { nome: "Bolano", cap: "19020", lat: 44.1833, lon: 9.8833 },
  { nome: "Bonassola", cap: "19011", lat: 44.1833, lon: 9.5833 },
  { nome: "Borghetto di Vara", cap: "19020", lat: 44.2167, lon: 9.7167 },
  { nome: "Brugnato", cap: "19020", lat: 44.2333, lon: 9.7167 },
  { nome: "Calice al Cornoviglio", cap: "19020", lat: 44.2333, lon: 9.8333 },
  { nome: "Carro", cap: "19012", lat: 44.2667, lon: 9.6167 },
  { nome: "Carrodano", cap: "19020", lat: 44.2333, lon: 9.6667 },
  { nome: "Castelnuovo Magra", cap: "19033", lat: 44.1000, lon: 10.0167 },
  { nome: "Deiva Marina", cap: "19013", lat: 44.2167, lon: 9.5167 },
  { nome: "Follo", cap: "19020", lat: 44.1667, lon: 9.8667 },
  { nome: "Framura", cap: "19014", lat: 44.2000, lon: 9.5500 },
  { nome: "Levanto", cap: "19015", lat: 44.1667, lon: 9.6167 },
  { nome: "Luni", cap: "19034", lat: 44.0833, lon: 10.0167 },
  { nome: "Maissana", cap: "19010", lat: 44.3333, lon: 9.5333 },
  { nome: "Monterosso al Mare", cap: "19016", lat: 44.1500, lon: 9.6500 },
  { nome: "Ortonovo", cap: "19034", lat: 44.0833, lon: 10.0167 },
  { nome: "Pignone", cap: "19020", lat: 44.1833, lon: 9.7167 },
  { nome: "Portovenere", cap: "19025", lat: 44.0500, lon: 9.8333 },
  { nome: "Riccò del Golfo di Spezia", cap: "19020", lat: 44.1500, lon: 9.7667 },
  { nome: "Riomaggiore", cap: "19017", lat: 44.1000, lon: 9.7333 },
  { nome: "Rocchetta di Vara", cap: "19020", lat: 44.2500, lon: 9.7500 },
  { nome: "Santo Stefano di Magra", cap: "19037", lat: 44.1500, lon: 9.9167 },
  { nome: "Sarzana", cap: "19038", lat: 44.1167, lon: 9.9667 },
  { nome: "Sesta Godano", cap: "19020", lat: 44.3000, lon: 9.6667 },
  { nome: "Varese Ligure", cap: "19028", lat: 44.3667, lon: 9.6000 },
  { nome: "Vernazza", cap: "19018", lat: 44.1333, lon: 9.6833 },
  { nome: "Vezzano Ligure", cap: "19020", lat: 44.1333, lon: 9.8667 },
  { nome: "Zignago", cap: "19020", lat: 44.2667, lon: 9.7500 }
];

// Funzioni helper per la provincia di La Spezia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_LA_SPEZIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_LA_SPEZIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_LA_SPEZIA.map(citta => citta.nome);
};
