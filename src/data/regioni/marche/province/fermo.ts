// Città della provincia di Fermo
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_FERMO: Citta[] = [
  { nome: "Fermo", cap: "63900", lat: 43.1667, lon: 13.7167 },
  { nome: "Altidona", cap: "63824", lat: 43.1000, lon: 13.8000 },
  { nome: "Amandola", cap: "63857", lat: 42.9833, lon: 13.3500 },
  { nome: "Belmonte Piceno", cap: "63838", lat: 43.0833, lon: 13.5333 },
  { nome: "Campofilone", cap: "63828", lat: 43.0833, lon: 13.8167 },
  { nome: "Falerone", cap: "63837", lat: 43.1000, lon: 13.4667 },
  { nome: "Fermo", cap: "63900", lat: 43.1667, lon: 13.7167 },
  { nome: "Francavilla d'Ete", cap: "63816", lat: 43.2000, lon: 13.5833 },
  { nome: "Grottazzolina", cap: "63844", lat: 43.1167, lon: 13.6000 },
  { nome: "Lapedona", cap: "63823", lat: 43.1000, lon: 13.7667 },
  { nome: "Magliano di Tenna", cap: "63832", lat: 43.1333, lon: 13.5833 },
  { nome: "Massa Fermana", cap: "63834", lat: 43.1500, lon: 13.4667 },
  { nome: "Monsampietro Morico", cap: "63842", lat: 43.0667, lon: 13.5500 },
  { nome: "Montappone", cap: "63835", lat: 43.1167, lon: 13.4667 },
  { nome: "Montefalcone Appennino", cap: "63858", lat: 42.9833, lon: 13.4500 },
  { nome: "Montefortino", cap: "63858", lat: 42.9500, lon: 13.3500 },
  { nome: "Monte Giberto", cap: "63846", lat: 43.1000, lon: 13.6333 },
  { nome: "Montegiorgio", cap: "63833", lat: 43.1333, lon: 13.5333 },
  { nome: "Montegranaro", cap: "63812", lat: 43.2333, lon: 13.6333 },
  { nome: "Monteleone di Fermo", cap: "63841", lat: 43.0500, lon: 13.5333 },
  { nome: "Montelparo", cap: "63852", lat: 43.0167, lon: 13.5333 },
  { nome: "Monte Rinaldo", cap: "63852", lat: 43.0333, lon: 13.5833 },
  { nome: "Monterubbiano", cap: "63825", lat: 43.0833, lon: 13.7167 },
  { nome: "Monte San Pietrangeli", cap: "63815", lat: 43.1833, lon: 13.5667 },
  { nome: "Monte Urano", cap: "63813", lat: 43.2000, lon: 13.6833 },
  { nome: "Monte Vidon Combatte", cap: "63847", lat: 43.0500, lon: 13.6333 },
  { nome: "Monte Vidon Corrado", cap: "63836", lat: 43.1167, lon: 13.4833 },
  { nome: "Montottone", cap: "63843", lat: 43.0667, lon: 13.5833 },
  { nome: "Moresco", cap: "63826", lat: 43.0833, lon: 13.7333 },
  { nome: "Ortezzano", cap: "63851", lat: 43.0333, lon: 13.6000 },
  { nome: "Pedaso", cap: "63827", lat: 43.1000, lon: 13.8333 },
  { nome: "Petritoli", cap: "63848", lat: 43.0667, lon: 13.6667 },
  { nome: "Ponzano di Fermo", cap: "63845", lat: 43.1000, lon: 13.6667 },
  { nome: "Porto San Giorgio", cap: "63822", lat: 43.1833, lon: 13.8000 },
  { nome: "Porto Sant'Elpidio", cap: "63821", lat: 43.2500, lon: 13.7500 },
  { nome: "Rapagnano", cap: "63831", lat: 43.1500, lon: 13.6000 },
  { nome: "Santa Vittoria in Matenano", cap: "63854", lat: 43.0167, lon: 13.5000 },
  { nome: "Sant'Elpidio a Mare", cap: "63811", lat: 43.2333, lon: 13.6833 },
  { nome: "Servigliano", cap: "63839", lat: 43.0833, lon: 13.4833 },
  { nome: "Smerillo", cap: "63855", lat: 43.0000, lon: 13.4500 },
  { nome: "Torre San Patrizio", cap: "63814", lat: 43.1833, lon: 13.6167 }
];

// Funzioni helper per la provincia di Fermo
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_FERMO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_FERMO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_FERMO.map(citta => citta.nome);
};
