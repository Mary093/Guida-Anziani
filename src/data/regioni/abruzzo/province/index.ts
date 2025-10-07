// Import delle province dell'Abruzzo
import { CITTA_CHIETI, getCittaByName as getCittaByNameChieti, getCittaByCap as getCittaByCapChieti, getAllCittaNames as getAllCittaNamesChieti } from './chieti';
import { CITTA_LAQUILA, getCittaByName as getCittaByNameLaquila, getCittaByCap as getCittaByCapLaquila, getAllCittaNames as getAllCittaNamesLaquila } from './l-aquila';
import { CITTA_TERAMO, getCittaByName as getCittaByNameTeramo, getCittaByCap as getCittaByCapTeramo, getAllCittaNames as getAllCittaNamesTeramo } from './teramo';
import { CITTA_PESCARA, getCittaByName as getCittaByNamePescara, getCittaByCap as getCittaByCapPescara, getAllCittaNames as getAllCittaNamesPescara } from './pescara';

// Export delle province dell'Abruzzo
export { CITTA_CHIETI, getCittaByNameChieti, getCittaByCapChieti, getAllCittaNamesChieti };
export { CITTA_LAQUILA, getCittaByNameLaquila, getCittaByCapLaquila, getAllCittaNamesLaquila };
export { CITTA_TERAMO, getCittaByNameTeramo, getCittaByCapTeramo, getAllCittaNamesTeramo };
export { CITTA_PESCARA, getCittaByNamePescara, getCittaByCapPescara, getAllCittaNamesPescara };

// Funzioni helper per l'Abruzzo
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'chieti':
    case 'ch':
      return getAllCittaNamesChieti();
    case "l'aquila":
    case 'aquila':
    case 'aq':
      return getAllCittaNamesLaquila();
    case 'teramo':
    case 'te':
      return getAllCittaNamesTeramo();
    case 'pescara':
    case 'pe':
      return getAllCittaNamesPescara();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'chieti':
      case 'ch':
        const cittaChieti = getCittaByNameChieti(nomeCitta);
        if (cittaChieti) return { lat: cittaChieti.lat, lon: cittaChieti.lon };
        break;
      case "l'aquila":
      case 'aquila':
      case 'aq':
        const cittaLaquila = getCittaByNameLaquila(nomeCitta);
        if (cittaLaquila) return { lat: cittaLaquila.lat, lon: cittaLaquila.lon };
        break;
      case 'teramo':
      case 'te':
        const cittaTeramo = getCittaByNameTeramo(nomeCitta);
        if (cittaTeramo) return { lat: cittaTeramo.lat, lon: cittaTeramo.lon };
        break;
      case 'pescara':
      case 'pe':
        const cittaPescara = getCittaByNamePescara(nomeCitta);
        if (cittaPescara) return { lat: cittaPescara.lat, lon: cittaPescara.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaChieti = getCittaByNameChieti(nomeCitta);
  if (cittaChieti) return { lat: cittaChieti.lat, lon: cittaChieti.lon };
  
  const cittaLaquila = getCittaByNameLaquila(nomeCitta);
  if (cittaLaquila) return { lat: cittaLaquila.lat, lon: cittaLaquila.lon };
  
  const cittaTeramo = getCittaByNameTeramo(nomeCitta);
  if (cittaTeramo) return { lat: cittaTeramo.lat, lon: cittaTeramo.lon };
  
  const cittaPescara = getCittaByNamePescara(nomeCitta);
  if (cittaPescara) return { lat: cittaPescara.lat, lon: cittaPescara.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Chieti', "L'Aquila", 'Teramo', 'Pescara'];
};
