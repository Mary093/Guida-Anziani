// Città principali della provincia di Pistoia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PISTOIA: Citta[] = [
  { nome: "Pistoia", cap: "51100", lat: 43.9333, lon: 10.9167 },
  { nome: "Abetone Cutigliano", cap: "51021", lat: 44.1333, lon: 10.6667 },
  { nome: "Agliana", cap: "51031", lat: 43.9000, lon: 11.0000 },
  { nome: "Buggiano", cap: "51011", lat: 43.8667, lon: 10.7333 },
  { nome: "Chiesina Uzzanese", cap: "51013", lat: 43.8333, lon: 10.7167 },
  { nome: "Cutigliano", cap: "51024", lat: 44.1000, lon: 10.7500 },
  { nome: "Lamporecchio", cap: "51035", lat: 43.8167, lon: 10.9000 },
  { nome: "Larciano", cap: "51036", lat: 43.8167, lon: 10.8833 },
  { nome: "Marliana", cap: "51010", lat: 44.0333, lon: 10.7667 },
  { nome: "Massa e Cozzile", cap: "51010", lat: 43.9167, lon: 10.7500 },
  { nome: "Monsummano Terme", cap: "51015", lat: 43.8667, lon: 10.8167 },
  { nome: "Montale", cap: "51037", lat: 43.9333, lon: 11.0167 },
  { nome: "Montecatini-Terme", cap: "51016", lat: 43.8833, lon: 10.7667 },
  { nome: "Pescia", cap: "51017", lat: 43.9000, lon: 10.6833 },
  { nome: "Pieve a Nievole", cap: "51018", lat: 43.8667, lon: 10.8000 },
  { nome: "Pistoia", cap: "51100", lat: 43.9333, lon: 10.9167 },
  { nome: "Piteglio", cap: "51020", lat: 44.0167, lon: 10.7667 },
  { nome: "Ponte Buggianese", cap: "51019", lat: 43.8333, lon: 10.7500 },
  { nome: "Quarrata", cap: "51039", lat: 43.8500, lon: 10.9833 },
  { nome: "Sambuca Pistoiese", cap: "51020", lat: 44.1000, lon: 10.8833 },
  { nome: "San Marcello Piteglio", cap: "51028", lat: 44.0500, lon: 10.7833 },
  { nome: "Serravalle Pistoiese", cap: "51030", lat: 43.9000, lon: 10.8333 },
  { nome: "Uzzano", cap: "51010", lat: 43.9000, lon: 10.7000 }
];

// Funzioni helper per la provincia di Pistoia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PISTOIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PISTOIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PISTOIA.map(citta => citta.nome);
};
