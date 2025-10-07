// Città principali della provincia di Palermo
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PALERMO: Citta[] = [
  { nome: "Palermo", cap: "90100", lat: 38.1167, lon: 13.3667 },
  { nome: "Alia", cap: "90021", lat: 37.7833, lon: 13.7167 },
  { nome: "Alimena", cap: "90020", lat: 37.7000, lon: 14.1167 },
  { nome: "Aliminusa", cap: "90020", lat: 37.8667, lon: 13.7833 },
  { nome: "Altavilla Milicia", cap: "90010", lat: 38.0333, lon: 13.5500 },
  { nome: "Altofonte", cap: "90030", lat: 38.0500, lon: 13.3000 },
  { nome: "Bagheria", cap: "90011", lat: 38.0833, lon: 13.5000 },
  { nome: "Balestrate", cap: "90041", lat: 38.0500, lon: 13.0167 },
  { nome: "Baucina", cap: "90020", lat: 37.9333, lon: 13.5333 },
  { nome: "Belmonte Mezzagno", cap: "90031", lat: 38.0500, lon: 13.3833 },
  { nome: "Bisacquino", cap: "90032", lat: 37.7000, lon: 13.2500 },
  { nome: "Bolognetta", cap: "90030", lat: 37.9667, lon: 13.4500 },
  { nome: "Bompietro", cap: "90020", lat: 37.7500, lon: 14.1000 },
  { nome: "Borgetto", cap: "90042", lat: 38.0500, lon: 13.1333 },
  { nome: "Caccamo", cap: "90012", lat: 37.9333, lon: 13.6667 },
  { nome: "Caltavuturo", cap: "90022", lat: 37.8167, lon: 13.8833 },
  { nome: "Campofelice di Fitalia", cap: "90030", lat: 37.8333, lon: 13.4833 },
  { nome: "Campofelice di Roccella", cap: "90010", lat: 37.9833, lon: 13.8833 },
  { nome: "Campofiorito", cap: "90030", lat: 37.7500, lon: 13.2667 },
  { nome: "Camporeale", cap: "90043", lat: 37.9000, lon: 13.1000 },
  { nome: "Capaci", cap: "90040", lat: 38.1667, lon: 13.2333 },
  { nome: "Carini", cap: "90044", lat: 38.1333, lon: 13.1833 },
  { nome: "Castelbuono", cap: "90013", lat: 37.9333, lon: 14.0833 },
  { nome: "Casteldaccia", cap: "90014", lat: 38.0500, lon: 13.5333 },
  { nome: "Castellana Sicula", cap: "90020", lat: 37.7833, lon: 14.0333 },
  { nome: "Castronovo di Sicilia", cap: "90030", lat: 37.6667, lon: 13.6000 },
  { nome: "Cefalà Diana", cap: "90030", lat: 37.9167, lon: 13.4667 },
  { nome: "Cefalù", cap: "90015", lat: 38.0333, lon: 14.0167 },
  { nome: "Cerda", cap: "90010", lat: 37.9833, lon: 13.8167 },
  { nome: "Chiusa Sclafani", cap: "90033", lat: 37.6833, lon: 13.2667 },
  { nome: "Ciminna", cap: "90023", lat: 37.9000, lon: 13.5667 },
  { nome: "Cinisi", cap: "90045", lat: 38.1667, lon: 13.1000 },
  { nome: "Collesano", cap: "90016", lat: 37.9167, lon: 13.9333 },
  { nome: "Contessa Entellina", cap: "90030", lat: 37.7333, lon: 13.1833 },
  { nome: "Corleone", cap: "90034", lat: 37.8167, lon: 13.3000 },
  { nome: "Ficarazzi", cap: "90010", lat: 38.1000, lon: 13.4667 },
  { nome: "Gangi", cap: "90024", lat: 37.8000, lon: 14.2000 },
  { nome: "Geraci Siculo", cap: "90010", lat: 37.8667, lon: 14.1500 },
  { nome: "Giardinello", cap: "90040", lat: 38.0833, lon: 13.1500 },
  { nome: "Giuliana", cap: "90030", lat: 37.6667, lon: 13.2333 },
  { nome: "Godrano", cap: "90030", lat: 37.9000, lon: 13.4167 },
  { nome: "Gratteri", cap: "90010", lat: 37.9667, lon: 14.0000 },
  { nome: "Isnello", cap: "90010", lat: 37.9500, lon: 14.0167 },
  { nome: "Isola delle Femmine", cap: "90040", lat: 38.2000, lon: 13.2500 },
  { nome: "Lascari", cap: "90010", lat: 38.0000, lon: 13.9333 },
  { nome: "Lercara Friddi", cap: "90025", lat: 37.7500, lon: 13.6000 },
  { nome: "Marineo", cap: "90035", lat: 37.9500, lon: 13.4167 },
  { nome: "Mezzojuso", cap: "90030", lat: 37.8667, lon: 13.4667 },
  { nome: "Misilmeri", cap: "90036", lat: 38.0333, lon: 13.4500 },
  { nome: "Monreale", cap: "90046", lat: 38.0833, lon: 13.2833 },
  { nome: "Montelepre", cap: "90040", lat: 38.1000, lon: 13.1667 },
  { nome: "Montemaggiore Belsito", cap: "90020", lat: 37.8500, lon: 13.7667 },
  { nome: "Palazzo Adriano", cap: "90030", lat: 37.6833, lon: 13.3833 },
  { nome: "Palermo", cap: "90100", lat: 38.1167, lon: 13.3667 },
  { nome: "Partinico", cap: "90047", lat: 38.0500, lon: 13.1167 },
  { nome: "Petralia Soprana", cap: "90026", lat: 37.8000, lon: 14.1000 },
  { nome: "Petralia Sottana", cap: "90027", lat: 37.8000, lon: 14.0833 },
  { nome: "Piana degli Albanesi", cap: "90037", lat: 38.0000, lon: 13.2833 },
  { nome: "Polizzi Generosa", cap: "90028", lat: 37.8167, lon: 13.9833 },
  { nome: "Pollina", cap: "90010", lat: 38.0000, lon: 14.1500 },
  { nome: "Prizzi", cap: "90038", lat: 37.7167, lon: 13.4333 },
  { nome: "Roccamena", cap: "90040", lat: 37.8333, lon: 13.1500 },
  { nome: "Roccapalumba", cap: "90020", lat: 37.8000, lon: 13.6333 },
  { nome: "San Cipirello", cap: "90040", lat: 37.9667, lon: 13.1833 },
  { nome: "San Giuseppe Jato", cap: "90048", lat: 37.9667, lon: 13.1833 },
  { nome: "San Mauro Castelverde", cap: "90010", lat: 37.9167, lon: 14.1833 },
  { nome: "Santa Cristina Gela", cap: "90030", lat: 37.9833, lon: 13.3333 },
  { nome: "Santa Flavia", cap: "90017", lat: 38.0833, lon: 13.5333 },
  { nome: "Sciara", cap: "90020", lat: 37.9167, lon: 13.7667 },
  { nome: "Sclafani Bagni", cap: "90020", lat: 37.8167, lon: 13.8500 },
  { nome: "Termini Imerese", cap: "90018", lat: 37.9833, lon: 13.7000 },
  { nome: "Terrasini", cap: "90049", lat: 38.1500, lon: 13.0833 },
  { nome: "Torretta", cap: "90040", lat: 38.1333, lon: 13.2333 },
  { nome: "Trabia", cap: "90019", lat: 38.0000, lon: 13.6500 },
  { nome: "Trappeto", cap: "90040", lat: 38.0667, lon: 13.0333 },
  { nome: "Ustica", cap: "90010", lat: 38.7000, lon: 13.1833 },
  { nome: "Valledolmo", cap: "90029", lat: 37.7500, lon: 13.8333 },
  { nome: "Ventimiglia di Sicilia", cap: "90020", lat: 37.9167, lon: 13.5667 },
  { nome: "Vicari", cap: "90020", lat: 37.8333, lon: 13.5667 },
  { nome: "Villabate", cap: "90039", lat: 38.0833, lon: 13.4500 },
  { nome: "Villafrati", cap: "90030", lat: 37.9000, lon: 13.4833 }
];

// Funzioni helper per la provincia di Palermo
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PALERMO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PALERMO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PALERMO.map(citta => citta.nome);
};
