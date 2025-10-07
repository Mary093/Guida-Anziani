// Import delle province del Lazio
import { CITTA_ROMA, getCittaByName as getCittaByNameRoma, getCittaByCap as getCittaByCapRoma, getAllCittaNames as getAllCittaNamesRoma } from './roma';
import { CITTA_FROSINONE, getCittaByName as getCittaByNameFrosinone, getCittaByCap as getCittaByCapFrosinone, getAllCittaNames as getAllCittaNamesFrosinone } from './frosinone';
import { CITTA_LATINA, getCittaByName as getCittaByNameLatina, getCittaByCap as getCittaByCapLatina, getAllCittaNames as getAllCittaNamesLatina } from './latina';
import { CITTA_RIETI, getCittaByName as getCittaByNameRieti, getCittaByCap as getCittaByCapRieti, getAllCittaNames as getAllCittaNamesRieti } from './rieti';
import { CITTA_VITERBO, getCittaByName as getCittaByNameViterbo, getCittaByCap as getCittaByCapViterbo, getAllCittaNames as getAllCittaNamesViterbo } from './viterbo';

// Export delle province del Lazio
export { CITTA_ROMA, getCittaByNameRoma, getCittaByCapRoma, getAllCittaNamesRoma };
export { CITTA_FROSINONE, getCittaByNameFrosinone, getCittaByCapFrosinone, getAllCittaNamesFrosinone };
export { CITTA_LATINA, getCittaByNameLatina, getCittaByCapLatina, getAllCittaNamesLatina };
export { CITTA_RIETI, getCittaByNameRieti, getCittaByCapRieti, getAllCittaNamesRieti };
export { CITTA_VITERBO, getCittaByNameViterbo, getCittaByCapViterbo, getAllCittaNamesViterbo };

// Funzioni helper per il Lazio
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'roma':
    case 'rm':
      return getAllCittaNamesRoma();
    case 'frosinone':
    case 'fr':
      return getAllCittaNamesFrosinone();
    case 'latina':
    case 'lt':
      return getAllCittaNamesLatina();
    case 'rieti':
    case 'ri':
      return getAllCittaNamesRieti();
    case 'viterbo':
    case 'vt':
      return getAllCittaNamesViterbo();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'roma':
      case 'rm':
        const cittaRoma = getCittaByNameRoma(nomeCitta);
        if (cittaRoma) return { lat: cittaRoma.lat, lon: cittaRoma.lon };
        break;
      case 'frosinone':
      case 'fr':
        const cittaFrosinone = getCittaByNameFrosinone(nomeCitta);
        if (cittaFrosinone) return { lat: cittaFrosinone.lat, lon: cittaFrosinone.lon };
        break;
      case 'latina':
      case 'lt':
        const cittaLatina = getCittaByNameLatina(nomeCitta);
        if (cittaLatina) return { lat: cittaLatina.lat, lon: cittaLatina.lon };
        break;
      case 'rieti':
      case 'ri':
        const cittaRieti = getCittaByNameRieti(nomeCitta);
        if (cittaRieti) return { lat: cittaRieti.lat, lon: cittaRieti.lon };
        break;
      case 'viterbo':
      case 'vt':
        const cittaViterbo = getCittaByNameViterbo(nomeCitta);
        if (cittaViterbo) return { lat: cittaViterbo.lat, lon: cittaViterbo.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaRoma = getCittaByNameRoma(nomeCitta);
  if (cittaRoma) return { lat: cittaRoma.lat, lon: cittaRoma.lon };
  
  const cittaFrosinone = getCittaByNameFrosinone(nomeCitta);
  if (cittaFrosinone) return { lat: cittaFrosinone.lat, lon: cittaFrosinone.lon };
  
  const cittaLatina = getCittaByNameLatina(nomeCitta);
  if (cittaLatina) return { lat: cittaLatina.lat, lon: cittaLatina.lon };
  
  const cittaRieti = getCittaByNameRieti(nomeCitta);
  if (cittaRieti) return { lat: cittaRieti.lat, lon: cittaRieti.lon };
  
  const cittaViterbo = getCittaByNameViterbo(nomeCitta);
  if (cittaViterbo) return { lat: cittaViterbo.lat, lon: cittaViterbo.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Roma', 'Frosinone', 'Latina', 'Rieti', 'Viterbo'];
};
