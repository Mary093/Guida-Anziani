// Import delle province della Liguria
import { CITTA_GENOVA, getCittaByName as getCittaByNameGenova, getCittaByCap as getCittaByCapGenova, getAllCittaNames as getAllCittaNamesGenova } from './genova';
import { CITTA_IMPERIA, getCittaByName as getCittaByNameImperia, getCittaByCap as getCittaByCapImperia, getAllCittaNames as getAllCittaNamesImperia } from './imperia';
import { CITTA_LA_SPEZIA, getCittaByName as getCittaByNameLaSpezia, getCittaByCap as getCittaByCapLaSpezia, getAllCittaNames as getAllCittaNamesLaSpezia } from './la-spezia';
import { CITTA_SAVONA, getCittaByName as getCittaByNameSavona, getCittaByCap as getCittaByCapSavona, getAllCittaNames as getAllCittaNamesSavona } from './savona';

// Export delle province della Liguria
export { CITTA_GENOVA, getCittaByNameGenova, getCittaByCapGenova, getAllCittaNamesGenova };
export { CITTA_IMPERIA, getCittaByNameImperia, getCittaByCapImperia, getAllCittaNamesImperia };
export { CITTA_LA_SPEZIA, getCittaByNameLaSpezia, getCittaByCapLaSpezia, getAllCittaNamesLaSpezia };
export { CITTA_SAVONA, getCittaByNameSavona, getCittaByCapSavona, getAllCittaNamesSavona };

// Funzioni helper per la Liguria
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'genova':
    case 'ge':
      return getAllCittaNamesGenova();
    case 'imperia':
    case 'im':
      return getAllCittaNamesImperia();
    case 'la spezia':
    case 'sp':
      return getAllCittaNamesLaSpezia();
    case 'savona':
    case 'sv':
      return getAllCittaNamesSavona();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'genova':
      case 'ge':
        const cittaGenova = getCittaByNameGenova(nomeCitta);
        if (cittaGenova) return { lat: cittaGenova.lat, lon: cittaGenova.lon };
        break;
      case 'imperia':
      case 'im':
        const cittaImperia = getCittaByNameImperia(nomeCitta);
        if (cittaImperia) return { lat: cittaImperia.lat, lon: cittaImperia.lon };
        break;
      case 'la spezia':
      case 'sp':
        const cittaLaSpezia = getCittaByNameLaSpezia(nomeCitta);
        if (cittaLaSpezia) return { lat: cittaLaSpezia.lat, lon: cittaLaSpezia.lon };
        break;
      case 'savona':
      case 'sv':
        const cittaSavona = getCittaByNameSavona(nomeCitta);
        if (cittaSavona) return { lat: cittaSavona.lat, lon: cittaSavona.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaGenova = getCittaByNameGenova(nomeCitta);
  if (cittaGenova) return { lat: cittaGenova.lat, lon: cittaGenova.lon };
  
  const cittaImperia = getCittaByNameImperia(nomeCitta);
  if (cittaImperia) return { lat: cittaImperia.lat, lon: cittaImperia.lon };
  
  const cittaLaSpezia = getCittaByNameLaSpezia(nomeCitta);
  if (cittaLaSpezia) return { lat: cittaLaSpezia.lat, lon: cittaLaSpezia.lon };
  
  const cittaSavona = getCittaByNameSavona(nomeCitta);
  if (cittaSavona) return { lat: cittaSavona.lat, lon: cittaSavona.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Genova', 'Imperia', 'La Spezia', 'Savona'];
};
