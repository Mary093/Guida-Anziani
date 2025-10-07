// Import delle province del Friuli-Venezia Giulia
import { CITTA_UDINE, getCittaByName as getCittaByNameUdine, getCittaByCap as getCittaByCapUdine, getAllCittaNames as getAllCittaNamesUdine } from './udine';
import { CITTA_GORIZIA, getCittaByName as getCittaByNameGorizia, getCittaByCap as getCittaByCapGorizia, getAllCittaNames as getAllCittaNamesGorizia } from './gorizia';
import { CITTA_TRIESTE, getCittaByName as getCittaByNameTrieste, getCittaByCap as getCittaByCapTrieste, getAllCittaNames as getAllCittaNamesTrieste } from './trieste';
import { CITTA_PORDENONE, getCittaByName as getCittaByNamePordenone, getCittaByCap as getCittaByCapPordenone, getAllCittaNames as getAllCittaNamesPordenone } from './pordenone';

// Export delle province del Friuli-Venezia Giulia
export { CITTA_UDINE, getCittaByNameUdine, getCittaByCapUdine, getAllCittaNamesUdine };
export { CITTA_GORIZIA, getCittaByNameGorizia, getCittaByCapGorizia, getAllCittaNamesGorizia };
export { CITTA_TRIESTE, getCittaByNameTrieste, getCittaByCapTrieste, getAllCittaNamesTrieste };
export { CITTA_PORDENONE, getCittaByNamePordenone, getCittaByCapPordenone, getAllCittaNamesPordenone };

// Funzioni helper per il Friuli-Venezia Giulia
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'udine':
    case 'ud':
      return getAllCittaNamesUdine();
    case 'gorizia':
    case 'go':
      return getAllCittaNamesGorizia();
    case 'trieste':
    case 'ts':
      return getAllCittaNamesTrieste();
    case 'pordenone':
    case 'pn':
      return getAllCittaNamesPordenone();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'udine':
      case 'ud':
        const cittaUdine = getCittaByNameUdine(nomeCitta);
        if (cittaUdine) return { lat: cittaUdine.lat, lon: cittaUdine.lon };
        break;
      case 'gorizia':
      case 'go':
        const cittaGorizia = getCittaByNameGorizia(nomeCitta);
        if (cittaGorizia) return { lat: cittaGorizia.lat, lon: cittaGorizia.lon };
        break;
      case 'trieste':
      case 'ts':
        const cittaTrieste = getCittaByNameTrieste(nomeCitta);
        if (cittaTrieste) return { lat: cittaTrieste.lat, lon: cittaTrieste.lon };
        break;
      case 'pordenone':
      case 'pn':
        const cittaPordenone = getCittaByNamePordenone(nomeCitta);
        if (cittaPordenone) return { lat: cittaPordenone.lat, lon: cittaPordenone.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaUdine = getCittaByNameUdine(nomeCitta);
  if (cittaUdine) return { lat: cittaUdine.lat, lon: cittaUdine.lon };
  
  const cittaGorizia = getCittaByNameGorizia(nomeCitta);
  if (cittaGorizia) return { lat: cittaGorizia.lat, lon: cittaGorizia.lon };
  
  const cittaTrieste = getCittaByNameTrieste(nomeCitta);
  if (cittaTrieste) return { lat: cittaTrieste.lat, lon: cittaTrieste.lon };
  
  const cittaPordenone = getCittaByNamePordenone(nomeCitta);
  if (cittaPordenone) return { lat: cittaPordenone.lat, lon: cittaPordenone.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Udine', 'Gorizia', 'Trieste', 'Pordenone'];
};
