import { CITTA_PERUGIA, getCittaByName as getCittaByNamePerugia, getCittaByCap as getCittaByCapPerugia, getAllCittaNames as getAllCittaNamesPerugia } from './perugia';
import { CITTA_TERNI, getCittaByName as getCittaByNameTerni, getCittaByCap as getCittaByCapTerni, getAllCittaNames as getAllCittaNamesTerni } from './terni';

// Aggrega tutte le città dell'Umbria
const ALL_CITTA = [
  ...CITTA_PERUGIA,
  ...CITTA_TERNI
];

// Mappa delle province con le loro città
const PROVINCE_CITTA = {
  'Perugia': CITTA_PERUGIA,
  'Terni': CITTA_TERNI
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
      case 'perugia':
        return getCittaByNamePerugia(nome);
      case 'terni':
        return getCittaByNameTerni(nome);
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
      case 'perugia':
        return getCittaByCapPerugia(cap);
      case 'terni':
        return getCittaByCapTerni(cap);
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
      case 'perugia':
        return getAllCittaNamesPerugia();
      case 'terni':
        return getAllCittaNamesTerni();
      default:
        return [];
    }
  }
  
  // Se non specificata la provincia, restituisci tutte
  return ALL_CITTA.map(citta => citta.nome);
};
