// Import delle province del Molise
import { CITTA_CAMPOBASSO, getCittaByName as getCittaByNameCampobasso, getCittaByCap as getCittaByCapCampobasso, getAllCittaNames as getAllCittaNamesCampobasso } from './campobasso';
import { CITTA_ISERNIA, getCittaByName as getCittaByNameIsernia, getCittaByCap as getCittaByCapIsernia, getAllCittaNames as getAllCittaNamesIsernia } from './isernia';

// Export delle province del Molise
export { CITTA_CAMPOBASSO, getCittaByNameCampobasso, getCittaByCapCampobasso, getAllCittaNamesCampobasso };
export { CITTA_ISERNIA, getCittaByNameIsernia, getCittaByCapIsernia, getAllCittaNamesIsernia };

// Funzioni helper per il Molise
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'campobasso':
    case 'cb':
      return getAllCittaNamesCampobasso();
    case 'isernia':
    case 'is':
      return getAllCittaNamesIsernia();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'campobasso':
      case 'cb':
        const cittaCampobasso = getCittaByNameCampobasso(nomeCitta);
        if (cittaCampobasso) return { lat: cittaCampobasso.lat, lon: cittaCampobasso.lon };
        break;
      case 'isernia':
      case 'is':
        const cittaIsernia = getCittaByNameIsernia(nomeCitta);
        if (cittaIsernia) return { lat: cittaIsernia.lat, lon: cittaIsernia.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaCampobasso = getCittaByNameCampobasso(nomeCitta);
  if (cittaCampobasso) return { lat: cittaCampobasso.lat, lon: cittaCampobasso.lon };
  
  const cittaIsernia = getCittaByNameIsernia(nomeCitta);
  if (cittaIsernia) return { lat: cittaIsernia.lat, lon: cittaIsernia.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Campobasso', 'Isernia'];
};
