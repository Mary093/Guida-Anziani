// Import delle province della Campania
import { CITTA_NAPOLI, getCittaByName as getCittaByNameNapoli, getCittaByCap as getCittaByCapNapoli, getAllCittaNames as getAllCittaNamesNapoli } from './napoli';
import { CITTA_SALERNO, getCittaByName as getCittaByNameSalerno, getCittaByCap as getCittaByCapSalerno, getAllCittaNames as getAllCittaNamesSalerno } from './salerno';
import { CITTA_CASERTA, getCittaByName as getCittaByNameCaserta, getCittaByCap as getCittaByCapCaserta, getAllCittaNames as getAllCittaNamesCaserta } from './caserta';
import { CITTA_BENEVENTO, getCittaByName as getCittaByNameBenevento, getCittaByCap as getCittaByCapBenevento, getAllCittaNames as getAllCittaNamesBenevento } from './benevento';
import { CITTA_AVELLINO, getCittaByName as getCittaByNameAvellino, getCittaByCap as getCittaByCapAvellino, getAllCittaNames as getAllCittaNamesAvellino } from './avellino';

// Export delle province della Campania
export { CITTA_NAPOLI, getCittaByNameNapoli, getCittaByCapNapoli, getAllCittaNamesNapoli };
export { CITTA_SALERNO, getCittaByNameSalerno, getCittaByCapSalerno, getAllCittaNamesSalerno };
export { CITTA_CASERTA, getCittaByNameCaserta, getCittaByCapCaserta, getAllCittaNamesCaserta };
export { CITTA_BENEVENTO, getCittaByNameBenevento, getCittaByCapBenevento, getAllCittaNamesBenevento };
export { CITTA_AVELLINO, getCittaByNameAvellino, getCittaByCapAvellino, getAllCittaNamesAvellino };

// Funzioni helper per la Campania
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'napoli':
    case 'na':
      return getAllCittaNamesNapoli();
    case 'salerno':
    case 'sa':
      return getAllCittaNamesSalerno();
    case 'caserta':
    case 'ce':
      return getAllCittaNamesCaserta();
    case 'benevento':
    case 'bn':
      return getAllCittaNamesBenevento();
    case 'avellino':
    case 'av':
      return getAllCittaNamesAvellino();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'napoli':
      case 'na':
        const cittaNapoli = getCittaByNameNapoli(nomeCitta);
        if (cittaNapoli) return { lat: cittaNapoli.lat, lon: cittaNapoli.lon };
        break;
      case 'salerno':
      case 'sa':
        const cittaSalerno = getCittaByNameSalerno(nomeCitta);
        if (cittaSalerno) return { lat: cittaSalerno.lat, lon: cittaSalerno.lon };
        break;
      case 'caserta':
      case 'ce':
        const cittaCaserta = getCittaByNameCaserta(nomeCitta);
        if (cittaCaserta) return { lat: cittaCaserta.lat, lon: cittaCaserta.lon };
        break;
      case 'benevento':
      case 'bn':
        const cittaBenevento = getCittaByNameBenevento(nomeCitta);
        if (cittaBenevento) return { lat: cittaBenevento.lat, lon: cittaBenevento.lon };
        break;
      case 'avellino':
      case 'av':
        const cittaAvellino = getCittaByNameAvellino(nomeCitta);
        if (cittaAvellino) return { lat: cittaAvellino.lat, lon: cittaAvellino.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaNapoli = getCittaByNameNapoli(nomeCitta);
  if (cittaNapoli) return { lat: cittaNapoli.lat, lon: cittaNapoli.lon };
  
  const cittaSalerno = getCittaByNameSalerno(nomeCitta);
  if (cittaSalerno) return { lat: cittaSalerno.lat, lon: cittaSalerno.lon };
  
  const cittaCaserta = getCittaByNameCaserta(nomeCitta);
  if (cittaCaserta) return { lat: cittaCaserta.lat, lon: cittaCaserta.lon };
  
  const cittaBenevento = getCittaByNameBenevento(nomeCitta);
  if (cittaBenevento) return { lat: cittaBenevento.lat, lon: cittaBenevento.lon };
  
  const cittaAvellino = getCittaByNameAvellino(nomeCitta);
  if (cittaAvellino) return { lat: cittaAvellino.lat, lon: cittaAvellino.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Napoli', 'Salerno', 'Caserta', 'Benevento', 'Avellino'];
};
