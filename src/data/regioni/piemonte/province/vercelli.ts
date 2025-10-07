// Città principali della provincia di Vercelli
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_VERCELLI: Citta[] = [
  { nome: "Vercelli", cap: "13100", lat: 45.3167, lon: 8.4167 },
  { nome: "Alagna Valsesia", cap: "13021", lat: 45.8500, lon: 7.9333 },
  { nome: "Albano Vercellese", cap: "13030", lat: 45.4167, lon: 8.3833 },
  { nome: "Alice Castello", cap: "13040", lat: 45.3667, lon: 8.0833 },
  { nome: "Arborio", cap: "13031", lat: 45.5000, lon: 8.3833 },
  { nome: "Asigliano Vercellese", cap: "13032", lat: 45.2667, lon: 8.4167 },
  { nome: "Balmuccia", cap: "13020", lat: 45.8167, lon: 8.1333 },
  { nome: "Balocco", cap: "13040", lat: 45.4500, lon: 8.2833 },
  { nome: "Bianzè", cap: "13041", lat: 45.3000, lon: 8.1167 },
  { nome: "Boccioleto", cap: "13022", lat: 45.8333, lon: 8.1167 },
  { nome: "Borgo d'Ale", cap: "13040", lat: 45.3500, lon: 8.0500 },
  { nome: "Borgosesia", cap: "13011", lat: 45.7167, lon: 8.2667 },
  { nome: "Borgo Vercelli", cap: "13012", lat: 45.3500, lon: 8.4667 },
  { nome: "Buronzo", cap: "13040", lat: 45.4833, lon: 8.2667 },
  { nome: "Campertogno", cap: "13023", lat: 45.8000, lon: 8.0333 },
  { nome: "Carcoforo", cap: "13026", lat: 45.9000, lon: 8.0500 },
  { nome: "Caresana", cap: "13010", lat: 45.2167, lon: 8.5000 },
  { nome: "Caresanablot", cap: "13030", lat: 45.3500, lon: 8.3833 },
  { nome: "Carisio", cap: "13040", lat: 45.4000, lon: 8.2000 },
  { nome: "Casanova Elvo", cap: "13030", lat: 45.4000, lon: 8.3000 },
  { nome: "Cellio con Breia", cap: "13024", lat: 45.7667, lon: 8.3167 },
  { nome: "Cervatto", cap: "13025", lat: 45.8667, lon: 8.1667 },
  { nome: "Cigliano", cap: "13043", lat: 45.3000, lon: 8.0167 },
  { nome: "Civiasco", cap: "13010", lat: 45.8000, lon: 8.3000 },
  { nome: "Collobiano", cap: "13030", lat: 45.3833, lon: 8.3500 },
  { nome: "Costanzana", cap: "13033", lat: 45.2333, lon: 8.3667 },
  { nome: "Cravagliana", cap: "13020", lat: 45.8500, lon: 8.2000 },
  { nome: "Crescentino", cap: "13044", lat: 45.1833, lon: 8.1000 },
  { nome: "Crova", cap: "13040", lat: 45.3333, lon: 8.2000 },
  { nome: "Desana", cap: "13034", lat: 45.2667, lon: 8.3500 },
  { nome: "Fobello", cap: "13025", lat: 45.8833, lon: 8.1667 },
  { nome: "Fontanetto Po", cap: "13040", lat: 45.2000, lon: 8.1833 },
  { nome: "Formigliana", cap: "13030", lat: 45.4333, lon: 8.3000 },
  { nome: "Gattinara", cap: "13045", lat: 45.6167, lon: 8.3667 },
  { nome: "Ghislarengo", cap: "13030", lat: 45.5000, lon: 8.3833 },
  { nome: "Greggio", cap: "13030", lat: 45.4500, lon: 8.3833 },
  { nome: "Guardabosone", cap: "13010", lat: 45.7000, lon: 8.2500 },
  { nome: "Lamporo", cap: "13040", lat: 45.2333, lon: 8.1000 },
  { nome: "Lenta", cap: "13035", lat: 45.5500, lon: 8.3833 },
  { nome: "Lignana", cap: "13034", lat: 45.2833, lon: 8.3500 },
  { nome: "Livorno Ferraris", cap: "13046", lat: 45.2833, lon: 8.0833 },
  { nome: "Lozzolo", cap: "13045", lat: 45.6167, lon: 8.3167 },
  { nome: "Mollia", cap: "13023", lat: 45.8167, lon: 8.0333 },
  { nome: "Moncrivello", cap: "13040", lat: 45.3333, lon: 7.9833 },
  { nome: "Motta de' Conti", cap: "13010", lat: 45.1833, lon: 8.5167 },
  { nome: "Olcenengo", cap: "13047", lat: 45.3667, lon: 8.3167 },
  { nome: "Oldenico", cap: "13030", lat: 45.4000, lon: 8.3833 },
  { nome: "Palazzolo Vercellese", cap: "13040", lat: 45.1833, lon: 8.2333 },
  { nome: "Pertengo", cap: "13030", lat: 45.2333, lon: 8.4167 },
  { nome: "Pezzana", cap: "13010", lat: 45.2667, lon: 8.4833 },
  { nome: "Pila", cap: "13020", lat: 45.8167, lon: 8.1000 },
  { nome: "Piode", cap: "13020", lat: 45.7667, lon: 8.0500 },
  { nome: "Postua", cap: "13010", lat: 45.7167, lon: 8.2333 },
  { nome: "Prarolo", cap: "13012", lat: 45.2833, lon: 8.4667 },
  { nome: "Quarona", cap: "13017", lat: 45.7500, lon: 8.2667 },
  { nome: "Quinto Vercellese", cap: "13030", lat: 45.3833, lon: 8.3667 },
  { nome: "Rassa", cap: "13020", lat: 45.7667, lon: 8.0167 },
  { nome: "Rimella", cap: "13020", lat: 45.9000, lon: 8.1833 },
  { nome: "Rive", cap: "13030", lat: 45.2167, lon: 8.4167 },
  { nome: "Roasio", cap: "13060", lat: 45.6000, lon: 8.2833 },
  { nome: "Ronsecco", cap: "13036", lat: 45.4167, lon: 8.2833 },
  { nome: "Rossa", cap: "13020", lat: 45.8333, lon: 8.1167 },
  { nome: "Rovasenda", cap: "13040", lat: 45.5333, lon: 8.3167 },
  { nome: "Salasco", cap: "13040", lat: 45.3167, lon: 8.2667 },
  { nome: "Sali Vercellese", cap: "13040", lat: 45.3167, lon: 8.3333 },
  { nome: "Saluggia", cap: "13040", lat: 45.2333, lon: 8.0167 },
  { nome: "San Germano Vercellese", cap: "13047", lat: 45.3500, lon: 8.2500 },
  { nome: "Santhià", cap: "13048", lat: 45.3667, lon: 8.1667 },
  { nome: "Scopa", cap: "13027", lat: 45.7833, lon: 8.1167 },
  { nome: "Scopello", cap: "13028", lat: 45.7667, lon: 8.1000 },
  { nome: "Serravalle Sesia", cap: "13037", lat: 45.6833, lon: 8.3167 },
  { nome: "Stroppiana", cap: "13010", lat: 45.2333, lon: 8.4500 },
  { nome: "Tricerro", cap: "13038", lat: 45.2333, lon: 8.3333 },
  { nome: "Trino", cap: "13039", lat: 45.2000, lon: 8.3000 },
  { nome: "Tronzano Vercellese", cap: "13049", lat: 45.3500, lon: 8.1667 },
  { nome: "Valduggia", cap: "13018", lat: 45.7167, lon: 8.3333 },
  { nome: "Varallo", cap: "13019", lat: 45.8167, lon: 8.2500 },
  { nome: "Vercelli", cap: "13100", lat: 45.3167, lon: 8.4167 },
  { nome: "Villarboit", cap: "13030", lat: 45.4333, lon: 8.3333 },
  { nome: "Villata", cap: "13010", lat: 45.2167, lon: 8.4333 },
  { nome: "Vocca", cap: "13020", lat: 45.8333, lon: 8.2000 }
];

// Funzioni helper per la provincia di Vercelli
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_VERCELLI.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_VERCELLI.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_VERCELLI.map(citta => citta.nome);
};
