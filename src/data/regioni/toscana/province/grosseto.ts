// Città principali della provincia di Grosseto
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_GROSSETO: Citta[] = [
  { nome: "Grosseto", cap: "58100", lat: 42.7667, lon: 11.1167 },
  { nome: "Arcidosso", cap: "58031", lat: 42.8667, lon: 11.5333 },
  { nome: "Campagnatico", cap: "58042", lat: 42.8833, lon: 11.2667 },
  { nome: "Capalbio", cap: "58011", lat: 42.4500, lon: 11.4167 },
  { nome: "Castel del Piano", cap: "58033", lat: 42.8833, lon: 11.5333 },
  { nome: "Castell'Azzara", cap: "58034", lat: 42.7667, lon: 11.7000 },
  { nome: "Castiglione della Pescaia", cap: "58043", lat: 42.7667, lon: 10.8833 },
  { nome: "Cinigiano", cap: "58044", lat: 42.8167, lon: 11.3833 },
  { nome: "Civitella Paganico", cap: "58045", lat: 42.9833, lon: 11.2667 },
  { nome: "Follonica", cap: "58022", lat: 42.9167, lon: 10.7500 },
  { nome: "Gavorrano", cap: "58023", lat: 42.9167, lon: 10.9167 },
  { nome: "Grosseto", cap: "58100", lat: 42.7667, lon: 11.1167 },
  { nome: "Isola del Giglio", cap: "58012", lat: 42.3667, lon: 10.9000 },
  { nome: "Magliano in Toscana", cap: "58051", lat: 42.6000, lon: 11.2833 },
  { nome: "Manciano", cap: "58014", lat: 42.5833, lon: 11.5167 },
  { nome: "Massa Marittima", cap: "58024", lat: 43.0500, lon: 10.8833 },
  { nome: "Monte Argentario", cap: "58019", lat: 42.4333, lon: 11.1167 },
  { nome: "Monterotondo Marittimo", cap: "58025", lat: 43.1333, lon: 10.8500 },
  { nome: "Montieri", cap: "58026", lat: 43.1333, lon: 11.0167 },
  { nome: "Orbetello", cap: "58015", lat: 42.4500, lon: 11.2167 },
  { nome: "Pitigliano", cap: "58017", lat: 42.6333, lon: 11.6667 },
  { nome: "Roccalbegna", cap: "58053", lat: 42.7833, lon: 11.5000 },
  { nome: "Roccastrada", cap: "58036", lat: 43.0167, lon: 11.1667 },
  { nome: "Santa Fiora", cap: "58037", lat: 42.8333, lon: 11.5833 },
  { nome: "Scansano", cap: "58054", lat: 42.6833, lon: 11.3333 },
  { nome: "Scarlino", cap: "58020", lat: 42.9167, lon: 10.8500 },
  { nome: "Seggiano", cap: "58038", lat: 42.9167, lon: 11.5500 },
  { nome: "Semproniano", cap: "58055", lat: 42.7167, lon: 11.5333 },
  { nome: "Sorano", cap: "58010", lat: 42.6833, lon: 11.7167 }
];

// Funzioni helper per la provincia di Grosseto
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_GROSSETO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_GROSSETO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_GROSSETO.map(citta => citta.nome);
};
