// Import delle province della Calabria
import { CITTA_COSENZA, getCittaByName as getCittaByNameCosenza, getCittaByCap as getCittaByCapCosenza, getAllCittaNames as getAllCittaNamesCosenza } from './cosenza';
import { CITTA_CATANZARO, getCittaByName as getCittaByNameCatanzaro, getCittaByCap as getCittaByCapCatanzaro, getAllCittaNames as getAllCittaNamesCatanzaro } from './catanzaro';
import { CITTA_REGGIO_CALABRIA, getCittaByName as getCittaByNameReggioCalabria, getCittaByCap as getCittaByCapReggioCalabria, getAllCittaNames as getAllCittaNamesReggioCalabria } from './reggio-calabria';
import { CITTA_VIBO_VALENTIA, getCittaByName as getCittaByNameViboValentia, getCittaByCap as getCittaByCapViboValentia, getAllCittaNames as getAllCittaNamesViboValentia } from './vibo-valentia';
import { CITTA_CROTONE, getCittaByName as getCittaByNameCrotone, getCittaByCap as getCittaByCapCrotone, getAllCittaNames as getAllCittaNamesCrotone } from './crotone';

// Export delle province della Calabria
export { CITTA_COSENZA, getCittaByNameCosenza, getCittaByCapCosenza, getAllCittaNamesCosenza };
export { CITTA_CATANZARO, getCittaByNameCatanzaro, getCittaByCapCatanzaro, getAllCittaNamesCatanzaro };
export { CITTA_REGGIO_CALABRIA, getCittaByNameReggioCalabria, getCittaByCapReggioCalabria, getAllCittaNamesReggioCalabria };
export { CITTA_VIBO_VALENTIA, getCittaByNameViboValentia, getCittaByCapViboValentia, getAllCittaNamesViboValentia };
export { CITTA_CROTONE, getCittaByNameCrotone, getCittaByCapCrotone, getAllCittaNamesCrotone };

// Funzioni helper per la Calabria
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'cosenza':
    case 'cs':
      return getAllCittaNamesCosenza();
    case 'catanzaro':
    case 'cz':
      return getAllCittaNamesCatanzaro();
    case 'reggio calabria':
    case 'reggio di calabria':
    case 'rc':
      return getAllCittaNamesReggioCalabria();
    case 'vibo valentia':
    case 'vv':
      return getAllCittaNamesViboValentia();
    case 'crotone':
    case 'kr':
      return getAllCittaNamesCrotone();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'cosenza':
      case 'cs':
        const cittaCosenza = getCittaByNameCosenza(nomeCitta);
        if (cittaCosenza) return { lat: cittaCosenza.lat, lon: cittaCosenza.lon };
        break;
      case 'catanzaro':
      case 'cz':
        const cittaCatanzaro = getCittaByNameCatanzaro(nomeCitta);
        if (cittaCatanzaro) return { lat: cittaCatanzaro.lat, lon: cittaCatanzaro.lon };
        break;
      case 'reggio calabria':
      case 'reggio di calabria':
      case 'rc':
        const cittaReggioCalabria = getCittaByNameReggioCalabria(nomeCitta);
        if (cittaReggioCalabria) return { lat: cittaReggioCalabria.lat, lon: cittaReggioCalabria.lon };
        break;
      case 'vibo valentia':
      case 'vv':
        const cittaViboValentia = getCittaByNameViboValentia(nomeCitta);
        if (cittaViboValentia) return { lat: cittaViboValentia.lat, lon: cittaViboValentia.lon };
        break;
      case 'crotone':
      case 'kr':
        const cittaCrotone = getCittaByNameCrotone(nomeCitta);
        if (cittaCrotone) return { lat: cittaCrotone.lat, lon: cittaCrotone.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaCosenza = getCittaByNameCosenza(nomeCitta);
  if (cittaCosenza) return { lat: cittaCosenza.lat, lon: cittaCosenza.lon };
  
  const cittaCatanzaro = getCittaByNameCatanzaro(nomeCitta);
  if (cittaCatanzaro) return { lat: cittaCatanzaro.lat, lon: cittaCatanzaro.lon };
  
  const cittaReggioCalabria = getCittaByNameReggioCalabria(nomeCitta);
  if (cittaReggioCalabria) return { lat: cittaReggioCalabria.lat, lon: cittaReggioCalabria.lon };
  
  const cittaViboValentia = getCittaByNameViboValentia(nomeCitta);
  if (cittaViboValentia) return { lat: cittaViboValentia.lat, lon: cittaViboValentia.lon };
  
  const cittaCrotone = getCittaByNameCrotone(nomeCitta);
  if (cittaCrotone) return { lat: cittaCrotone.lat, lon: cittaCrotone.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Cosenza', 'Catanzaro', 'Reggio Calabria', 'Vibo Valentia', 'Crotone'];
};
