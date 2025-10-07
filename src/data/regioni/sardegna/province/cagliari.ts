// Città principali della provincia di Cagliari
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_CAGLIARI: Citta[] = [
  { nome: "Cagliari", cap: "09100", lat: 39.2167, lon: 9.1167 },
  { nome: "Assemini", cap: "09032", lat: 39.2833, lon: 8.9833 },
  { nome: "Barrali", cap: "09040", lat: 39.4667, lon: 9.1000 },
  { nome: "Burcei", cap: "09040", lat: 39.3500, lon: 9.3667 },
  { nome: "Cagliari", cap: "09100", lat: 39.2167, lon: 9.1167 },
  { nome: "Capoterra", cap: "09012", lat: 39.1667, lon: 8.9667 },
  { nome: "Castiadas", cap: "09040", lat: 39.2333, lon: 9.5000 },
  { nome: "Decimomannu", cap: "09033", lat: 39.3167, lon: 8.9667 },
  { nome: "Decimoputzu", cap: "09010", lat: 39.3333, lon: 8.9167 },
  { nome: "Dolianova", cap: "09041", lat: 39.3667, lon: 9.1833 },
  { nome: "Domus de Maria", cap: "09010", lat: 38.9500, lon: 8.8667 },
  { nome: "Donori", cap: "09040", lat: 39.4333, lon: 9.1167 },
  { nome: "Elmas", cap: "09030", lat: 39.2667, lon: 9.0500 },
  { nome: "Escalaplano", cap: "09051", lat: 39.6167, lon: 9.3500 },
  { nome: "Escolca", cap: "09030", lat: 39.6167, lon: 9.1167 },
  { nome: "Esterzili", cap: "09052", lat: 39.7667, lon: 9.2833 },
  { nome: "Gergei", cap: "09040", lat: 39.7000, lon: 9.1000 },
  { nome: "Gesico", cap: "09040", lat: 39.6167, lon: 9.1000 },
  { nome: "Goni", cap: "09040", lat: 39.5333, lon: 9.2833 },
  { nome: "Gonnesa", cap: "09010", lat: 39.2667, lon: 8.4667 },
  { nome: "Gonnosfanadiga", cap: "09035", lat: 39.4833, lon: 8.6667 },
  { nome: "Guamaggiore", cap: "09040", lat: 39.5667, lon: 9.0667 },
  { nome: "Guasila", cap: "09040", lat: 39.5667, lon: 9.0500 },
  { nome: "Guspini", cap: "09036", lat: 39.5333, lon: 8.6333 },
  { nome: "Iglesias", cap: "09016", lat: 39.3167, lon: 8.5333 },
  { nome: "Isili", cap: "09056", lat: 39.7333, lon: 9.1000 },
  { nome: "Las Plassas", cap: "09020", lat: 39.6833, lon: 8.9833 },
  { nome: "Lunamatrona", cap: "09022", lat: 39.6500, lon: 8.9000 },
  { nome: "Mandas", cap: "09040", lat: 39.6500, lon: 9.1333 },
  { nome: "Maracalagonis", cap: "09040", lat: 39.2833, lon: 9.2333 },
  { nome: "Monastir", cap: "09023", lat: 39.3833, lon: 9.0500 },
  { nome: "Muravera", cap: "09043", lat: 39.4167, lon: 9.5667 },
  { nome: "Nuragus", cap: "09030", lat: 39.7667, lon: 9.0333 },
  { nome: "Nurallao", cap: "09030", lat: 39.7833, lon: 9.0167 },
  { nome: "Nuraminis", cap: "09024", lat: 39.4500, lon: 9.0167 },
  { nome: "Nurri", cap: "09030", lat: 39.7167, lon: 9.2333 },
  { nome: "Orroli", cap: "09030", lat: 39.6833, lon: 9.2500 },
  { nome: "Ortacesus", cap: "09040", lat: 39.5333, lon: 9.0833 },
  { nome: "Pabillonis", cap: "09030", lat: 39.6000, lon: 8.7167 },
  { nome: "Pauli Arbarei", cap: "09020", lat: 39.6667, lon: 8.9167 },
  { nome: "Perdaxius", cap: "09010", lat: 39.1500, lon: 8.6167 },
  { nome: "Pimentel", cap: "09020", lat: 39.4833, lon: 9.0667 },
  { nome: "Piscinas", cap: "09010", lat: 39.0667, lon: 8.6667 },
  { nome: "Portoscuso", cap: "09010", lat: 39.2000, lon: 8.3833 },
  { nome: "Sadali", cap: "09030", lat: 39.8167, lon: 9.2667 },
  { nome: "Samassi", cap: "09030", lat: 39.4833, lon: 8.9000 },
  { nome: "Samatzai", cap: "09020", lat: 39.4667, lon: 9.0333 },
  { nome: "San Basilio", cap: "09040", lat: 39.5333, lon: 9.2000 },
  { nome: "San Gavino Monreale", cap: "09037", lat: 39.5500, lon: 8.7833 },
  { nome: "San Giovanni Suergiu", cap: "09010", lat: 39.1000, lon: 8.5167 },
  { nome: "San Nicolò Gerrei", cap: "09040", lat: 39.5000, lon: 9.3000 },
  { nome: "San Sperate", cap: "09026", lat: 39.3500, lon: 9.0000 },
  { nome: "San Vito", cap: "09040", lat: 39.3833, lon: 9.5333 },
  { nome: "Sant'Andrea Frius", cap: "09040", lat: 39.4667, lon: 9.1667 },
  { nome: "Sant'Anna Arresi", cap: "09010", lat: 39.0000, lon: 8.6333 },
  { nome: "Sant'Antioco", cap: "09017", lat: 39.0667, lon: 8.4500 },
  { nome: "Sardara", cap: "09030", lat: 39.6167, lon: 8.8167 },
  { nome: "Segariu", cap: "09040", lat: 39.5667, lon: 8.9833 },
  { nome: "Selegas", cap: "09040", lat: 39.5667, lon: 9.1000 },
  { nome: "Senorbì", cap: "09040", lat: 39.5333, lon: 9.1333 },
  { nome: "Serdiana", cap: "09040", lat: 39.3667, lon: 9.1500 },
  { nome: "Serramanna", cap: "09038", lat: 39.4167, lon: 8.9167 },
  { nome: "Serrenti", cap: "09027", lat: 39.4167, lon: 8.9833 },
  { nome: "Serri", cap: "09030", lat: 39.7000, lon: 9.1500 },
  { nome: "Setzu", cap: "09029", lat: 39.7167, lon: 8.9333 },
  { nome: "Seui", cap: "09030", lat: 39.8333, lon: 9.3167 },
  { nome: "Seulo", cap: "09030", lat: 39.8667, lon: 9.2333 },
  { nome: "Siddi", cap: "09020", lat: 39.6667, lon: 8.8833 },
  { nome: "Siliqua", cap: "09010", lat: 39.3000, lon: 8.8000 },
  { nome: "Silius", cap: "09040", lat: 39.5167, lon: 9.2833 },
  { nome: "Siurgus Donigala", cap: "09040", lat: 39.6000, lon: 9.1833 },
  { nome: "Soleminis", cap: "09040", lat: 39.3500, lon: 9.1833 },
  { nome: "Suelli", cap: "09040", lat: 39.5667, lon: 9.1333 },
  { nome: "Teulada", cap: "09019", lat: 38.9667, lon: 8.7667 },
  { nome: "Tuili", cap: "09029", lat: 39.7167, lon: 8.9500 },
  { nome: "Turri", cap: "09020", lat: 39.7000, lon: 8.9167 },
  { nome: "Ussana", cap: "09020", lat: 39.4000, lon: 9.0667 },
  { nome: "Ussaramanna", cap: "09030", lat: 39.6833, lon: 8.9000 },
  { nome: "Vallermosa", cap: "09010", lat: 39.3500, lon: 8.8000 },
  { nome: "Villacidro", cap: "09039", lat: 39.4500, lon: 8.7333 },
  { nome: "Villamar", cap: "09020", lat: 39.6167, lon: 8.9500 },
  { nome: "Villamassargia", cap: "09010", lat: 39.2667, lon: 8.6333 },
  { nome: "Villanova Tulo", cap: "09030", lat: 39.7833, lon: 9.2167 },
  { nome: "Villanovaforru", cap: "09020", lat: 39.6333, lon: 8.8667 },
  { nome: "Villanovafranca", cap: "09020", lat: 39.6500, lon: 8.8667 },
  { nome: "Villaperuccio", cap: "09010", lat: 39.1167, lon: 8.6667 },
  { nome: "Villaputzu", cap: "09040", lat: 39.4333, lon: 9.5667 },
  { nome: "Villasalto", cap: "09040", lat: 39.4833, lon: 9.3833 },
  { nome: "Villasimius", cap: "09049", lat: 39.1333, lon: 9.5167 },
  { nome: "Villasor", cap: "09034", lat: 39.3833, lon: 8.9333 },
  { nome: "Villaspeciosa", cap: "09010", lat: 39.3167, lon: 8.9167 }
];

// Funzioni helper per la provincia di Cagliari
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_CAGLIARI.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_CAGLIARI.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_CAGLIARI.map(citta => citta.nome);
};
