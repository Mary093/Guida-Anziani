// Aggregazione delle province della Sardegna
import { CITTA_CAGLIARI, getCittaByName as getCittaByNameCagliari, getCittaByCap as getCittaByCapCagliari, getAllCittaNames as getAllCittaNamesCagliari } from './cagliari';
import { CITTA_SASSARI, getCittaByName as getCittaByNameSassari, getCittaByCap as getCittaByCapSassari, getAllCittaNames as getAllCittaNamesSassari } from './sassari';
import { CITTA_ORISTANO, getCittaByName as getCittaByNameOristano, getCittaByCap as getCittaByCapOristano, getAllCittaNames as getAllCittaNamesOristano } from './oristano';
import { CITTA_SUD_SARDEGNA, getCittaByName as getCittaByNameSudSardegna, getCittaByCap as getCittaByCapSudSardegna, getAllCittaNames as getAllCittaNamesSudSardegna } from './sud-sardegna';

export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

// Mappa delle province della Sardegna
const PROVINCE_SARDEGNA = {
  'Cagliari': CITTA_CAGLIARI,
  'Sassari': CITTA_SASSARI,
  'Oristano': CITTA_ORISTANO,
  'Sud Sardegna': CITTA_SUD_SARDEGNA
};

// Funzione per ottenere le province disponibili
export const getProvinceDisponibili = (): string[] => {
  return Object.keys(PROVINCE_SARDEGNA);
};

// Funzione per ottenere le città di una provincia
export const getCittaByProvincia = (provincia: string): string[] => {
  const citta = PROVINCE_SARDEGNA[provincia as keyof typeof PROVINCE_SARDEGNA];
  return citta ? citta.map(c => c.nome) : [];
};

// Funzione per ottenere le coordinate di una città
export const getCoordinateCitta = (nomeCitta: string): { lat: number; lon: number } | null => {
  // Cerca in tutte le province
  for (const provincia of Object.values(PROVINCE_SARDEGNA)) {
    const citta = provincia.find(c => c.nome.toLowerCase() === nomeCitta.toLowerCase());
    if (citta) {
      return { lat: citta.lat, lon: citta.lon };
    }
  }
  return null;
};

// Funzioni helper per ogni provincia
export const getCittaByName = (nome: string, provincia: string): Citta | undefined => {
  switch (provincia) {
    case 'Cagliari':
      return getCittaByNameCagliari(nome);
    case 'Sassari':
      return getCittaByNameSassari(nome);
    case 'Oristano':
      return getCittaByNameOristano(nome);
    case 'Sud Sardegna':
      return getCittaByNameSudSardegna(nome);
    default:
      return undefined;
  }
};

export const getCittaByCap = (cap: string, provincia: string): Citta | undefined => {
  switch (provincia) {
    case 'Cagliari':
      return getCittaByCapCagliari(cap);
    case 'Sassari':
      return getCittaByCapSassari(cap);
    case 'Oristano':
      return getCittaByCapOristano(cap);
    case 'Sud Sardegna':
      return getCittaByCapSudSardegna(cap);
    default:
      return undefined;
  }
};

export const getAllCittaNames = (provincia: string): string[] => {
  switch (provincia) {
    case 'Cagliari':
      return getAllCittaNamesCagliari();
    case 'Sassari':
      return getAllCittaNamesSassari();
    case 'Oristano':
      return getAllCittaNamesOristano();
    case 'Sud Sardegna':
      return getAllCittaNamesSudSardegna();
    default:
      return [];
  }
};
