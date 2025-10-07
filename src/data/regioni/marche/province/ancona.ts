// Città della provincia di Ancona
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_ANCONA: Citta[] = [
  { nome: "Ancona", cap: "60100", lat: 43.6167, lon: 13.5167 },
  { nome: "Agugliano", cap: "60020", lat: 43.5500, lon: 13.3833 },
  { nome: "Arcevia", cap: "60011", lat: 43.5000, lon: 12.9333 },
  { nome: "Barbara", cap: "60010", lat: 43.5667, lon: 13.0167 },
  { nome: "Belvedere Ostrense", cap: "60030", lat: 43.5667, lon: 13.1667 },
  { nome: "Camerano", cap: "60021", lat: 43.5333, lon: 13.5500 },
  { nome: "Camerata Picena", cap: "60020", lat: 43.5667, lon: 13.3500 },
  { nome: "Castelbellino", cap: "60030", lat: 43.4833, lon: 13.1500 },
  { nome: "Castelfidardo", cap: "60022", lat: 43.4667, lon: 13.5500 },
  { nome: "Castelleone di Suasa", cap: "60010", lat: 43.6000, lon: 12.9833 },
  { nome: "Castelplanio", cap: "60031", lat: 43.4833, lon: 13.0833 },
  { nome: "Cerreto d'Esi", cap: "60043", lat: 43.3167, lon: 12.9833 },
  { nome: "Chiaravalle", cap: "60033", lat: 43.6000, lon: 13.3167 },
  { nome: "Corinaldo", cap: "60013", lat: 43.6500, lon: 13.0500 },
  { nome: "Cupramontana", cap: "60034", lat: 43.4500, lon: 13.1167 },
  { nome: "Fabriano", cap: "60044", lat: 43.3333, lon: 12.9000 },
  { nome: "Falconara Marittima", cap: "60015", lat: 43.6167, lon: 13.4000 },
  { nome: "Filottrano", cap: "60024", lat: 43.4333, lon: 13.3500 },
  { nome: "Genga", cap: "60040", lat: 43.4167, lon: 12.9333 },
  { nome: "Jesi", cap: "60035", lat: 43.5167, lon: 13.2333 },
  { nome: "Loreto", cap: "60025", lat: 43.4333, lon: 13.6000 },
  { nome: "Maiolati Spontini", cap: "60030", lat: 43.4833, lon: 13.1167 },
  { nome: "Mergo", cap: "60030", lat: 43.4667, lon: 13.0333 },
  { nome: "Monsano", cap: "60030", lat: 43.5667, lon: 13.2500 },
  { nome: "Montecarotto", cap: "60036", lat: 43.5167, lon: 13.0667 },
  { nome: "Montemarciano", cap: "60018", lat: 43.6333, lon: 13.3167 },
  { nome: "Monte Roberto", cap: "60030", lat: 43.4833, lon: 13.1333 },
  { nome: "Monte San Vito", cap: "60037", lat: 43.6000, lon: 13.2667 },
  { nome: "Morro d'Alba", cap: "60030", lat: 43.6000, lon: 13.2000 },
  { nome: "Numana", cap: "60026", lat: 43.5167, lon: 13.6167 },
  { nome: "Offagna", cap: "60020", lat: 43.5167, lon: 13.4333 },
  { nome: "Osimo", cap: "60027", lat: 43.4833, lon: 13.4833 },
  { nome: "Ostra", cap: "60010", lat: 43.6167, lon: 13.1500 },
  { nome: "Ostra Vetere", cap: "60010", lat: 43.6000, lon: 13.0500 },
  { nome: "Poggio San Marcello", cap: "60030", lat: 43.5167, lon: 13.0833 },
  { nome: "Polverigi", cap: "60020", lat: 43.5167, lon: 13.3833 },
  { nome: "Ripe", cap: "60010", lat: 43.6667, lon: 13.1000 },
  { nome: "Rosora", cap: "60030", lat: 43.4833, lon: 13.0667 },
  { nome: "San Marcello", cap: "60030", lat: 43.5667, lon: 13.2000 },
  { nome: "San Paolo di Jesi", cap: "60038", lat: 43.4500, lon: 13.1667 },
  { nome: "Santa Maria Nuova", cap: "60030", lat: 43.4833, lon: 13.3000 },
  { nome: "Sassoferrato", cap: "60041", lat: 43.4333, lon: 12.8500 },
  { nome: "Senigallia", cap: "60019", lat: 43.7167, lon: 13.2167 },
  { nome: "Serra de' Conti", cap: "60030", lat: 43.5333, lon: 13.0333 },
  { nome: "Serra San Quirico", cap: "60048", lat: 43.4500, lon: 13.0167 },
  { nome: "Sirolo", cap: "60020", lat: 43.5167, lon: 13.6167 },
  { nome: "Staffolo", cap: "60039", lat: 43.4333, lon: 13.1833 },
  { nome: "Trecastelli", cap: "60012", lat: 43.6667, lon: 13.0833 }
];

// Funzioni helper per la provincia di Ancona
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_ANCONA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_ANCONA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_ANCONA.map(citta => citta.nome);
};
