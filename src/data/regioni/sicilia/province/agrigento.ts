// Città principali della provincia di Agrigento
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_AGRIGENTO: Citta[] = [
  { nome: "Agrigento", cap: "92100", lat: 37.3167, lon: 13.5833 },
  { nome: "Alessandria della Rocca", cap: "92010", lat: 37.5667, lon: 13.4500 },
  { nome: "Aragona", cap: "92021", lat: 37.4000, lon: 13.6167 },
  { nome: "Bivona", cap: "92010", lat: 37.6167, lon: 13.4333 },
  { nome: "Burgio", cap: "92010", lat: 37.6000, lon: 13.2833 },
  { nome: "Calamonaci", cap: "92010", lat: 37.5167, lon: 13.2833 },
  { nome: "Caltabellotta", cap: "92010", lat: 37.5667, lon: 13.2167 },
  { nome: "Camastra", cap: "92020", lat: 37.2500, lon: 13.8000 },
  { nome: "Cammarata", cap: "92022", lat: 37.6333, lon: 13.6333 },
  { nome: "Campobello di Licata", cap: "92023", lat: 37.2500, lon: 13.9167 },
  { nome: "Canicattì", cap: "92024", lat: 37.3500, lon: 13.8500 },
  { nome: "Casteltermini", cap: "92025", lat: 37.5333, lon: 13.6500 },
  { nome: "Castrofilippo", cap: "92020", lat: 37.3500, lon: 13.7500 },
  { nome: "Cattolica Eraclea", cap: "92011", lat: 37.4333, lon: 13.3833 },
  { nome: "Cianciana", cap: "92010", lat: 37.5167, lon: 13.4333 },
  { nome: "Comitini", cap: "92020", lat: 37.4000, lon: 13.6500 },
  { nome: "Favara", cap: "92026", lat: 37.3167, lon: 13.6667 },
  { nome: "Grotte", cap: "92020", lat: 37.4000, lon: 13.7000 },
  { nome: "Joppolo Giancaxio", cap: "92010", lat: 37.3833, lon: 13.5500 },
  { nome: "Lampedusa e Linosa", cap: "92010", lat: 35.5000, lon: 12.6000 },
  { nome: "Licata", cap: "92027", lat: 37.1000, lon: 13.9333 },
  { nome: "Lucca Sicula", cap: "92010", lat: 37.5833, lon: 13.3000 },
  { nome: "Menfi", cap: "92013", lat: 37.6000, lon: 12.9667 },
  { nome: "Montallegro", cap: "92010", lat: 37.4000, lon: 13.3500 },
  { nome: "Montevago", cap: "92010", lat: 37.7000, lon: 12.9833 },
  { nome: "Naro", cap: "92028", lat: 37.3000, lon: 13.8000 },
  { nome: "Palma di Montechiaro", cap: "92020", lat: 37.2000, lon: 13.7667 },
  { nome: "Porto Empedocle", cap: "92014", lat: 37.2833, lon: 13.5167 },
  { nome: "Racalmuto", cap: "92020", lat: 37.4000, lon: 13.7333 },
  { nome: "Raffadali", cap: "92015", lat: 37.4000, lon: 13.5333 },
  { nome: "Ravanusa", cap: "92029", lat: 37.2667, lon: 13.9667 },
  { nome: "Realmonte", cap: "92010", lat: 37.3167, lon: 13.4667 },
  { nome: "Ribera", cap: "92016", lat: 37.5000, lon: 13.2667 },
  { nome: "Sambuca di Sicilia", cap: "92017", lat: 37.6500, lon: 13.1000 },
  { nome: "San Biagio Platani", cap: "92020", lat: 37.5000, lon: 13.5167 },
  { nome: "San Giovanni Gemini", cap: "92020", lat: 37.6333, lon: 13.6333 },
  { nome: "Santa Elisabetta", cap: "92020", lat: 37.4333, lon: 13.5500 },
  { nome: "Santa Margherita di Belice", cap: "92018", lat: 37.6833, lon: 13.0167 },
  { nome: "Sant'Angelo Muxaro", cap: "92020", lat: 37.4667, lon: 13.5500 },
  { nome: "Santo Stefano Quisquina", cap: "92020", lat: 37.6167, lon: 13.4833 },
  { nome: "Sciacca", cap: "92019", lat: 37.5000, lon: 13.0833 },
  { nome: "Siculiana", cap: "92010", lat: 37.3333, lon: 13.4167 },
  { nome: "Villafranca Sicula", cap: "92020", lat: 37.5833, lon: 13.2833 }
];

// Funzioni helper per la provincia di Agrigento
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_AGRIGENTO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_AGRIGENTO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_AGRIGENTO.map(citta => citta.nome);
};
