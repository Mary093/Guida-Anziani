import { CITTA_AOSTA, getCittaByName as getCittaByNameAosta, getCittaByCap as getCittaByCapAosta, getAllCittaNames as getAllCittaNamesAosta } from './aosta';

// Aggrega tutte le città della Valle d'Aosta
const ALL_CITTA = [
  ...CITTA_AOSTA
];

// Mappa delle province con le loro città (Valle d'Aosta ha una sola provincia)
const PROVINCE_CITTA = {
  'Aosta': CITTA_AOSTA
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
      case 'aosta':
        return getCittaByNameAosta(nome);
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
      case 'aosta':
        return getCittaByCapAosta(cap);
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
      case 'aosta':
        return getAllCittaNamesAosta();
      default:
        return [];
    }
  }
  
  // Se non specificata la provincia, restituisci tutte
  return ALL_CITTA.map(citta => citta.nome);
};
