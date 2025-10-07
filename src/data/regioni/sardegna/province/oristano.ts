// Città principali della provincia di Oristano
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_ORISTANO: Citta[] = [
  { nome: "Oristano", cap: "09170", lat: 39.9000, lon: 8.5833 },
  { nome: "Abbasanta", cap: "09071", lat: 40.1167, lon: 8.8167 },
  { nome: "Aidomaggiore", cap: "09070", lat: 40.1667, lon: 8.8500 },
  { nome: "Albagiara", cap: "09090", lat: 39.7833, lon: 8.8667 },
  { nome: "Ales", cap: "09091", lat: 39.7667, lon: 8.8167 },
  { nome: "Allai", cap: "09080", lat: 39.9500, lon: 8.8667 },
  { nome: "Arborea", cap: "09092", lat: 39.7667, lon: 8.5833 },
  { nome: "Ardauli", cap: "09081", lat: 40.0833, lon: 8.9167 },
  { nome: "Assolo", cap: "09080", lat: 39.8000, lon: 8.9167 },
  { nome: "Asuni", cap: "09080", lat: 39.8667, lon: 8.9500 },
  { nome: "Baradili", cap: "09090", lat: 39.7167, lon: 8.9000 },
  { nome: "Baratili San Pietro", cap: "09070", lat: 40.0167, lon: 8.5500 },
  { nome: "Baressa", cap: "09090", lat: 39.7167, lon: 8.8667 },
  { nome: "Bauladu", cap: "09070", lat: 40.0167, lon: 8.6667 },
  { nome: "Bidonì", cap: "09080", lat: 40.1167, lon: 8.9333 },
  { nome: "Bonarcado", cap: "09070", lat: 40.1000, lon: 8.6667 },
  { nome: "Boroneddu", cap: "09080", lat: 40.1167, lon: 8.8667 },
  { nome: "Bosa", cap: "09089", lat: 40.3000, lon: 8.5000 },
  { nome: "Busachi", cap: "09082", lat: 40.0333, lon: 8.9000 },
  { nome: "Cabras", cap: "09072", lat: 39.9333, lon: 8.5167 },
  { nome: "Cuglieri", cap: "09073", lat: 40.1833, lon: 8.5667 },
  { nome: "Curcuris", cap: "09090", lat: 39.7500, lon: 8.8333 },
  { nome: "Flussio", cap: "09080", lat: 40.2667, lon: 8.5333 },
  { nome: "Fordongianus", cap: "09083", lat: 39.9833, lon: 8.8000 },
  { nome: "Genoni", cap: "09090", lat: 39.7833, lon: 9.0000 },
  { nome: "Ghilarza", cap: "09074", lat: 40.1167, lon: 8.8333 },
  { nome: "Gonnoscodina", cap: "09090", lat: 39.7000, lon: 8.8333 },
  { nome: "Gonnosnò", cap: "09090", lat: 39.7500, lon: 8.8667 },
  { nome: "Gonnostramatza", cap: "09093", lat: 39.6833, lon: 8.8333 },
  { nome: "Laconi", cap: "09090", lat: 39.8500, lon: 9.0500 },
  { nome: "Magomadas", cap: "09080", lat: 40.2667, lon: 8.5167 },
  { nome: "Marrubiu", cap: "09094", lat: 39.7500, lon: 8.6333 },
  { nome: "Masullas", cap: "09090", lat: 39.7000, lon: 8.7833 },
  { nome: "Milis", cap: "09070", lat: 40.0500, lon: 8.6333 },
  { nome: "Mogorella", cap: "09080", lat: 39.8667, lon: 8.8667 },
  { nome: "Mogoro", cap: "09095", lat: 39.6833, lon: 8.7667 },
  { nome: "Montresta", cap: "09080", lat: 40.3667, lon: 8.5000 },
  { nome: "Morgongiori", cap: "09090", lat: 39.7500, lon: 8.7667 },
  { nome: "Narbolia", cap: "09070", lat: 40.0500, lon: 8.5667 },
  { nome: "Neoneli", cap: "09080", lat: 40.0667, lon: 8.9500 },
  { nome: "Norbello", cap: "09070", lat: 40.1333, lon: 8.8333 },
  { nome: "Nughedu Santa Vittoria", cap: "09080", lat: 40.1000, lon: 8.9500 },
  { nome: "Nurachi", cap: "09070", lat: 39.9667, lon: 8.5333 },
  { nome: "Nureci", cap: "09080", lat: 39.8167, lon: 8.9667 },
  { nome: "Nurallao", cap: "09030", lat: 39.7833, lon: 9.0167 },
  { nome: "Ollastra", cap: "09088", lat: 39.9500, lon: 8.7333 },
  { nome: "Oristano", cap: "09170", lat: 39.9000, lon: 8.5833 },
  { nome: "Palmas Arborea", cap: "09096", lat: 39.8667, lon: 8.6333 },
  { nome: "Pau", cap: "09090", lat: 39.8000, lon: 8.8000 },
  { nome: "Paulilatino", cap: "09070", lat: 40.0833, lon: 8.7667 },
  { nome: "Pompu", cap: "09090", lat: 39.7167, lon: 8.8000 },
  { nome: "Riola Sardo", cap: "09070", lat: 39.9833, lon: 8.5333 },
  { nome: "Ruinas", cap: "09085", lat: 39.9167, lon: 8.9000 },
  { nome: "Sagama", cap: "09080", lat: 40.2667, lon: 8.5667 },
  { nome: "Samugheo", cap: "09086", lat: 39.9500, lon: 8.9500 },
  { nome: "San Nicolò d'Arcidano", cap: "09097", lat: 39.6833, lon: 8.6500 },
  { nome: "San Vero Milis", cap: "09070", lat: 40.0167, lon: 8.6000 },
  { nome: "Santa Giusta", cap: "09096", lat: 39.8667, lon: 8.6167 },
  { nome: "Santu Lussurgiu", cap: "09075", lat: 40.1333, lon: 8.6500 },
  { nome: "Scano di Montiferro", cap: "09078", lat: 40.2167, lon: 8.5833 },
  { nome: "Sedilo", cap: "09076", lat: 40.1667, lon: 8.9167 },
  { nome: "Seneghe", cap: "09070", lat: 40.0833, lon: 8.6167 },
  { nome: "Senis", cap: "09080", lat: 39.8167, lon: 8.9333 },
  { nome: "Sennariolo", cap: "09078", lat: 40.2167, lon: 8.5500 },
  { nome: "Siamaggiore", cap: "09070", lat: 39.9500, lon: 8.6333 },
  { nome: "Siamanna", cap: "09080", lat: 39.9167, lon: 8.7667 },
  { nome: "Siapiccia", cap: "09084", lat: 39.9167, lon: 8.7667 },
  { nome: "Simala", cap: "09090", lat: 39.7167, lon: 8.8167 },
  { nome: "Simaxis", cap: "09088", lat: 39.9333, lon: 8.7000 },
  { nome: "Sini", cap: "09090", lat: 39.7500, lon: 8.9000 },
  { nome: "Siris", cap: "09090", lat: 39.7167, lon: 8.7667 },
  { nome: "Soddì", cap: "09080", lat: 40.1333, lon: 8.8833 },
  { nome: "Solarussa", cap: "09077", lat: 39.9500, lon: 8.6667 },
  { nome: "Sorradile", cap: "09080", lat: 40.1000, lon: 8.9333 },
  { nome: "Tadasuni", cap: "09080", lat: 40.1000, lon: 8.8833 },
  { nome: "Terralba", cap: "09098", lat: 39.7167, lon: 8.6333 },
  { nome: "Tinnura", cap: "09080", lat: 40.2667, lon: 8.5500 },
  { nome: "Tramatza", cap: "09070", lat: 40.0000, lon: 8.6500 },
  { nome: "Tresnuraghes", cap: "09079", lat: 40.2500, lon: 8.5167 },
  { nome: "Ulà Tirso", cap: "09080", lat: 40.0500, lon: 8.9000 },
  { nome: "Uras", cap: "09099", lat: 39.7000, lon: 8.7000 },
  { nome: "Usellus", cap: "09090", lat: 39.8000, lon: 8.8500 },
  { nome: "Villa Sant'Antonio", cap: "09080", lat: 39.8667, lon: 8.9000 },
  { nome: "Villa Verde", cap: "09090", lat: 39.8000, lon: 8.8167 },
  { nome: "Villanova Truschedu", cap: "09070", lat: 39.9833, lon: 8.7500 },
  { nome: "Villaurbana", cap: "09080", lat: 39.8833, lon: 8.7833 },
  { nome: "Zeddiani", cap: "09070", lat: 39.9833, lon: 8.6000 },
  { nome: "Zerfaliu", cap: "09070", lat: 40.0167, lon: 8.7000 }
];

// Funzioni helper per la provincia di Oristano
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_ORISTANO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_ORISTANO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_ORISTANO.map(citta => citta.nome);
};
