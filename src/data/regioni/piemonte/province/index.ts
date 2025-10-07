// Aggregazione delle province del Piemonte
import { CITTA_TORINO, getCittaByName as getCittaByNameTorino, getCittaByCap as getCittaByCapTorino, getAllCittaNames as getAllCittaNamesTorino } from './torino';
import { CITTA_ALESSANDRIA, getCittaByName as getCittaByNameAlessandria, getCittaByCap as getCittaByCapAlessandria, getAllCittaNames as getAllCittaNamesAlessandria } from './alessandria';
import { CITTA_CUNEO, getCittaByName as getCittaByNameCuneo, getCittaByCap as getCittaByCapCuneo, getAllCittaNames as getAllCittaNamesCuneo } from './cuneo';
import { CITTA_ASTI, getCittaByName as getCittaByNameAsti, getCittaByCap as getCittaByCapAsti, getAllCittaNames as getAllCittaNamesAsti } from './asti';
import { CITTA_BIELLA, getCittaByName as getCittaByNameBiella, getCittaByCap as getCittaByCapBiella, getAllCittaNames as getAllCittaNamesBiella } from './biella';
import { CITTA_NOVARA, getCittaByName as getCittaByNameNovara, getCittaByCap as getCittaByCapNovara, getAllCittaNames as getAllCittaNamesNovara } from './novara';
import { CITTA_VERBANO_CUSIO_OSSOLA, getCittaByName as getCittaByNameVerbanoCusioOssola, getCittaByCap as getCittaByCapVerbanoCusioOssola, getAllCittaNames as getAllCittaNamesVerbanoCusioOssola } from './verbano-cusio-ossola';
import { CITTA_VERCELLI, getCittaByName as getCittaByNameVercelli, getCittaByCap as getCittaByCapVercelli, getAllCittaNames as getAllCittaNamesVercelli } from './vercelli';

export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

// Mappa delle province del Piemonte
const PROVINCE_PIEMONTE = {
  'Torino': CITTA_TORINO,
  'Alessandria': CITTA_ALESSANDRIA,
  'Cuneo': CITTA_CUNEO,
  'Asti': CITTA_ASTI,
  'Biella': CITTA_BIELLA,
  'Novara': CITTA_NOVARA,
  'Verbano-Cusio-Ossola': CITTA_VERBANO_CUSIO_OSSOLA,
  'Vercelli': CITTA_VERCELLI
};

// Funzione per ottenere le province disponibili
export const getProvinceDisponibili = (): string[] => {
  return Object.keys(PROVINCE_PIEMONTE);
};

// Funzione per ottenere le città di una provincia
export const getCittaByProvincia = (provincia: string): string[] => {
  const citta = PROVINCE_PIEMONTE[provincia as keyof typeof PROVINCE_PIEMONTE];
  return citta ? citta.map(c => c.nome) : [];
};

// Funzione per ottenere le coordinate di una città
export const getCoordinateCitta = (nomeCitta: string): { lat: number; lon: number } | null => {
  // Cerca in tutte le province
  for (const provincia of Object.values(PROVINCE_PIEMONTE)) {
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
    case 'Torino':
      return getCittaByNameTorino(nome);
    case 'Alessandria':
      return getCittaByNameAlessandria(nome);
    case 'Cuneo':
      return getCittaByNameCuneo(nome);
    case 'Asti':
      return getCittaByNameAsti(nome);
    case 'Biella':
      return getCittaByNameBiella(nome);
    case 'Novara':
      return getCittaByNameNovara(nome);
    case 'Verbano-Cusio-Ossola':
      return getCittaByNameVerbanoCusioOssola(nome);
    case 'Vercelli':
      return getCittaByNameVercelli(nome);
    default:
      return undefined;
  }
};

export const getCittaByCap = (cap: string, provincia: string): Citta | undefined => {
  switch (provincia) {
    case 'Torino':
      return getCittaByCapTorino(cap);
    case 'Alessandria':
      return getCittaByCapAlessandria(cap);
    case 'Cuneo':
      return getCittaByCapCuneo(cap);
    case 'Asti':
      return getCittaByCapAsti(cap);
    case 'Biella':
      return getCittaByCapBiella(cap);
    case 'Novara':
      return getCittaByCapNovara(cap);
    case 'Verbano-Cusio-Ossola':
      return getCittaByCapVerbanoCusioOssola(cap);
    case 'Vercelli':
      return getCittaByCapVercelli(cap);
    default:
      return undefined;
  }
};

export const getAllCittaNames = (provincia: string): string[] => {
  switch (provincia) {
    case 'Torino':
      return getAllCittaNamesTorino();
    case 'Alessandria':
      return getAllCittaNamesAlessandria();
    case 'Cuneo':
      return getAllCittaNamesCuneo();
    case 'Asti':
      return getAllCittaNamesAsti();
    case 'Biella':
      return getAllCittaNamesBiella();
    case 'Novara':
      return getAllCittaNamesNovara();
    case 'Verbano-Cusio-Ossola':
      return getAllCittaNamesVerbanoCusioOssola();
    case 'Vercelli':
      return getAllCittaNamesVercelli();
    default:
      return [];
  }
};
