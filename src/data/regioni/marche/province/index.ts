// Import delle province delle Marche
import { CITTA_ANCONA, getCittaByName as getCittaByNameAncona, getCittaByCap as getCittaByCapAncona, getAllCittaNames as getAllCittaNamesAncona } from './ancona';
import { CITTA_FERMO, getCittaByName as getCittaByNameFermo, getCittaByCap as getCittaByCapFermo, getAllCittaNames as getAllCittaNamesFermo } from './fermo';
import { CITTA_MACERATA, getCittaByName as getCittaByNameMacerata, getCittaByCap as getCittaByCapMacerata, getAllCittaNames as getAllCittaNamesMacerata } from './macerata';
import { CITTA_PESARO_URBINO, getCittaByName as getCittaByNamePesaroUrbino, getCittaByCap as getCittaByCapPesaroUrbino, getAllCittaNames as getAllCittaNamesPesaroUrbino } from './pesaro-urbino';
import { CITTA_ASCOLI_PICENO, getCittaByName as getCittaByNameAscoliPiceno, getCittaByCap as getCittaByCapAscoliPiceno, getAllCittaNames as getAllCittaNamesAscoliPiceno } from './ascoli-piceno';

// Export delle province delle Marche
export { CITTA_ANCONA, getCittaByNameAncona, getCittaByCapAncona, getAllCittaNamesAncona };
export { CITTA_FERMO, getCittaByNameFermo, getCittaByCapFermo, getAllCittaNamesFermo };
export { CITTA_MACERATA, getCittaByNameMacerata, getCittaByCapMacerata, getAllCittaNamesMacerata };
export { CITTA_PESARO_URBINO, getCittaByNamePesaroUrbino, getCittaByCapPesaroUrbino, getAllCittaNamesPesaroUrbino };
export { CITTA_ASCOLI_PICENO, getCittaByNameAscoliPiceno, getCittaByCapAscoliPiceno, getAllCittaNamesAscoliPiceno };

// Funzioni helper per le Marche
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'ancona':
    case 'an':
      return getAllCittaNamesAncona();
    case 'fermo':
    case 'fm':
      return getAllCittaNamesFermo();
    case 'macerata':
    case 'mc':
      return getAllCittaNamesMacerata();
    case 'pesaro e urbino':
    case 'pesaro-urbino':
    case 'pu':
      return getAllCittaNamesPesaroUrbino();
    case 'ascoli piceno':
    case 'ascoli-piceno':
    case 'ap':
      return getAllCittaNamesAscoliPiceno();
    default:
      return [];
  }
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  // Se è specificata la provincia, cerca solo in quella provincia
  if (provincia) {
    switch (provincia.toLowerCase()) {
      case 'ancona':
      case 'an':
        const cittaAncona = getCittaByNameAncona(nomeCitta);
        if (cittaAncona) return { lat: cittaAncona.lat, lon: cittaAncona.lon };
        break;
      case 'fermo':
      case 'fm':
        const cittaFermo = getCittaByNameFermo(nomeCitta);
        if (cittaFermo) return { lat: cittaFermo.lat, lon: cittaFermo.lon };
        break;
      case 'macerata':
      case 'mc':
        const cittaMacerata = getCittaByNameMacerata(nomeCitta);
        if (cittaMacerata) return { lat: cittaMacerata.lat, lon: cittaMacerata.lon };
        break;
      case 'pesaro e urbino':
      case 'pesaro-urbino':
      case 'pu':
        const cittaPesaroUrbino = getCittaByNamePesaroUrbino(nomeCitta);
        if (cittaPesaroUrbino) return { lat: cittaPesaroUrbino.lat, lon: cittaPesaroUrbino.lon };
        break;
      case 'ascoli piceno':
      case 'ascoli-piceno':
      case 'ap':
        const cittaAscoliPiceno = getCittaByNameAscoliPiceno(nomeCitta);
        if (cittaAscoliPiceno) return { lat: cittaAscoliPiceno.lat, lon: cittaAscoliPiceno.lon };
        break;
    }
    return null;
  }
  
  // Se non è specificata la provincia, cerca in tutte le province
  const cittaAncona = getCittaByNameAncona(nomeCitta);
  if (cittaAncona) return { lat: cittaAncona.lat, lon: cittaAncona.lon };
  
  const cittaFermo = getCittaByNameFermo(nomeCitta);
  if (cittaFermo) return { lat: cittaFermo.lat, lon: cittaFermo.lon };
  
  const cittaMacerata = getCittaByNameMacerata(nomeCitta);
  if (cittaMacerata) return { lat: cittaMacerata.lat, lon: cittaMacerata.lon };
  
  const cittaPesaroUrbino = getCittaByNamePesaroUrbino(nomeCitta);
  if (cittaPesaroUrbino) return { lat: cittaPesaroUrbino.lat, lon: cittaPesaroUrbino.lon };
  
  const cittaAscoliPiceno = getCittaByNameAscoliPiceno(nomeCitta);
  if (cittaAscoliPiceno) return { lat: cittaAscoliPiceno.lat, lon: cittaAscoliPiceno.lon };
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return ['Ancona', 'Fermo', 'Macerata', 'Pesaro e Urbino', 'Ascoli Piceno'];
};
