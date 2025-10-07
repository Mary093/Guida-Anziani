// Città della provincia di Macerata
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_MACERATA: Citta[] = [
  { nome: "Macerata", cap: "62100", lat: 43.3000, lon: 13.4500 },
  { nome: "Apiro", cap: "62021", lat: 43.3833, lon: 13.1333 },
  { nome: "Appignano", cap: "62010", lat: 43.3667, lon: 13.3500 },
  { nome: "Belforte del Chienti", cap: "62020", lat: 43.1667, lon: 13.2333 },
  { nome: "Bolognola", cap: "62035", lat: 42.9833, lon: 13.2167 },
  { nome: "Caldarola", cap: "62020", lat: 43.1333, lon: 13.2167 },
  { nome: "Camerino", cap: "62032", lat: 43.1333, lon: 13.0667 },
  { nome: "Camporotondo di Fiastrone", cap: "62020", lat: 43.1333, lon: 13.2667 },
  { nome: "Castelraimondo", cap: "62022", lat: 43.2167, lon: 13.0500 },
  { nome: "Castelsantangelo sul Nera", cap: "62039", lat: 42.8833, lon: 13.1500 },
  { nome: "Cessapalombo", cap: "62020", lat: 43.1000, lon: 13.2500 },
  { nome: "Cingoli", cap: "62011", lat: 43.3667, lon: 13.2167 },
  { nome: "Civitanova Marche", cap: "62012", lat: 43.3000, lon: 13.7167 },
  { nome: "Colmurano", cap: "62020", lat: 43.1667, lon: 13.3500 },
  { nome: "Corridonia", cap: "62014", lat: 43.2500, lon: 13.5000 },
  { nome: "Esanatoglia", cap: "62024", lat: 43.2500, lon: 12.9500 },
  { nome: "Fiastra", cap: "62033", lat: 43.0333, lon: 13.1500 },
  { nome: "Fiuminata", cap: "62025", lat: 43.1833, lon: 12.9333 },
  { nome: "Gagliole", cap: "62020", lat: 43.2333, lon: 13.0667 },
  { nome: "Gualdo", cap: "62020", lat: 43.0667, lon: 13.3333 },
  { nome: "Loro Piceno", cap: "62020", lat: 43.1667, lon: 13.4167 },
  { nome: "Macerata", cap: "62100", lat: 43.3000, lon: 13.4500 },
  { nome: "Matelica", cap: "62024", lat: 43.2500, lon: 13.0167 },
  { nome: "Mogliano", cap: "62010", lat: 43.1833, lon: 13.4833 },
  { nome: "Monte Cavallo", cap: "62030", lat: 42.9833, lon: 13.0000 },
  { nome: "Montecosaro", cap: "62010", lat: 43.3167, lon: 13.6167 },
  { nome: "Montefano", cap: "62010", lat: 43.4167, lon: 13.4333 },
  { nome: "Montelupone", cap: "62010", lat: 43.3500, lon: 13.5667 },
  { nome: "Monte San Giusto", cap: "62015", lat: 43.2333, lon: 13.5833 },
  { nome: "Monte San Martino", cap: "62020", lat: 43.0333, lon: 13.4333 },
  { nome: "Morrovalle", cap: "62010", lat: 43.3167, lon: 13.5833 },
  { nome: "Muccia", cap: "62034", lat: 43.0833, lon: 13.0500 },
  { nome: "Penna San Giovanni", cap: "62020", lat: 43.0500, lon: 13.4167 },
  { nome: "Petriolo", cap: "62010", lat: 43.2167, lon: 13.4500 },
  { nome: "Pievebovigliana", cap: "62035", lat: 43.0667, lon: 13.0833 },
  { nome: "Pieve Torina", cap: "62036", lat: 43.0333, lon: 13.0500 },
  { nome: "Pioraco", cap: "62025", lat: 43.1833, lon: 12.9833 },
  { nome: "Poggio San Vicino", cap: "62020", lat: 43.3667, lon: 13.0833 },
  { nome: "Pollenza", cap: "62010", lat: 43.2667, lon: 13.3500 },
  { nome: "Porto Recanati", cap: "62017", lat: 43.4333, lon: 13.6667 },
  { nome: "Potenza Picena", cap: "62018", lat: 43.3667, lon: 13.6167 },
  { nome: "Recanati", cap: "62019", lat: 43.4000, lon: 13.5500 },
  { nome: "Ripe San Ginesio", cap: "62020", lat: 43.1333, lon: 13.3667 },
  { nome: "San Ginesio", cap: "62026", lat: 43.1000, lon: 13.3167 },
  { nome: "San Severino Marche", cap: "62027", lat: 43.2167, lon: 13.1833 },
  { nome: "Sant'Angelo in Pontano", cap: "62020", lat: 43.1000, lon: 13.4000 },
  { nome: "Sarnano", cap: "62028", lat: 43.0333, lon: 13.3000 },
  { nome: "Sefro", cap: "62020", lat: 43.1500, lon: 12.9500 },
  { nome: "Serrapetrona", cap: "62020", lat: 43.1833, lon: 13.1833 },
  { nome: "Serravalle di Chienti", cap: "62038", lat: 43.0667, lon: 12.9500 },
  { nome: "Tolentino", cap: "62029", lat: 43.2167, lon: 13.2833 },
  { nome: "Treia", cap: "62010", lat: 43.3167, lon: 13.3167 },
  { nome: "Urbisaglia", cap: "62010", lat: 43.2000, lon: 13.3667 },
  { nome: "Ussita", cap: "62039", lat: 42.9333, lon: 13.1333 },
  { nome: "Valfornace", cap: "62020", lat: 43.0333, lon: 13.0833 },
  { nome: "Visso", cap: "62039", lat: 42.9333, lon: 13.0833 }
];

// Funzioni helper per la provincia di Macerata
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_MACERATA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_MACERATA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_MACERATA.map(citta => citta.nome);
};
