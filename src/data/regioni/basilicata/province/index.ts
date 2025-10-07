// Import delle province della Basilicata
import { CITTA_POTENZA, getCittaByName as getCittaByNamePotenza, getCittaByCap as getCittaByCapPotenza, getAllCittaNames as getAllCittaNamesPotenza } from './potenza';
import { CITTA_MATERA, getCittaByName as getCittaByNameMatera, getCittaByCap as getCittaByCapMatera, getAllCittaNames as getAllCittaNamesMatera } from './matera';

// Export delle province della Basilicata
export { CITTA_POTENZA, getCittaByNamePotenza, getCittaByCapPotenza, getAllCittaNamesPotenza };
export { CITTA_MATERA, getCittaByNameMatera, getCittaByCapMatera, getAllCittaNamesMatera };

// Funzioni helper per la Basilicata
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'potenza':
    case 'pz':
      return getAllCittaNamesPotenza();
    case 'matera':
    case 'mt':
      return getAllCittaNamesMatera();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'potenza':
      case 'pz':
        const cittaPotenza = getCittaByNamePotenza(nomeCitta);
        if (cittaPotenza) return { lat: cittaPotenza.lat, lon: cittaPotenza.lon };
        break;
      case 'matera':
      case 'mt':
        const cittaMatera = getCittaByNameMatera(nomeCitta);
        if (cittaMatera) return { lat: cittaMatera.lat, lon: cittaMatera.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaPotenza = getCittaByNamePotenza(nomeCitta);
  if (cittaPotenza) return { lat: cittaPotenza.lat, lon: cittaPotenza.lon };
  
  const cittaMatera = getCittaByNameMatera(nomeCitta);
  if (cittaMatera) return { lat: cittaMatera.lat, lon: cittaMatera.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Potenza', 'Matera'];
};
