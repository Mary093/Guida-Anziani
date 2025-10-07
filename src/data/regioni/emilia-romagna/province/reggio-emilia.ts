// Città della provincia di Reggio Emilia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_REGGIO_EMILIA: Citta[] = [
  { nome: "Reggio nell'Emilia", cap: "42100", lat: 44.7000, lon: 10.6333 },
  { nome: "Albinea", cap: "42020", lat: 44.6167, lon: 10.6000 },
  { nome: "Bagnolo in Piano", cap: "42011", lat: 44.7667, lon: 10.6667 },
  { nome: "Baiso", cap: "42031", lat: 44.5000, lon: 10.6000 },
  { nome: "Bibbiano", cap: "42021", lat: 44.6500, lon: 10.4667 },
  { nome: "Boretto", cap: "42022", lat: 44.9000, lon: 10.5500 },
  { nome: "Brescello", cap: "42041", lat: 44.9000, lon: 10.5167 },
  { nome: "Busana", cap: "42032", lat: 44.3667, lon: 10.3167 },
  { nome: "Cadelbosco di Sopra", cap: "42023", lat: 44.7667, lon: 10.6000 },
  { nome: "Campagnola Emilia", cap: "42012", lat: 44.8333, lon: 10.7500 },
  { nome: "Campegine", cap: "42040", lat: 44.7833, lon: 10.5333 },
  { nome: "Canossa", cap: "42026", lat: 44.5833, lon: 10.4500 },
  { nome: "Carpineti", cap: "42033", lat: 44.4500, lon: 10.5167 },
  { nome: "Casalgrande", cap: "42013", lat: 44.5833, lon: 10.7333 },
  { nome: "Casina", cap: "42034", lat: 44.5167, lon: 10.5000 },
  { nome: "Castellarano", cap: "42014", lat: 44.5167, lon: 10.7333 },
  { nome: "Castelnovo di Sotto", cap: "42024", lat: 44.8167, lon: 10.5667 },
  { nome: "Castelnovo ne' Monti", cap: "42035", lat: 44.4333, lon: 10.4000 },
  { nome: "Cavriago", cap: "42025", lat: 44.7000, lon: 10.5167 },
  { nome: "Correggio", cap: "42015", lat: 44.7667, lon: 10.7833 },
  { nome: "Fabbrico", cap: "42042", lat: 44.8667, lon: 10.8000 },
  { nome: "Gattatico", cap: "42043", lat: 44.8000, lon: 10.4667 },
  { nome: "Gualtieri", cap: "42044", lat: 44.9000, lon: 10.6333 },
  { nome: "Guastalla", cap: "42016", lat: 44.9167, lon: 10.6667 },
  { nome: "Luzzara", cap: "42045", lat: 44.9667, lon: 10.6833 },
  { nome: "Montecchio Emilia", cap: "42027", lat: 44.7000, lon: 10.4500 },
  { nome: "Novellara", cap: "42017", lat: 44.8500, lon: 10.7333 },
  { nome: "Poviglio", cap: "42028", lat: 44.8333, lon: 10.5500 },
  { nome: "Quattro Castella", cap: "42020", lat: 44.6333, lon: 10.4667 },
  { nome: "Reggio nell'Emilia", cap: "42100", lat: 44.7000, lon: 10.6333 },
  { nome: "Reggiolo", cap: "42046", lat: 44.9167, lon: 10.8000 },
  { nome: "Rio Saliceto", cap: "42018", lat: 44.8167, lon: 10.8000 },
  { nome: "Rolo", cap: "42047", lat: 44.8833, lon: 10.8500 },
  { nome: "Rubiera", cap: "42048", lat: 44.6500, lon: 10.7833 },
  { nome: "San Martino in Rio", cap: "42018", lat: 44.7333, lon: 10.8000 },
  { nome: "San Polo d'Enza", cap: "42020", lat: 44.6167, lon: 10.4167 },
  { nome: "Sant'Ilario d'Enza", cap: "42049", lat: 44.7667, lon: 10.4500 },
  { nome: "Scandiano", cap: "42019", lat: 44.6000, lon: 10.6833 },
  { nome: "Toano", cap: "42010", lat: 44.3833, lon: 10.5667 },
  { nome: "Ventasso", cap: "42032", lat: 44.3667, lon: 10.3167 },
  { nome: "Vetto", cap: "42020", lat: 44.4833, lon: 10.3333 },
  { nome: "Vezzano sul Crostolo", cap: "42030", lat: 44.6000, lon: 10.5500 },
  { nome: "Viano", cap: "42030", lat: 44.5500, lon: 10.6167 },
  { nome: "Villa Minozzo", cap: "42018", lat: 44.3667, lon: 10.4667 },
  { nome: "Villa Verucchio", cap: "42020", lat: 44.0000, lon: 12.4333 }
];

// Funzioni helper per la provincia di Reggio Emilia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_REGGIO_EMILIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_REGGIO_EMILIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_REGGIO_EMILIA.map(citta => citta.nome);
};
