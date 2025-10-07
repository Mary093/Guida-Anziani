// Import delle province dell'Emilia-Romagna
import { CITTA_BOLOGNA, getCittaByName as getCittaByNameBologna, getCittaByCap as getCittaByCapBologna, getAllCittaNames as getAllCittaNamesBologna } from './bologna';
import { CITTA_MODENA, getCittaByName as getCittaByNameModena, getCittaByCap as getCittaByCapModena, getAllCittaNames as getAllCittaNamesModena } from './modena';
import { CITTA_PARMA, getCittaByName as getCittaByNameParma, getCittaByCap as getCittaByCapParma, getAllCittaNames as getAllCittaNamesParma } from './parma';
import { CITTA_REGGIO_EMILIA, getCittaByName as getCittaByNameReggioEmilia, getCittaByCap as getCittaByCapReggioEmilia, getAllCittaNames as getAllCittaNamesReggioEmilia } from './reggio-emilia';
import { CITTA_RAVENNA, getCittaByName as getCittaByNameRavenna, getCittaByCap as getCittaByCapRavenna, getAllCittaNames as getAllCittaNamesRavenna } from './ravenna';
import { CITTA_FERRARA, getCittaByName as getCittaByNameFerrara, getCittaByCap as getCittaByCapFerrara, getAllCittaNames as getAllCittaNamesFerrara } from './ferrara';
import { CITTA_RIMINI, getCittaByName as getCittaByNameRimini, getCittaByCap as getCittaByCapRimini, getAllCittaNames as getAllCittaNamesRimini } from './rimini';
import { CITTA_FORLI_CESENA, getCittaByName as getCittaByNameForliCesena, getCittaByCap as getCittaByCapForliCesena, getAllCittaNames as getAllCittaNamesForliCesena } from './forli-cesena';
import { CITTA_PIACENZA, getCittaByName as getCittaByNamePiacenza, getCittaByCap as getCittaByCapPiacenza, getAllCittaNames as getAllCittaNamesPiacenza } from './piacenza';

// Export delle province dell'Emilia-Romagna
export { CITTA_BOLOGNA, getCittaByNameBologna, getCittaByCapBologna, getAllCittaNamesBologna };
export { CITTA_MODENA, getCittaByNameModena, getCittaByCapModena, getAllCittaNamesModena };
export { CITTA_PARMA, getCittaByNameParma, getCittaByCapParma, getAllCittaNamesParma };
export { CITTA_REGGIO_EMILIA, getCittaByNameReggioEmilia, getCittaByCapReggioEmilia, getAllCittaNamesReggioEmilia };
export { CITTA_RAVENNA, getCittaByNameRavenna, getCittaByCapRavenna, getAllCittaNamesRavenna };
export { CITTA_FERRARA, getCittaByNameFerrara, getCittaByCapFerrara, getAllCittaNamesFerrara };
export { CITTA_RIMINI, getCittaByNameRimini, getCittaByCapRimini, getAllCittaNamesRimini };
export { CITTA_FORLI_CESENA, getCittaByNameForliCesena, getCittaByCapForliCesena, getAllCittaNamesForliCesena };
export { CITTA_PIACENZA, getCittaByNamePiacenza, getCittaByCapPiacenza, getAllCittaNamesPiacenza };

