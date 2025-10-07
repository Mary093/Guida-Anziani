// Città della provincia di Rimini
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_RIMINI: Citta[] = [
  { nome: "Rimini", cap: "47900", lat: 44.0667, lon: 12.5667 },
  { nome: "Bellaria-Igea Marina", cap: "47814", lat: 44.1500, lon: 12.4500 },
  { nome: "Cattolica", cap: "47841", lat: 43.9500, lon: 12.7333 },
  { nome: "Coriano", cap: "47853", lat: 43.9667, lon: 12.6000 },
  { nome: "Gemmano", cap: "47855", lat: 43.9000, lon: 12.4833 },
  { nome: "Misano Adriatico", cap: "47843", lat: 43.9667, lon: 12.7000 },
  { nome: "Mondaino", cap: "47836", lat: 43.8500, lon: 12.6667 },
  { nome: "Montefiore Conca", cap: "47834", lat: 43.8833, lon: 12.6167 },
  { nome: "Montegridolfo", cap: "47837", lat: 43.8667, lon: 12.6833 },
  { nome: "Montescudo-Monte Colombo", cap: "47854", lat: 43.9167, lon: 12.5500 },
  { nome: "Morciano di Romagna", cap: "47833", lat: 43.9167, lon: 12.6500 },
  { nome: "Novafeltria", cap: "47863", lat: 43.9000, lon: 12.2833 },
  { nome: "Pennabilli", cap: "47864", lat: 43.8167, lon: 12.2667 },
  { nome: "Poggio Torriana", cap: "47824", lat: 43.9833, lon: 12.3833 },
  { nome: "Riccione", cap: "47838", lat: 44.0000, lon: 12.6500 },
  { nome: "Rimini", cap: "47900", lat: 44.0667, lon: 12.5667 },
  { nome: "Saludecio", cap: "47835", lat: 43.8667, lon: 12.6667 },
  { nome: "San Clemente", cap: "47832", lat: 43.9333, lon: 12.6167 },
  { nome: "San Giovanni in Marignano", cap: "47842", lat: 43.9333, lon: 12.7000 },
  { nome: "San Leo", cap: "47865", lat: 43.9000, lon: 12.3500 },
  { nome: "Sant'Agata Feltria", cap: "47866", lat: 43.8667, lon: 12.2000 },
  { nome: "Santarcangelo di Romagna", cap: "47822", lat: 44.0667, lon: 12.4500 },
  { nome: "Sassofeltrio", cap: "47869", lat: 43.8833, lon: 12.5167 },
  { nome: "Talamello", cap: "47867", lat: 43.9000, lon: 12.2833 },
  { nome: "Verucchio", cap: "47826", lat: 44.0000, lon: 12.4167 }
];

// Funzioni helper per la provincia di Rimini
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_RIMINI.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_RIMINI.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_RIMINI.map(citta => citta.nome);
};
