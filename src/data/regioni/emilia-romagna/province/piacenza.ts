// Città della provincia di Piacenza
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PIACENZA: Citta[] = [
  { nome: "Piacenza", cap: "29100", lat: 45.0500, lon: 9.7000 },
  { nome: "Agazzano", cap: "29010", lat: 44.9500, lon: 9.5167 },
  { nome: "Alseno", cap: "29010", lat: 44.9000, lon: 9.9667 },
  { nome: "Besenzone", cap: "29010", lat: 44.9833, lon: 9.8500 },
  { nome: "Bettola", cap: "29021", lat: 44.7833, lon: 9.6000 },
  { nome: "Bobbio", cap: "29022", lat: 44.7667, lon: 9.3833 },
  { nome: "Borgonovo Val Tidone", cap: "29011", lat: 45.0167, lon: 9.4333 },
  { nome: "Cadeo", cap: "29010", lat: 45.0167, lon: 9.8333 },
  { nome: "Calendasco", cap: "29010", lat: 45.0833, lon: 9.6000 },
  { nome: "Caminata", cap: "29010", lat: 44.9000, lon: 9.3167 },
  { nome: "Caorso", cap: "29012", lat: 45.0500, lon: 9.8667 },
  { nome: "Carpaneto Piacentino", cap: "29013", lat: 44.9167, lon: 9.7833 },
  { nome: "Castell'Arquato", cap: "29014", lat: 44.8500, lon: 9.8667 },
  { nome: "Castel San Giovanni", cap: "29015", lat: 45.0667, lon: 9.4333 },
  { nome: "Castelvetro Piacentino", cap: "29010", lat: 45.1000, lon: 9.9833 },
  { nome: "Cerignale", cap: "29020", lat: 44.6667, lon: 9.3500 },
  { nome: "Coli", cap: "29020", lat: 44.7500, lon: 9.4167 },
  { nome: "Corte Brugnatella", cap: "29020", lat: 44.7167, lon: 9.4333 },
  { nome: "Cortemaggiore", cap: "29016", lat: 45.0000, lon: 9.9333 },
  { nome: "Farini", cap: "29023", lat: 44.7167, lon: 9.5667 },
  { nome: "Ferriere", cap: "29024", lat: 44.6500, lon: 9.5000 },
  { nome: "Fiorenzuola d'Arda", cap: "29017", lat: 44.9167, lon: 9.9167 },
  { nome: "Gazzola", cap: "29010", lat: 44.9500, lon: 9.5500 },
  { nome: "Gossolengo", cap: "29020", lat: 45.0000, lon: 9.6167 },
  { nome: "Gragnano Trebbiense", cap: "29010", lat: 45.0167, lon: 9.5667 },
  { nome: "Gropparello", cap: "29025", lat: 44.8333, lon: 9.7333 },
  { nome: "Lugagnano Val d'Arda", cap: "29018", lat: 44.8167, lon: 9.8333 },
  { nome: "Monticelli d'Ongina", cap: "29010", lat: 45.0833, lon: 9.9333 },
  { nome: "Morfasso", cap: "29020", lat: 44.7167, lon: 9.7000 },
  { nome: "Nibbiano", cap: "29010", lat: 44.9000, lon: 9.3333 },
  { nome: "Ottone", cap: "29026", lat: 44.6167, lon: 9.3333 },
  { nome: "Pecorara", cap: "29010", lat: 44.8667, lon: 9.3833 },
  { nome: "Piacenza", cap: "29100", lat: 45.0500, lon: 9.7000 },
  { nome: "Pianello Val Tidone", cap: "29010", lat: 44.9500, lon: 9.4000 },
  { nome: "Piozzano", cap: "29010", lat: 44.9167, lon: 9.5000 },
  { nome: "Podenzano", cap: "29027", lat: 44.9500, lon: 9.6833 },
  { nome: "Ponte dell'Olio", cap: "29028", lat: 44.8667, lon: 9.6333 },
  { nome: "Pontenure", cap: "29010", lat: 45.0000, lon: 9.7833 },
  { nome: "Rivergaro", cap: "29029", lat: 44.9167, lon: 9.6000 },
  { nome: "Rottofreno", cap: "29010", lat: 45.0500, lon: 9.5500 },
  { nome: "San Giorgio Piacentino", cap: "29019", lat: 44.9500, lon: 9.7333 },
  { nome: "San Pietro in Cerro", cap: "29010", lat: 45.0167, lon: 9.9500 },
  { nome: "Sarmato", cap: "29010", lat: 45.0667, lon: 9.4833 },
  { nome: "Travo", cap: "29020", lat: 44.8667, lon: 9.5500 },
  { nome: "Vernasca", cap: "29010", lat: 44.8000, lon: 9.8333 },
  { nome: "Vigolzone", cap: "29020", lat: 44.9167, lon: 9.6667 },
  { nome: "Villanova sull'Arda", cap: "29010", lat: 45.0167, lon: 9.9833 },
  { nome: "Zerba", cap: "29020", lat: 44.6667, lon: 9.2833 },
  { nome: "Ziano Piacentino", cap: "29010", lat: 44.8333, lon: 9.4000 }
];

// Funzioni helper per la provincia di Piacenza
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PIACENZA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PIACENZA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PIACENZA.map(citta => citta.nome);
};