// Funzioni helper per l'Emilia-Romagna
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'bologna':
    case 'bo':
      return getAllCittaNamesBologna();
    case 'modena':
    case 'mo':
      return getAllCittaNamesModena();
    case 'parma':
    case 'pr':
      return getAllCittaNamesParma();
    case 'reggio emilia':
    case 'reggio nell\'emilia':
    case 're':
      return getAllCittaNamesReggioEmilia();
    case 'ravenna':
    case 'ra':
      return getAllCittaNamesRavenna();
    case 'ferrara':
    case 'fe':
      return getAllCittaNamesFerrara();
    case 'rimini':
    case 'rn':
      return getAllCittaNamesRimini();
    case 'forlì-cesena':
    case 'forli-cesena':
    case 'forlì cesena':
    case 'forli cesena':
    case 'fc':
      return getAllCittaNamesForliCesena();
    case 'piacenza':
    case 'pc':
      return getAllCittaNamesPiacenza();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'bologna':
      case 'bo':
        const cittaBologna = getCittaByNameBologna(nomeCitta);
        if (cittaBologna) return { lat: cittaBologna.lat, lon: cittaBologna.lon };
        break;
      case 'modena':
      case 'mo':
        const cittaModena = getCittaByNameModena(nomeCitta);
        if (cittaModena) return { lat: cittaModena.lat, lon: cittaModena.lon };
        break;
      case 'parma':
      case 'pr':
        const cittaParma = getCittaByNameParma(nomeCitta);
        if (cittaParma) return { lat: cittaParma.lat, lon: cittaParma.lon };
        break;
      case 'reggio emilia':
      case 'reggio nell\'emilia':
      case 're':
        const cittaReggioEmilia = getCittaByNameReggioEmilia(nomeCitta);
        if (cittaReggioEmilia) return { lat: cittaReggioEmilia.lat, lon: cittaReggioEmilia.lon };
        break;
      case 'ravenna':
      case 'ra':
        const cittaRavenna = getCittaByNameRavenna(nomeCitta);
        if (cittaRavenna) return { lat: cittaRavenna.lat, lon: cittaRavenna.lon };
        break;
      case 'ferrara':
      case 'fe':
        const cittaFerrara = getCittaByNameFerrara(nomeCitta);
        if (cittaFerrara) return { lat: cittaFerrara.lat, lon: cittaFerrara.lon };
        break;
      case 'rimini':
      case 'rn':
        const cittaRimini = getCittaByNameRimini(nomeCitta);
        if (cittaRimini) return { lat: cittaRimini.lat, lon: cittaRimini.lon };
        break;
      case 'forlì-cesena':
      case 'forli-cesena':
      case 'forlì cesena':
      case 'forli cesena':
      case 'fc':
        const cittaForliCesena = getCittaByNameForliCesena(nomeCitta);
        if (cittaForliCesena) return { lat: cittaForliCesena.lat, lon: cittaForliCesena.lon };
        break;
      case 'piacenza':
      case 'pc':
        const cittaPiacenza = getCittaByNamePiacenza(nomeCitta);
        if (cittaPiacenza) return { lat: cittaPiacenza.lat, lon: cittaPiacenza.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaBologna = getCittaByNameBologna(nomeCitta);
  if (cittaBologna) return { lat: cittaBologna.lat, lon: cittaBologna.lon };
  
  const cittaModena = getCittaByNameModena(nomeCitta);
  if (cittaModena) return { lat: cittaModena.lat, lon: cittaModena.lon };
  
  const cittaParma = getCittaByNameParma(nomeCitta);
  if (cittaParma) return { lat: cittaParma.lat, lon: cittaParma.lon };
  
  const cittaReggioEmilia = getCittaByNameReggioEmilia(nomeCitta);
  if (cittaReggioEmilia) return { lat: cittaReggioEmilia.lat, lon: cittaReggioEmilia.lon };
  
  const cittaRavenna = getCittaByNameRavenna(nomeCitta);
  if (cittaRavenna) return { lat: cittaRavenna.lat, lon: cittaRavenna.lon };
  
  const cittaFerrara = getCittaByNameFerrara(nomeCitta);
  if (cittaFerrara) return { lat: cittaFerrara.lat, lon: cittaFerrara.lon };
  
  const cittaRimini = getCittaByNameRimini(nomeCitta);
  if (cittaRimini) return { lat: cittaRimini.lat, lon: cittaRimini.lon };
  
  const cittaForliCesena = getCittaByNameForliCesena(nomeCitta);
  if (cittaForliCesena) return { lat: cittaForliCesena.lat, lon: cittaForliCesena.lon };
  
  const cittaPiacenza = getCittaByNamePiacenza(nomeCitta);
  if (cittaPiacenza) return { lat: cittaPiacenza.lat, lon: cittaPiacenza.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Bologna', 'Modena', 'Parma', 'Reggio Emilia', 'Ravenna', 'Ferrara', 'Rimini', 'Forlì-Cesena', 'Piacenza'];
};
