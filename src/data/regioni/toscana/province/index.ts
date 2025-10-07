// Aggregazione delle province della Toscana
import { CITTA_FIRENZE, getCittaByName as getCittaByNameFirenze, getCittaByCap as getCittaByCapFirenze, getAllCittaNames as getAllCittaNamesFirenze } from './firenze';
import { CITTA_SIENA, getCittaByName as getCittaByNameSiena, getCittaByCap as getCittaByCapSiena, getAllCittaNames as getAllCittaNamesSiena } from './siena';
import { CITTA_PISA, getCittaByName as getCittaByNamePisa, getCittaByCap as getCittaByCapPisa, getAllCittaNames as getAllCittaNamesPisa } from './pisa';
import { CITTA_LUCCA, getCittaByName as getCittaByNameLucca, getCittaByCap as getCittaByCapLucca, getAllCittaNames as getAllCittaNamesLucca } from './lucca';
import { CITTA_AREZZO, getCittaByName as getCittaByNameArezzo, getCittaByCap as getCittaByCapArezzo, getAllCittaNames as getAllCittaNamesArezzo } from './arezzo';
import { CITTA_GROSSETO, getCittaByName as getCittaByNameGrosseto, getCittaByCap as getCittaByCapGrosseto, getAllCittaNames as getAllCittaNamesGrosseto } from './grosseto';
import { CITTA_LIVORNO, getCittaByName as getCittaByNameLivorno, getCittaByCap as getCittaByCapLivorno, getAllCittaNames as getAllCittaNamesLivorno } from './livorno';
import { CITTA_MASSA_CARRARA, getCittaByName as getCittaByNameMassaCarrara, getCittaByCap as getCittaByCapMassaCarrara, getAllCittaNames as getAllCittaNamesMassaCarrara } from './massa-carrara';
import { CITTA_PISTOIA, getCittaByName as getCittaByNamePistoia, getCittaByCap as getCittaByCapPistoia, getAllCittaNames as getAllCittaNamesPistoia } from './pistoia';

export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

// Mappa delle province della Toscana
const PROVINCE_TOSCANA = {
  'Firenze': CITTA_FIRENZE,
  'Siena': CITTA_SIENA,
  'Pisa': CITTA_PISA,
  'Lucca': CITTA_LUCCA,
  'Arezzo': CITTA_AREZZO,
  'Grosseto': CITTA_GROSSETO,
  'Livorno': CITTA_LIVORNO,
  'Massa-Carrara': CITTA_MASSA_CARRARA,
  'Pistoia': CITTA_PISTOIA
};

// Funzione per ottenere le province disponibili
export const getProvinceDisponibili = (): string[] => {
  return Object.keys(PROVINCE_TOSCANA);
};

// Funzione per ottenere le città di una provincia
export const getCittaByProvincia = (provincia: string): string[] => {
  const citta = PROVINCE_TOSCANA[provincia as keyof typeof PROVINCE_TOSCANA];
  return citta ? citta.map(c => c.nome) : [];
};

// Funzione per ottenere le coordinate di una città
export const getCoordinateCitta = (nomeCitta: string): { lat: number; lon: number } | null => {
  // Cerca in tutte le province
  for (const provincia of Object.values(PROVINCE_TOSCANA)) {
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
    case 'Firenze':
      return getCittaByNameFirenze(nome);
    case 'Siena':
      return getCittaByNameSiena(nome);
    case 'Pisa':
      return getCittaByNamePisa(nome);
    case 'Lucca':
      return getCittaByNameLucca(nome);
    case 'Arezzo':
      return getCittaByNameArezzo(nome);
    case 'Grosseto':
      return getCittaByNameGrosseto(nome);
    case 'Livorno':
      return getCittaByNameLivorno(nome);
    case 'Massa-Carrara':
      return getCittaByNameMassaCarrara(nome);
    case 'Pistoia':
      return getCittaByNamePistoia(nome);
    default:
      return undefined;
  }
};

export const getCittaByCap = (cap: string, provincia: string): Citta | undefined => {
  switch (provincia) {
    case 'Firenze':
      return getCittaByCapFirenze(cap);
    case 'Siena':
      return getCittaByCapSiena(cap);
    case 'Pisa':
      return getCittaByCapPisa(cap);
    case 'Lucca':
      return getCittaByCapLucca(cap);
    case 'Arezzo':
      return getCittaByCapArezzo(cap);
    case 'Grosseto':
      return getCittaByCapGrosseto(cap);
    case 'Livorno':
      return getCittaByCapLivorno(cap);
    case 'Massa-Carrara':
      return getCittaByCapMassaCarrara(cap);
    case 'Pistoia':
      return getCittaByCapPistoia(cap);
    default:
      return undefined;
  }
};

export const getAllCittaNames = (provincia: string): string[] => {
  switch (provincia) {
    case 'Firenze':
      return getAllCittaNamesFirenze();
    case 'Siena':
      return getAllCittaNamesSiena();
    case 'Pisa':
      return getAllCittaNamesPisa();
    case 'Lucca':
      return getAllCittaNamesLucca();
    case 'Arezzo':
      return getAllCittaNamesArezzo();
    case 'Grosseto':
      return getAllCittaNamesGrosseto();
    case 'Livorno':
      return getAllCittaNamesLivorno();
    case 'Massa-Carrara':
      return getAllCittaNamesMassaCarrara();
    case 'Pistoia':
      return getAllCittaNamesPistoia();
    default:
      return [];
  }
};
