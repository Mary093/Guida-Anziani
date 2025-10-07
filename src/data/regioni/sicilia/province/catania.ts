// Città principali della provincia di Catania
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_CATANIA: Citta[] = [
  { nome: "Catania", cap: "95100", lat: 37.5000, lon: 15.0833 },
  { nome: "Aci Bonaccorsi", cap: "95020", lat: 37.6000, lon: 15.1167 },
  { nome: "Aci Castello", cap: "95021", lat: 37.5500, lon: 15.1500 },
  { nome: "Aci Catena", cap: "95022", lat: 37.6000, lon: 15.1333 },
  { nome: "Acireale", cap: "95024", lat: 37.6167, lon: 15.1667 },
  { nome: "Aci Sant'Antonio", cap: "95025", lat: 37.6000, lon: 15.1167 },
  { nome: "Adrano", cap: "95031", lat: 37.6667, lon: 14.8333 },
  { nome: "Belpasso", cap: "95032", lat: 37.5833, lon: 14.9833 },
  { nome: "Biancavilla", cap: "95033", lat: 37.6333, lon: 14.8667 },
  { nome: "Bronte", cap: "95034", lat: 37.7833, lon: 14.8333 },
  { nome: "Calatabiano", cap: "95011", lat: 37.8167, lon: 15.2167 },
  { nome: "Caltagirone", cap: "95041", lat: 37.2333, lon: 14.5167 },
  { nome: "Camporotondo Etneo", cap: "95040", lat: 37.5667, lon: 15.0000 },
  { nome: "Castel di Iudica", cap: "95040", lat: 37.5000, lon: 14.6500 },
  { nome: "Castiglione di Sicilia", cap: "95012", lat: 37.8833, lon: 15.1167 },
  { nome: "Catania", cap: "95100", lat: 37.5000, lon: 15.0833 },
  { nome: "Fiumefreddo di Sicilia", cap: "95013", lat: 37.8000, lon: 15.2000 },
  { nome: "Giarre", cap: "95014", lat: 37.7333, lon: 15.1833 },
  { nome: "Grammichele", cap: "95042", lat: 37.2167, lon: 14.6333 },
  { nome: "Gravina di Catania", cap: "95030", lat: 37.5667, lon: 15.0667 },
  { nome: "Licodia Eubea", cap: "95040", lat: 37.1500, lon: 14.7000 },
  { nome: "Linguaglossa", cap: "95015", lat: 37.8333, lon: 15.1333 },
  { nome: "Maletto", cap: "95035", lat: 37.8333, lon: 14.8667 },
  { nome: "Maniace", cap: "95030", lat: 37.8667, lon: 14.8000 },
  { nome: "Mascali", cap: "95016", lat: 37.7500, lon: 15.1833 },
  { nome: "Mascalucia", cap: "95030", lat: 37.5667, lon: 15.0500 },
  { nome: "Mazzarrone", cap: "95040", lat: 37.0833, lon: 14.5667 },
  { nome: "Militello in Val di Catania", cap: "95043", lat: 37.2667, lon: 14.7833 },
  { nome: "Milo", cap: "95010", lat: 37.7167, lon: 15.1167 },
  { nome: "Mineo", cap: "95044", lat: 37.2667, lon: 14.6833 },
  { nome: "Mirabella Imbaccari", cap: "95040", lat: 37.3167, lon: 14.6667 },
  { nome: "Misterbianco", cap: "95045", lat: 37.5167, lon: 15.0000 },
  { nome: "Motta Sant'Anastasia", cap: "95040", lat: 37.5000, lon: 14.9667 },
  { nome: "Nicolosi", cap: "95030", lat: 37.6167, lon: 15.0167 },
  { nome: "Palagonia", cap: "95046", lat: 37.3333, lon: 14.7500 },
  { nome: "Paternò", cap: "95047", lat: 37.5667, lon: 14.9000 },
  { nome: "Pedara", cap: "95030", lat: 37.6000, lon: 15.0667 },
  { nome: "Piedimonte Etneo", cap: "95017", lat: 37.8000, lon: 15.1833 },
  { nome: "Raddusa", cap: "95040", lat: 37.4667, lon: 14.5333 },
  { nome: "Ramacca", cap: "95040", lat: 37.3833, lon: 14.7000 },
  { nome: "Randazzo", cap: "95036", lat: 37.8667, lon: 14.9500 },
  { nome: "Riposto", cap: "95018", lat: 37.7167, lon: 15.2000 },
  { nome: "San Cono", cap: "95040", lat: 37.2833, lon: 14.3667 },
  { nome: "San Giovanni la Punta", cap: "95037", lat: 37.5833, lon: 15.1000 },
  { nome: "San Gregorio di Catania", cap: "95027", lat: 37.5667, lon: 15.1000 },
  { nome: "San Michele di Ganzaria", cap: "95040", lat: 37.2833, lon: 14.4167 },
  { nome: "San Pietro Clarenza", cap: "95030", lat: 37.5667, lon: 15.0167 },
  { nome: "Sant'Agata li Battiati", cap: "95030", lat: 37.5500, lon: 15.0833 },
  { nome: "Sant'Alfio", cap: "95010", lat: 37.7500, lon: 15.1333 },
  { nome: "Santa Maria di Licodia", cap: "95038", lat: 37.6167, lon: 14.9000 },
  { nome: "Santa Venerina", cap: "95010", lat: 37.6833, lon: 15.1333 },
  { nome: "Scordia", cap: "95048", lat: 37.3000, lon: 14.8333 },
  { nome: "Trecastagni", cap: "95039", lat: 37.6167, lon: 15.0833 },
  { nome: "Tremestieri Etneo", cap: "95030", lat: 37.5667, lon: 15.0667 },
  { nome: "Valverde", cap: "95028", lat: 37.5833, lon: 15.1167 },
  { nome: "Viagrande", cap: "95029", lat: 37.6167, lon: 15.1000 },
  { nome: "Vizzini", cap: "95049", lat: 37.1667, lon: 14.7500 },
  { nome: "Zafferana Etnea", cap: "95019", lat: 37.6833, lon: 15.1000 }
];

// Funzioni helper per la provincia di Catania
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_CATANIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_CATANIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_CATANIA.map(citta => citta.nome);
};
