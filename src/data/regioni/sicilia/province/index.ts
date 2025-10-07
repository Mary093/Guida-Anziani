// Aggregazione delle province della Sicilia
import { CITTA_PALERMO, getCittaByName as getCittaByNamePalermo, getCittaByCap as getCittaByCapPalermo, getAllCittaNames as getAllCittaNamesPalermo } from './palermo';
import { CITTA_CATANIA, getCittaByName as getCittaByNameCatania, getCittaByCap as getCittaByCapCatania, getAllCittaNames as getAllCittaNamesCatania } from './catania';
import { CITTA_MESSINA, getCittaByName as getCittaByNameMessina, getCittaByCap as getCittaByCapMessina, getAllCittaNames as getAllCittaNamesMessina } from './messina';
import { CITTA_AGRIGENTO, getCittaByName as getCittaByNameAgrigento, getCittaByCap as getCittaByCapAgrigento, getAllCittaNames as getAllCittaNamesAgrigento } from './agrigento';
import { CITTA_ENNA, getCittaByName as getCittaByNameEnna, getCittaByCap as getCittaByCapEnna, getAllCittaNames as getAllCittaNamesEnna } from './enna';
import { CITTA_RAGUSA, getCittaByName as getCittaByNameRagusa, getCittaByCap as getCittaByCapRagusa, getAllCittaNames as getAllCittaNamesRagusa } from './ragusa';
import { CITTA_SIRACUSA, getCittaByName as getCittaByNameSiracusa, getCittaByCap as getCittaByCapSiracusa, getAllCittaNames as getAllCittaNamesSiracusa } from './siracusa';
import { CITTA_TRAPANI, getCittaByName as getCittaByNameTrapani, getCittaByCap as getCittaByCapTrapani, getAllCittaNames as getAllCittaNamesTrapani } from './trapani';

export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

// Mappa delle province della Sicilia
const PROVINCE_SICILIA = {
  'Palermo': CITTA_PALERMO,
  'Catania': CITTA_CATANIA,
  'Messina': CITTA_MESSINA,
  'Agrigento': CITTA_AGRIGENTO,
  'Enna': CITTA_ENNA,
  'Ragusa': CITTA_RAGUSA,
  'Siracusa': CITTA_SIRACUSA,
  'Trapani': CITTA_TRAPANI
};

// Funzione per ottenere le province disponibili
export const getProvinceDisponibili = (): string[] => {
  return Object.keys(PROVINCE_SICILIA);
};

// Funzione per ottenere le città di una provincia
export const getCittaByProvincia = (provincia: string): string[] => {
  const citta = PROVINCE_SICILIA[provincia as keyof typeof PROVINCE_SICILIA];
  return citta ? citta.map(c => c.nome) : [];
};

// Funzione per ottenere le coordinate di una città
export const getCoordinateCitta = (nomeCitta: string): { lat: number; lon: number } | null => {
  // Cerca in tutte le province
  for (const provincia of Object.values(PROVINCE_SICILIA)) {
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
    case 'Palermo':
      return getCittaByNamePalermo(nome);
    case 'Catania':
      return getCittaByNameCatania(nome);
    case 'Messina':
      return getCittaByNameMessina(nome);
    case 'Agrigento':
      return getCittaByNameAgrigento(nome);
    case 'Enna':
      return getCittaByNameEnna(nome);
    case 'Ragusa':
      return getCittaByNameRagusa(nome);
    case 'Siracusa':
      return getCittaByNameSiracusa(nome);
    case 'Trapani':
      return getCittaByNameTrapani(nome);
    default:
      return undefined;
  }
};

export const getCittaByCap = (cap: string, provincia: string): Citta | undefined => {
  switch (provincia) {
    case 'Palermo':
      return getCittaByCapPalermo(cap);
    case 'Catania':
      return getCittaByCapCatania(cap);
    case 'Messina':
      return getCittaByCapMessina(cap);
    case 'Agrigento':
      return getCittaByCapAgrigento(cap);
    case 'Enna':
      return getCittaByCapEnna(cap);
    case 'Ragusa':
      return getCittaByCapRagusa(cap);
    case 'Siracusa':
      return getCittaByCapSiracusa(cap);
    case 'Trapani':
      return getCittaByCapTrapani(cap);
    default:
      return undefined;
  }
};

export const getAllCittaNames = (provincia: string): string[] => {
  switch (provincia) {
    case 'Palermo':
      return getAllCittaNamesPalermo();
    case 'Catania':
      return getAllCittaNamesCatania();
    case 'Messina':
      return getAllCittaNamesMessina();
    case 'Agrigento':
      return getAllCittaNamesAgrigento();
    case 'Enna':
      return getAllCittaNamesEnna();
    case 'Ragusa':
      return getAllCittaNamesRagusa();
    case 'Siracusa':
      return getAllCittaNamesSiracusa();
    case 'Trapani':
      return getAllCittaNamesTrapani();
    default:
      return [];
  }
};
