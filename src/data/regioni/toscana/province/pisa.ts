// Città principali della provincia di Pisa
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PISA: Citta[] = [
  { nome: "Pisa", cap: "56100", lat: 43.7167, lon: 10.4000 },
  { nome: "Bientina", cap: "56031", lat: 43.7000, lon: 10.6167 },
  { nome: "Buti", cap: "56032", lat: 43.7167, lon: 10.5833 },
  { nome: "Calci", cap: "56011", lat: 43.7167, lon: 10.5167 },
  { nome: "Calcinaia", cap: "56012", lat: 43.6833, lon: 10.6167 },
  { nome: "Capannoli", cap: "56033", lat: 43.5833, lon: 10.6667 },
  { nome: "Casale Marittimo", cap: "56040", lat: 43.3000, lon: 10.6167 },
  { nome: "Casciana Terme Lari", cap: "56035", lat: 43.5667, lon: 10.5833 },
  { nome: "Cascina", cap: "56021", lat: 43.6667, lon: 10.5500 },
  { nome: "Castelfranco di Sotto", cap: "56022", lat: 43.7000, lon: 10.7500 },
  { nome: "Castellina Marittima", cap: "56040", lat: 43.4000, lon: 10.5667 },
  { nome: "Castelnuovo di Val di Cecina", cap: "56041", lat: 43.2167, lon: 10.9000 },
  { nome: "Chianni", cap: "56034", lat: 43.4833, lon: 10.6500 },
  { nome: "Crespina Lorenzana", cap: "56042", lat: 43.5667, lon: 10.5667 },
  { nome: "Fauglia", cap: "56043", lat: 43.5667, lon: 10.5167 },
  { nome: "Guardistallo", cap: "56040", lat: 43.3167, lon: 10.6333 },
  { nome: "Lajatico", cap: "56030", lat: 43.4667, lon: 10.7167 },
  { nome: "Lari", cap: "56035", lat: 43.5667, lon: 10.5833 },
  { nome: "Lorenzana", cap: "56042", lat: 43.5333, lon: 10.5333 },
  { nome: "Montecatini Val di Cecina", cap: "56040", lat: 43.3833, lon: 10.7500 },
  { nome: "Montescudaio", cap: "56040", lat: 43.3167, lon: 10.6167 },
  { nome: "Monteverdi Marittimo", cap: "56040", lat: 43.1833, lon: 10.7167 },
  { nome: "Montopoli in Val d'Arno", cap: "56020", lat: 43.6667, lon: 10.7500 },
  { nome: "Orciano Pisano", cap: "56040", lat: 43.4833, lon: 10.5167 },
  { nome: "Palaia", cap: "56036", lat: 43.6000, lon: 10.7667 },
  { nome: "Peccioli", cap: "56037", lat: 43.5500, lon: 10.7167 },
  { nome: "Pisa", cap: "56100", lat: 43.7167, lon: 10.4000 },
  { nome: "Pomarance", cap: "56045", lat: 43.3000, lon: 10.8667 },
  { nome: "Ponsacco", cap: "56038", lat: 43.6167, lon: 10.6167 },
  { nome: "Pontedera", cap: "56025", lat: 43.6667, lon: 10.6333 },
  { nome: "Riparbella", cap: "56046", lat: 43.3500, lon: 10.5833 },
  { nome: "San Giuliano Terme", cap: "56017", lat: 43.7500, lon: 10.4333 },
  { nome: "San Miniato", cap: "56028", lat: 43.6833, lon: 10.8500 },
  { nome: "Santa Croce sull'Arno", cap: "56029", lat: 43.7167, lon: 10.7833 },
  { nome: "Santa Luce", cap: "56040", lat: 43.4667, lon: 10.5667 },
  { nome: "Santa Maria a Monte", cap: "56020", lat: 43.7000, lon: 10.7000 },
  { nome: "Terricciola", cap: "56030", lat: 43.5167, lon: 10.6667 },
  { nome: "Vecchiano", cap: "56019", lat: 43.7833, lon: 10.3833 },
  { nome: "Vicopisano", cap: "56010", lat: 43.6833, lon: 10.5833 },
  { nome: "Volterra", cap: "56048", lat: 43.4000, lon: 10.8667 }
];

// Funzioni helper per la provincia di Pisa
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PISA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PISA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PISA.map(citta => citta.nome);
};
