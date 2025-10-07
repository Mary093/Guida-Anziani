import { CITTA_BOLZANO, getCittaByName as getCittaByNameBolzano, getCittaByCap as getCittaByCapBolzano, getAllCittaNames as getAllCittaNamesBolzano } from './bolzano';
import { CITTA_TRENTO, getCittaByName as getCittaByNameTrento, getCittaByCap as getCittaByCapTrento, getAllCittaNames as getAllCittaNamesTrento } from './trento';

// Aggrega tutte le città del Trentino Alto Adige
const ALL_CITTA = [
  ...CITTA_BOLZANO,
  ...CITTA_TRENTO
];

// Mappa delle province con le loro città
const PROVINCE_CITTA = {
  'Bolzano': CITTA_BOLZANO,
  'Trento': CITTA_TRENTO
};

// Ottieni tutte le province disponibili
export const getProvinceDisponibili = (): string[] => {
  return Object.keys(PROVINCE_CITTA);
};

// Ottieni le città per una provincia specifica
export const getCittaByProvincia = (provincia: string): string[] => {
  const citta = PROVINCE_CITTA[provincia as keyof typeof PROVINCE_CITTA];
  return citta ? citta.map(c => c.nome) : [];
};

// Ottieni le coordinate di una città
export const getCoordinateCitta = (nomeCitta: string): { lat: number; lon: number } | null => {
  const citta = ALL_CITTA.find(c => c.nome.toLowerCase() === nomeCitta.toLowerCase());
  return citta ? { lat: citta.lat, lon: citta.lon } : null;
};

// Funzioni helper per provincia specifica
export const getCittaByName = (nome: string, provincia?: string): any => {
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'bolzano':
        return getCittaByNameBolzano(nome);
      case 'trento':
        return getCittaByNameTrento(nome);
      default:
        return null;
    }
  }
  
  // Se non specificata la provincia, cerca in tutte
  return ALL_CITTA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string, provincia?: string): any => {
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'bolzano':
        return getCittaByCapBolzano(cap);
      case 'trento':
        return getCittaByCapTrento(cap);
      default:
        return null;
    }
  }
  
  // Se non specificata la provincia, cerca in tutte
  return ALL_CITTA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (provincia?: string): string[] => {
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'bolzano':
        return getAllCittaNamesBolzano();
      case 'trento':
        return getAllCittaNamesTrento();
      default:
        return [];
    }
  }
  
  // Se non specificata la provincia, restituisci tutte
  return ALL_CITTA.map(citta => citta.nome);
};
