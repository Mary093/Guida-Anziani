// Import delle province della Lombardia
import { CITTA_MILANO, getCittaByName as getCittaByNameMilano, getCittaByCap as getCittaByCapMilano, getAllCittaNames as getAllCittaNamesMilano } from './milano';
import { CITTA_BERGAMO, getCittaByName as getCittaByNameBergamo, getCittaByCap as getCittaByCapBergamo, getAllCittaNames as getAllCittaNamesBergamo } from './bergamo';
import { CITTA_BRESCIA, getCittaByName as getCittaByNameBrescia, getCittaByCap as getCittaByCapBrescia, getAllCittaNames as getAllCittaNamesBrescia } from './brescia';

// Export delle province della Lombardia
export { CITTA_MILANO, getCittaByNameMilano, getCittaByCapMilano, getAllCittaNamesMilano };
export { CITTA_BERGAMO, getCittaByNameBergamo, getCittaByCapBergamo, getAllCittaNamesBergamo };
export { CITTA_BRESCIA, getCittaByNameBrescia, getCittaByCapBrescia, getAllCittaNamesBrescia };

// Funzioni helper per la Lombardia
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'milano':
    case 'mi':
      return getAllCittaNamesMilano();
    case 'bergamo':
    case 'bg':
      return getAllCittaNamesBergamo();
    case 'brescia':
    case 'bs':
      return getAllCittaNamesBrescia();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'milano':
      case 'mi':
        const cittaMilano = getCittaByNameMilano(nomeCitta);
        if (cittaMilano) return { lat: cittaMilano.lat, lon: cittaMilano.lon };
        break;
      case 'bergamo':
      case 'bg':
        const cittaBergamo = getCittaByNameBergamo(nomeCitta);
        if (cittaBergamo) return { lat: cittaBergamo.lat, lon: cittaBergamo.lon };
        break;
      case 'brescia':
      case 'bs':
        const cittaBrescia = getCittaByNameBrescia(nomeCitta);
        if (cittaBrescia) return { lat: cittaBrescia.lat, lon: cittaBrescia.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaMilano = getCittaByNameMilano(nomeCitta);
  if (cittaMilano) return { lat: cittaMilano.lat, lon: cittaMilano.lon };
  
  const cittaBergamo = getCittaByNameBergamo(nomeCitta);
  if (cittaBergamo) return { lat: cittaBergamo.lat, lon: cittaBergamo.lon };
  
  const cittaBrescia = getCittaByNameBrescia(nomeCitta);
  if (cittaBrescia) return { lat: cittaBrescia.lat, lon: cittaBrescia.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Milano', 'Bergamo', 'Brescia'];
};
