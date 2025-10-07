import { CITTA_VENEZIA, getCittaByName as getCittaByNameVenezia, getCittaByCap as getCittaByCapVenezia, getAllCittaNames as getAllCittaNamesVenezia } from './venezia';
import { CITTA_VERONA, getCittaByName as getCittaByNameVerona, getCittaByCap as getCittaByCapVerona, getAllCittaNames as getAllCittaNamesVerona } from './verona';
import { CITTA_VICENZA, getCittaByName as getCittaByNameVicenza, getCittaByCap as getCittaByCapVicenza, getAllCittaNames as getAllCittaNamesVicenza } from './vicenza';
import { CITTA_PADOVA, getCittaByName as getCittaByNamePadova, getCittaByCap as getCittaByCapPadova, getAllCittaNames as getAllCittaNamesPadova } from './padova';
import { CITTA_ROVIGO, getCittaByName as getCittaByNameRovigo, getCittaByCap as getCittaByCapRovigo, getAllCittaNames as getAllCittaNamesRovigo } from './rovigo';
import { CITTA_TREVISO, getCittaByName as getCittaByNameTreviso, getCittaByCap as getCittaByCapTreviso, getAllCittaNames as getAllCittaNamesTreviso } from './treviso';
import { CITTA_BELLUNO, getCittaByName as getCittaByNameBelluno, getCittaByCap as getCittaByCapBelluno, getAllCittaNames as getAllCittaNamesBelluno } from './belluno';

// Aggrega tutte le città del Veneto
const ALL_CITTA = [
  ...CITTA_VENEZIA,
  ...CITTA_VERONA,
  ...CITTA_VICENZA,
  ...CITTA_PADOVA,
  ...CITTA_ROVIGO,
  ...CITTA_TREVISO,
  ...CITTA_BELLUNO
];

// Mappa delle province con le loro città
const PROVINCE_CITTA = {
  'Venezia': CITTA_VENEZIA,
  'Verona': CITTA_VERONA,
  'Vicenza': CITTA_VICENZA,
  'Padova': CITTA_PADOVA,
  'Rovigo': CITTA_ROVIGO,
  'Treviso': CITTA_TREVISO,
  'Belluno': CITTA_BELLUNO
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
      case 'venezia':
        return getCittaByNameVenezia(nome);
      case 'verona':
        return getCittaByNameVerona(nome);
      case 'vicenza':
        return getCittaByNameVicenza(nome);
      case 'padova':
        return getCittaByNamePadova(nome);
      case 'rovigo':
        return getCittaByNameRovigo(nome);
      case 'treviso':
        return getCittaByNameTreviso(nome);
      case 'belluno':
        return getCittaByNameBelluno(nome);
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
      case 'venezia':
        return getCittaByCapVenezia(cap);
      case 'verona':
        return getCittaByCapVerona(cap);
      case 'vicenza':
        return getCittaByCapVicenza(cap);
      case 'padova':
        return getCittaByCapPadova(cap);
      case 'rovigo':
        return getCittaByCapRovigo(cap);
      case 'treviso':
        return getCittaByCapTreviso(cap);
      case 'belluno':
        return getCittaByCapBelluno(cap);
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
      case 'venezia':
        return getAllCittaNamesVenezia();
      case 'verona':
        return getAllCittaNamesVerona();
      case 'vicenza':
        return getAllCittaNamesVicenza();
      case 'padova':
        return getAllCittaNamesPadova();
      case 'rovigo':
        return getAllCittaNamesRovigo();
      case 'treviso':
        return getAllCittaNamesTreviso();
      case 'belluno':
        return getAllCittaNamesBelluno();
      default:
        return [];
    }
  }
  
  // Se non specificata la provincia, restituisci tutte
  return ALL_CITTA.map(citta => citta.nome);
};
