// Città principali della provincia di Massa-Carrara
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_MASSA_CARRARA: Citta[] = [
  { nome: "Massa", cap: "54100", lat: 44.0167, lon: 10.1333 },
  { nome: "Aulla", cap: "54011", lat: 44.2000, lon: 9.9667 },
  { nome: "Bagnone", cap: "54021", lat: 44.3167, lon: 9.9833 },
  { nome: "Carrara", cap: "54033", lat: 44.0667, lon: 10.1000 },
  { nome: "Casola in Lunigiana", cap: "54014", lat: 44.2000, lon: 10.1833 },
  { nome: "Comano", cap: "54015", lat: 44.2833, lon: 10.1167 },
  { nome: "Filattiera", cap: "54023", lat: 44.3333, lon: 9.9333 },
  { nome: "Fivizzano", cap: "54013", lat: 44.2333, lon: 10.1167 },
  { nome: "Fosdinovo", cap: "54035", lat: 44.1333, lon: 10.0167 },
  { nome: "Licciana Nardi", cap: "54016", lat: 44.2667, lon: 10.0333 },
  { nome: "Massa", cap: "54100", lat: 44.0167, lon: 10.1333 },
  { nome: "Montignoso", cap: "54038", lat: 44.0167, lon: 10.1667 },
  { nome: "Mulazzo", cap: "54026", lat: 44.3167, lon: 9.8833 },
  { nome: "Podenzana", cap: "54010", lat: 44.2000, lon: 9.9500 },
  { nome: "Pontremoli", cap: "54027", lat: 44.3667, lon: 9.8833 },
  { nome: "Tresana", cap: "54012", lat: 44.2500, lon: 9.9167 },
  { nome: "Villafranca in Lunigiana", cap: "54028", lat: 44.3000, lon: 9.9500 },
  { nome: "Zeri", cap: "54029", lat: 44.3500, lon: 9.7667 }
];

// Funzioni helper per la provincia di Massa-Carrara
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_MASSA_CARRARA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_MASSA_CARRARA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_MASSA_CARRARA.map(citta => citta.nome);
};
