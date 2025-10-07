// Città della provincia di Matera
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_MATERA: Citta[] = [
  { nome: "Matera", cap: "75100", lat: 40.6667, lon: 16.6000 },
  { nome: "Pisticci", cap: "75015", lat: 40.3833, lon: 16.5500 },
  { nome: "Policoro", cap: "75025", lat: 40.2000, lon: 16.6667 },
  { nome: "Bernalda", cap: "75012", lat: 40.4167, lon: 16.6833 },
  { nome: "Montescaglioso", cap: "75024", lat: 40.5500, lon: 16.6667 },
  { nome: "Ferrandina", cap: "75013", lat: 40.5000, lon: 16.4500 },
  { nome: "Tricarico", cap: "75019", lat: 40.6167, lon: 16.1500 },
  { nome: "Irsina", cap: "75022", lat: 40.7500, lon: 16.2333 },
  { nome: "Grottole", cap: "75010", lat: 40.6000, lon: 16.3833 },
  { nome: "Miglionico", cap: "75010", lat: 40.5667, lon: 16.5000 },
  { nome: "Grassano", cap: "75014", lat: 40.6333, lon: 16.2833 },
  { nome: "Garaguso", cap: "75010", lat: 40.5500, lon: 16.2167 },
  { nome: "Calciano", cap: "75010", lat: 40.5833, lon: 16.1833 },
  { nome: "Craco", cap: "75010", lat: 40.3833, lon: 16.4333 },
  { nome: "Accettura", cap: "75011", lat: 40.4833, lon: 16.1500 },
  { nome: "Aliano", cap: "75010", lat: 40.3167, lon: 16.2333 },
  { nome: "Cirigliano", cap: "75010", lat: 40.4000, lon: 16.1667 },
  { nome: "Colobraro", cap: "75021", lat: 40.1833, lon: 16.4167 },
  { nome: "Gorgoglione", cap: "75010", lat: 40.4000, lon: 16.1500 },
  { nome: "Guardia Perticara", cap: "75010", lat: 40.3667, lon: 16.1000 },
  { nome: "Missanello", cap: "75010", lat: 40.2833, lon: 16.1667 },
  { nome: "Nova Siri", cap: "75020", lat: 40.1500, lon: 16.5333 },
  { nome: "Oliveto Lucano", cap: "75010", lat: 40.5333, lon: 16.1833 },
  { nome: "Pietrapertosa", cap: "75010", lat: 40.5167, lon: 16.0667 },
  { nome: "Pomarico", cap: "75016", lat: 40.5167, lon: 16.5500 },
  { nome: "Roccanova", cap: "75036", lat: 40.2167, lon: 16.2000 },
  { nome: "Rotondella", cap: "75026", lat: 40.1667, lon: 16.5167 },
  { nome: "San Chirico Nuovo", cap: "75010", lat: 40.6833, lon: 16.0833 },
  { nome: "San Chirico Raparo", cap: "75030", lat: 40.1833, lon: 16.0833 },
  { nome: "San Giorgio Lucano", cap: "75027", lat: 40.1000, lon: 16.3833 },
  { nome: "San Mauro Forte", cap: "75010", lat: 40.4833, lon: 16.2500 },
  { nome: "San Severino Lucano", cap: "75030", lat: 40.0167, lon: 16.1333 },
  { nome: "Sant'Arcangelo", cap: "75037", lat: 40.2500, lon: 16.2667 },
  { nome: "Stigliano", cap: "75018", lat: 40.4000, lon: 16.2333 },
  { nome: "Tursi", cap: "75028", lat: 40.2500, lon: 16.4667 },
  { nome: "Valsinni", cap: "75029", lat: 40.1667, lon: 16.4333 }
];

// Funzioni helper per la provincia di Matera
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_MATERA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_MATERA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_MATERA.map(citta => citta.nome);
};
