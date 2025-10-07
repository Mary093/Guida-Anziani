// Città della provincia di Pesaro e Urbino
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PESARO_URBINO: Citta[] = [
  { nome: "Pesaro", cap: "61121", lat: 43.9167, lon: 12.9167 },
  { nome: "Urbino", cap: "61029", lat: 43.7167, lon: 12.6333 },
  { nome: "Acqualagna", cap: "61041", lat: 43.6167, lon: 12.6667 },
  { nome: "Apecchio", cap: "61042", lat: 43.5500, lon: 12.4167 },
  { nome: "Auditore", cap: "61020", lat: 43.8167, lon: 12.5667 },
  { nome: "Barchi", cap: "61040", lat: 43.6667, lon: 12.9167 },
  { nome: "Belforte all'Isauro", cap: "61020", lat: 43.7167, lon: 12.3667 },
  { nome: "Borgo Pace", cap: "61040", lat: 43.6500, lon: 12.2833 },
  { nome: "Cagli", cap: "61043", lat: 43.5500, lon: 12.6500 },
  { nome: "Cantiano", cap: "61044", lat: 43.4667, lon: 12.6333 },
  { nome: "Carpegna", cap: "61021", lat: 43.7833, lon: 12.3333 },
  { nome: "Cartoceto", cap: "61030", lat: 43.7667, lon: 12.8833 },
  { nome: "Casteldelci", cap: "61010", lat: 43.7833, lon: 12.1500 },
  { nome: "Colbordolo", cap: "61022", lat: 43.8167, lon: 12.7167 },
  { nome: "Fano", cap: "61032", lat: 43.8333, lon: 13.0167 },
  { nome: "Fermignano", cap: "61033", lat: 43.6833, lon: 12.6500 },
  { nome: "Fossombrone", cap: "61034", lat: 43.6833, lon: 12.8000 },
  { nome: "Fratte Rosa", cap: "61040", lat: 43.6333, lon: 12.9000 },
  { nome: "Frontino", cap: "61020", lat: 43.7667, lon: 12.3667 },
  { nome: "Frontone", cap: "61040", lat: 43.5167, lon: 12.7333 },
  { nome: "Gabicce Mare", cap: "61011", lat: 43.9667, lon: 12.7500 },
  { nome: "Gradara", cap: "61012", lat: 43.9333, lon: 12.7667 },
  { nome: "Isola del Piano", cap: "61030", lat: 43.7333, lon: 12.7833 },
  { nome: "Lunano", cap: "61026", lat: 43.7333, lon: 12.4333 },
  { nome: "Macerata Feltria", cap: "61023", lat: 43.8000, lon: 12.4333 },
  { nome: "Mercatello sul Metauro", cap: "61040", lat: 43.6500, lon: 12.3333 },
  { nome: "Mercatino Conca", cap: "61013", lat: 43.8667, lon: 12.4833 },
  { nome: "Mombaroccio", cap: "61024", lat: 43.8000, lon: 12.8500 },
  { nome: "Mondavio", cap: "61040", lat: 43.6667, lon: 12.9667 },
  { nome: "Mondolfo", cap: "61037", lat: 43.7500, lon: 13.1000 },
  { nome: "Montecalvo in Foglia", cap: "61020", lat: 43.8167, lon: 12.6333 },
  { nome: "Monte Cerignone", cap: "61010", lat: 43.8333, lon: 12.4167 },
  { nome: "Monteciccardo", cap: "61020", lat: 43.8167, lon: 12.8000 },
  { nome: "Montecopiolo", cap: "61014", lat: 43.8500, lon: 12.3500 },
  { nome: "Montefelcino", cap: "61030", lat: 43.7333, lon: 12.8333 },
  { nome: "Monte Grimano Terme", cap: "61010", lat: 43.8667, lon: 12.4667 },
  { nome: "Montelabbate", cap: "61025", lat: 43.8500, lon: 12.7833 },
  { nome: "Monte Porzio", cap: "61040", lat: 43.6833, lon: 13.0500 },
  { nome: "Peglio", cap: "61049", lat: 43.7000, lon: 12.5000 },
  { nome: "Pergola", cap: "61045", lat: 43.5667, lon: 12.8333 },
  { nome: "Pesaro", cap: "61121", lat: 43.9167, lon: 12.9167 },
  { nome: "Petriano", cap: "61020", lat: 43.7833, lon: 12.7167 },
  { nome: "Piagge", cap: "61030", lat: 43.7333, lon: 12.9667 },
  { nome: "Piandimeleto", cap: "61026", lat: 43.7167, lon: 12.4167 },
  { nome: "Pietrarubbia", cap: "61020", lat: 43.8000, lon: 12.3667 },
  { nome: "Piobbico", cap: "61046", lat: 43.5833, lon: 12.5167 },
  { nome: "Saltara", cap: "61030", lat: 43.7500, lon: 12.9000 },
  { nome: "San Costanzo", cap: "61039", lat: 43.7667, lon: 13.0667 },
  { nome: "San Giorgio di Pesaro", cap: "61030", lat: 43.7167, lon: 12.9667 },
  { nome: "San Leo", cap: "61010", lat: 43.9000, lon: 12.3500 },
  { nome: "San Lorenzo in Campo", cap: "61047", lat: 43.6000, lon: 12.9500 },
  { nome: "Sant'Agata Feltria", cap: "61019", lat: 43.8667, lon: 12.2000 },
  { nome: "Sant'Angelo in Lizzola", cap: "61020", lat: 43.8167, lon: 12.8000 },
  { nome: "Sant'Angelo in Vado", cap: "61048", lat: 43.6667, lon: 12.4167 },
  { nome: "Sant'Ippolito", cap: "61040", lat: 43.6833, lon: 12.8667 },
  { nome: "Sassocorvaro", cap: "61028", lat: 43.7833, lon: 12.5000 },
  { nome: "Sassofeltrio", cap: "61010", lat: 43.9000, lon: 12.5000 },
  { nome: "Serra Sant'Abbondio", cap: "61040", lat: 43.4833, lon: 12.7667 },
  { nome: "Serrungarina", cap: "61030", lat: 43.7500, lon: 12.8500 },
  { nome: "Tavoleto", cap: "61020", lat: 43.8333, lon: 12.5833 },
  { nome: "Tavullia", cap: "61010", lat: 43.9000, lon: 12.7500 },
  { nome: "Urbania", cap: "61049", lat: 43.6667, lon: 12.5167 },
  { nome: "Urbino", cap: "61029", lat: 43.7167, lon: 12.6333 },
  { nome: "Vallefoglia", cap: "61022", lat: 43.8167, lon: 12.8000 }
];

// Funzioni helper per la provincia di Pesaro e Urbino
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PESARO_URBINO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PESARO_URBINO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PESARO_URBINO.map(citta => citta.nome);
};
