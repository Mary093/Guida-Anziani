// Città principali della provincia di Belluno
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_BELLUNO: Citta[] = [
  { nome: "Belluno", cap: "32100", lat: 46.1500, lon: 12.2167 },
  { nome: "Agordo", cap: "32021", lat: 46.2833, lon: 12.0333 },
  { nome: "Alano di Piave", cap: "32031", lat: 45.9000, lon: 11.9167 },
  { nome: "Alleghe", cap: "32022", lat: 46.4000, lon: 12.0167 },
  { nome: "Arsiè", cap: "32030", lat: 45.9833, lon: 11.7500 },
  { nome: "Auronzo di Cadore", cap: "32041", lat: 46.5500, lon: 12.4333 },
  { nome: "Belluno", cap: "32100", lat: 46.1500, lon: 12.2167 },
  { nome: "Borca di Cadore", cap: "32040", lat: 46.4333, lon: 12.2167 },
  { nome: "Calalzo di Cadore", cap: "32042", lat: 46.4500, lon: 12.3833 },
  { nome: "Cencenighe Agordino", cap: "32020", lat: 46.3500, lon: 11.9667 },
  { nome: "Cesiomaggiore", cap: "32030", lat: 46.0833, lon: 11.9833 },
  { nome: "Chies d'Alpago", cap: "32010", lat: 46.1667, lon: 12.4000 },
  { nome: "Cibiana di Cadore", cap: "32040", lat: 46.3833, lon: 12.2833 },
  { nome: "Colle Santa Lucia", cap: "32020", lat: 46.4500, lon: 12.0167 },
  { nome: "Comelico Superiore", cap: "32040", lat: 46.5833, lon: 12.5167 },
  { nome: "Cortina d'Ampezzo", cap: "32043", lat: 46.5333, lon: 12.1333 },
  { nome: "Danta di Cadore", cap: "32040", lat: 46.5667, lon: 12.5167 },
  { nome: "Domegge di Cadore", cap: "32040", lat: 46.4500, lon: 12.4167 },
  { nome: "Falcade", cap: "32020", lat: 46.3500, lon: 11.8667 },
  { nome: "Farra d'Alpago", cap: "32016", lat: 46.1167, lon: 12.3667 },
  { nome: "Feltre", cap: "32032", lat: 46.0167, lon: 11.9000 },
  { nome: "Fonzaso", cap: "32020", lat: 46.0167, lon: 11.8000 },
  { nome: "Gosaldo", cap: "32020", lat: 46.2167, lon: 11.9500 },
  { nome: "La Valle Agordina", cap: "32020", lat: 46.2667, lon: 12.0667 },
  { nome: "Lamón", cap: "32020", lat: 46.0500, lon: 11.7500 },
  { nome: "Lentiai", cap: "32020", lat: 46.0333, lon: 12.0167 },
  { nome: "Limana", cap: "32020", lat: 46.1000, lon: 12.1833 },
  { nome: "Livinallongo del Col di Lana", cap: "32020", lat: 46.4833, lon: 11.9500 },
  { nome: "Longarone", cap: "32013", lat: 46.2667, lon: 12.3000 },
  { nome: "Lorenzago di Cadore", cap: "32040", lat: 46.4833, lon: 12.4500 },
  { nome: "Lozzo di Cadore", cap: "32040", lat: 46.4833, lon: 12.4500 },
  { nome: "Mel", cap: "32026", lat: 46.0667, lon: 12.0833 },
  { nome: "Ospitale di Cadore", cap: "32010", lat: 46.3333, lon: 12.3167 },
  { nome: "Pedavena", cap: "32034", lat: 46.0333, lon: 11.8833 },
  { nome: "Perarolo di Cadore", cap: "32010", lat: 46.4000, lon: 12.3500 },
  { nome: "Pieve di Cadore", cap: "32044", lat: 46.4167, lon: 12.3667 },
  { nome: "Ponte nelle Alpi", cap: "32014", lat: 46.1833, lon: 12.2833 },
  { nome: "Puos d'Alpago", cap: "32015", lat: 46.1500, lon: 12.3667 },
  { nome: "Quero Vas", cap: "32020", lat: 45.9167, lon: 11.9333 },
  { nome: "Rivamonte Agordino", cap: "32020", lat: 46.2500, lon: 12.0167 },
  { nome: "Rocca Pietore", cap: "32020", lat: 46.4333, lon: 11.9833 },
  { nome: "San Gregorio nelle Alpi", cap: "32020", lat: 46.1000, lon: 12.0167 },
  { nome: "San Nicolò di Comelico", cap: "32040", lat: 46.5833, lon: 12.5167 },
  { nome: "San Pietro di Cadore", cap: "32040", lat: 46.5667, lon: 12.5833 },
  { nome: "San Tomaso Agordino", cap: "32020", lat: 46.3667, lon: 11.9833 },
  { nome: "San Vito di Cadore", cap: "32046", lat: 46.4500, lon: 12.2000 },
  { nome: "Santa Giustina", cap: "32035", lat: 46.0833, lon: 12.0500 },
  { nome: "Santo Stefano di Cadore", cap: "32045", lat: 46.5500, lon: 12.5500 },
  { nome: "San Zenon degli Ezzelini", cap: "31020", lat: 45.7833, lon: 11.8333 },
  { nome: "Sappada", cap: "33047", lat: 46.5667, lon: 12.6833 },
  { nome: "Sedico", cap: "32036", lat: 46.1167, lon: 12.1000 },
  { nome: "Selva di Cadore", cap: "32020", lat: 46.4500, lon: 12.0333 },
  { nome: "Seren del Grappa", cap: "32030", lat: 45.9833, lon: 11.8500 },
  { nome: "Sospirolo", cap: "32037", lat: 46.1333, lon: 12.0833 },
  { nome: "Soverzene", cap: "32010", lat: 46.2000, lon: 12.3000 },
  { nome: "Sovramonte", cap: "32030", lat: 46.0667, lon: 11.7833 },
  { nome: "Taibon Agordino", cap: "32027", lat: 46.3000, lon: 12.0167 },
  { nome: "Tambre", cap: "32010", lat: 46.1333, lon: 12.4167 },
  { nome: "Trichiana", cap: "32028", lat: 46.0667, lon: 12.1333 },
  { nome: "Vallada Agordina", cap: "32020", lat: 46.3667, lon: 11.9333 },
  { nome: "Valle di Cadore", cap: "32040", lat: 46.4167, lon: 12.3333 },
  { nome: "Vigo di Cadore", cap: "32040", lat: 46.5000, lon: 12.4667 },
  { nome: "Vodo Cadore", cap: "32040", lat: 46.4167, lon: 12.2500 },
  { nome: "Voltago Agordino", cap: "32020", lat: 46.2667, lon: 12.0000 },
  { nome: "Zoldo Alto", cap: "32010", lat: 46.3667, lon: 12.1333 },
  { nome: "Zoppè di Cadore", cap: "32010", lat: 46.3833, lon: 12.1667 }
];

// Funzioni helper per la provincia di Belluno
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_BELLUNO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_BELLUNO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_BELLUNO.map(citta => citta.nome);
};
