// Città della provincia di Vibo Valentia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_VIBO_VALENTIA: Citta[] = [
  { nome: "Vibo Valentia", cap: "89900", lat: 38.6667, lon: 16.1000 },
  { nome: "Pizzo", cap: "89812", lat: 38.7333, lon: 16.1667 },
  { nome: "Tropea", cap: "89861", lat: 38.6833, lon: 15.9000 },
  { nome: "Mileto", cap: "89852", lat: 38.6000, lon: 16.0667 },
  { nome: "Filadelfia", cap: "89814", lat: 38.7833, lon: 16.2833 },
  { nome: "Francica", cap: "89851", lat: 38.6167, lon: 16.1000 },
  { nome: "Gerocarne", cap: "89831", lat: 38.6000, lon: 16.2167 },
  { nome: "Jonadi", cap: "89851", lat: 38.6333, lon: 16.0667 },
  { nome: "Joppolo", cap: "89863", lat: 38.5833, lon: 15.9000 },
  { nome: "Limbadi", cap: "89844", lat: 38.5667, lon: 15.9667 },
  { nome: "Maierato", cap: "89843", lat: 38.7000, lon: 16.1833 },
  { nome: "Mileto", cap: "89852", lat: 38.6000, lon: 16.0667 },
  { nome: "Mongiana", cap: "89823", lat: 38.5167, lon: 16.3167 },
  { nome: "Monterosso Calabro", cap: "89819", lat: 38.7167, lon: 16.2833 },
  { nome: "Nardodipace", cap: "89824", lat: 38.4667, lon: 16.3333 },
  { nome: "Nicotera", cap: "89844", lat: 38.5500, lon: 15.9333 },
  { nome: "Parghelia", cap: "89861", lat: 38.6833, lon: 15.9167 },
  { nome: "Pizzo", cap: "89812", lat: 38.7333, lon: 16.1667 },
  { nome: "Pizzoni", cap: "89834", lat: 38.6167, lon: 16.2500 },
  { nome: "Polia", cap: "89813", lat: 38.7500, lon: 16.3167 },
  { nome: "Ricadi", cap: "89866", lat: 38.6167, lon: 15.8667 },
  { nome: "Rombiolo", cap: "89841", lat: 38.6000, lon: 16.0000 },
  { nome: "San Calogero", cap: "89842", lat: 38.5667, lon: 16.0167 },
  { nome: "San Costantino Calabro", cap: "89851", lat: 38.6333, lon: 16.0833 },
  { nome: "San Gregorio d'Ippona", cap: "89853", lat: 38.6500, lon: 16.1000 },
  { nome: "San Nicola da Crissa", cap: "89821", lat: 38.6667, lon: 16.2833 },
  { nome: "Sant'Onofrio", cap: "89843", lat: 38.7000, lon: 16.1500 },
  { nome: "Serra San Bruno", cap: "89822", lat: 38.5667, lon: 16.3333 },
  { nome: "Simbario", cap: "89822", lat: 38.6000, lon: 16.3333 },
  { nome: "Sorianello", cap: "89831", lat: 38.6000, lon: 16.2167 },
  { nome: "Soriano Calabro", cap: "89831", lat: 38.6000, lon: 16.2167 },
  { nome: "Spadola", cap: "89822", lat: 38.6000, lon: 16.3333 },
  { nome: "Spilinga", cap: "89864", lat: 38.6167, lon: 15.9000 },
  { nome: "Stefanaconi", cap: "89843", lat: 38.6833, lon: 16.1333 },
  { nome: "Tropea", cap: "89861", lat: 38.6833, lon: 15.9000 },
  { nome: "Vallelonga", cap: "89821", lat: 38.6500, lon: 16.3000 },
  { nome: "Vazzano", cap: "89834", lat: 38.6333, lon: 16.2500 },
  { nome: "Vibo Valentia", cap: "89900", lat: 38.6667, lon: 16.1000 },
  { nome: "Zaccanopoli", cap: "89867", lat: 38.6667, lon: 15.9167 },
  { nome: "Zambrone", cap: "89868", lat: 38.7000, lon: 15.9833 },
  { nome: "Zungri", cap: "89867", lat: 38.6500, lon: 15.9833 }
];

// Funzioni helper per la provincia di Vibo Valentia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_VIBO_VALENTIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_VIBO_VALENTIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_VIBO_VALENTIA.map(citta => citta.nome);
};
