// Città principali della provincia di Perugia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PERUGIA: Citta[] = [
  { nome: "Perugia", cap: "06100", lat: 43.1167, lon: 12.3833 },
  { nome: "Assisi", cap: "06081", lat: 43.0667, lon: 12.6167 },
  { nome: "Bastia Umbra", cap: "06083", lat: 43.0667, lon: 12.5500 },
  { nome: "Bettona", cap: "06084", lat: 43.0167, lon: 12.4833 },
  { nome: "Bevagna", cap: "06031", lat: 42.9333, lon: 12.6167 },
  { nome: "Campello sul Clitunno", cap: "06042", lat: 42.8167, lon: 12.7667 },
  { nome: "Cannara", cap: "06033", lat: 42.9833, lon: 12.5833 },
  { nome: "Cascia", cap: "06043", lat: 42.7167, lon: 13.0167 },
  { nome: "Castel Ritaldi", cap: "06044", lat: 42.8167, lon: 12.6667 },
  { nome: "Castiglione del Lago", cap: "06061", lat: 43.1167, lon: 12.0500 },
  { nome: "Cerreto di Spoleto", cap: "06040", lat: 42.8167, lon: 12.9167 },
  { nome: "Citerna", cap: "06010", lat: 43.5000, lon: 12.1167 },
  { nome: "Città della Pieve", cap: "06062", lat: 42.9500, lon: 12.0000 },
  { nome: "Città di Castello", cap: "06012", lat: 43.4500, lon: 12.2333 },
  { nome: "Collazzone", cap: "06050", lat: 42.9000, lon: 12.4333 },
  { nome: "Corciano", cap: "06073", lat: 43.1333, lon: 12.2833 },
  { nome: "Costacciaro", cap: "06021", lat: 43.3500, lon: 12.7167 },
  { nome: "Deruta", cap: "06053", lat: 42.9833, lon: 12.4167 },
  { nome: "Foligno", cap: "06034", lat: 42.9500, lon: 12.7000 },
  { nome: "Fossato di Vico", cap: "06022", lat: 43.3000, lon: 12.7667 },
  { nome: "Fratta Todina", cap: "06054", lat: 42.8667, lon: 12.3667 },
  { nome: "Giano dell'Umbria", cap: "06030", lat: 42.8333, lon: 12.5833 },
  { nome: "Gualdo Cattaneo", cap: "06035", lat: 42.9167, lon: 12.5500 },
  { nome: "Gualdo Tadino", cap: "06023", lat: 43.2333, lon: 12.7833 },
  { nome: "Gubbio", cap: "06024", lat: 43.3500, lon: 12.5667 },
  { nome: "Lisciano Niccone", cap: "06060", lat: 43.2500, lon: 12.1500 },
  { nome: "Magione", cap: "06063", lat: 43.1333, lon: 12.2000 },
  { nome: "Marsciano", cap: "06055", lat: 42.9167, lon: 12.3333 },
  { nome: "Massa Martana", cap: "06056", lat: 42.7667, lon: 12.5167 },
  { nome: "Monte Castello di Vibio", cap: "06057", lat: 42.8333, lon: 12.3500 },
  { nome: "Montefalco", cap: "06036", lat: 42.8833, lon: 12.6500 },
  { nome: "Monteleone di Spoleto", cap: "06045", lat: 42.6500, lon: 12.9500 },
  { nome: "Monte Santa Maria Tiberina", cap: "06010", lat: 43.4333, lon: 12.1667 },
  { nome: "Montone", cap: "06014", lat: 43.3667, lon: 12.3167 },
  { nome: "Nocera Umbra", cap: "06025", lat: 43.1167, lon: 12.7833 },
  { nome: "Norcia", cap: "06046", lat: 42.7833, lon: 13.1000 },
  { nome: "Paciano", cap: "06060", lat: 43.0167, lon: 12.0667 },
  { nome: "Panicale", cap: "06064", lat: 43.0333, lon: 12.1000 },
  { nome: "Passignano sul Trasimeno", cap: "06065", lat: 43.1833, lon: 12.1333 },
  { nome: "Perugia", cap: "06100", lat: 43.1167, lon: 12.3833 },
  { nome: "Piegaro", cap: "06066", lat: 42.9667, lon: 12.0833 },
  { nome: "Pietralunga", cap: "06020", lat: 43.4500, lon: 12.4333 },
  { nome: "Poggiodomo", cap: "06040", lat: 42.7167, lon: 12.9333 },
  { nome: "Preci", cap: "06047", lat: 42.8833, lon: 13.0333 },
  { nome: "San Giustino", cap: "06016", lat: 43.5500, lon: 12.1833 },
  { nome: "Sant'Anatolia di Narco", cap: "06040", lat: 42.7333, lon: 12.8333 },
  { nome: "Scheggia e Pascelupo", cap: "06027", lat: 43.4000, lon: 12.6667 },
  { nome: "Scheggino", cap: "06040", lat: 42.7167, lon: 12.8333 },
  { nome: "Sellano", cap: "06030", lat: 42.8833, lon: 12.9167 },
  { nome: "Sigillo", cap: "06028", lat: 43.3333, lon: 12.7333 },
  { nome: "Spello", cap: "06038", lat: 42.9833, lon: 12.6667 },
  { nome: "Spoleto", cap: "06049", lat: 42.7333, lon: 12.7333 },
  { nome: "Todi", cap: "06059", lat: 42.7833, lon: 12.4167 },
  { nome: "Torgiano", cap: "06089", lat: 43.0167, lon: 12.4333 },
  { nome: "Trevi", cap: "06039", lat: 42.8667, lon: 12.7500 },
  { nome: "Tuoro sul Trasimeno", cap: "06069", lat: 43.2000, lon: 12.0667 },
  { nome: "Umbertide", cap: "06019", lat: 43.3000, lon: 12.3333 },
  { nome: "Valfabbrica", cap: "06029", lat: 43.1667, lon: 12.6000 },
  { nome: "Vallo di Nera", cap: "06040", lat: 42.7500, lon: 12.8667 },
  { nome: "Valtopina", cap: "06030", lat: 43.0500, lon: 12.7500 }
];

// Funzioni helper per la provincia di Perugia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PERUGIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PERUGIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PERUGIA.map(citta => citta.nome);
};
