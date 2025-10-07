// Index file per gestire tutte le province e le loro città
import { 
  CITTA_BARI, 
  getAllCittaNamesBari as getCittaBari,
  CITTA_BRINDISI,
  getAllCittaNamesBrindisi as getCittaBrindisi,
  CITTA_FOGGIA,
  getAllCittaNamesFoggia as getCittaFoggia,
  CITTA_LECCE,
  getAllCittaNamesLecce as getCittaLecce,
  CITTA_TARANTO,
  getAllCittaNamesTaranto as getCittaTaranto,
  getCittaByProvincia as getCittaByProvinciaPuglia
} from '../regioni/puglia/province';
import { CITTA_MILANO, getAllCittaNames as getCittaMilano } from '../regioni/lombardia/province/milano';
import { CITTA_ROMA, getAllCittaNames as getCittaRoma } from '../regioni/lazio/province/roma';
import { getNumeroComuniByRegione } from '../statisticheRegionali';

// Export delle interfacce
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

// Database completo delle città per provincia
export const CITTA_PER_PROVINCIA: Record<string, Citta[]> = {
  "Bari": CITTA_BARI,
  "Brindisi": CITTA_BRINDISI,
  "Foggia": CITTA_FOGGIA,
  "Lecce": CITTA_LECCE,
  "Taranto": CITTA_TARANTO,
  "Milano": CITTA_MILANO,
  "Roma": CITTA_ROMA
};

// Funzioni helper per accedere ai dati
export const getCittaByProvincia = (provincia: string): string[] => {
  // Prima prova con la funzione della Puglia
  const cittaPuglia = getCittaByProvinciaPuglia(provincia);
  if (cittaPuglia.length > 0) {
    return cittaPuglia;
  }
  
  // Fallback al sistema originale
  const citta = CITTA_PER_PROVINCIA[provincia];
  return citta ? citta.map(c => c.nome) : [];
};

export const getCittaConCoordinate = (provincia: string): Citta[] => {
  return CITTA_PER_PROVINCIA[provincia] || [];
};

export const getCoordinateCitta = (nomeCitta: string, provincia?: string): { lat: number; lon: number } | null => {
  if (provincia && CITTA_PER_PROVINCIA[provincia]) {
    const citta = CITTA_PER_PROVINCIA[provincia].find(c => c.nome === nomeCitta);
    if (citta && citta.lat && citta.lon) {
      return { lat: citta.lat, lon: citta.lon };
    }
  }
  
  // Cerca in tutte le province se non specificata
  for (const prov in CITTA_PER_PROVINCIA) {
    const citta = CITTA_PER_PROVINCIA[prov].find(c => c.nome === nomeCitta);
    if (citta && citta.lat && citta.lon) {
      return { lat: citta.lat, lon: citta.lon };
    }
  }
  
  return null;
};

export const getProvinceDisponibili = (): string[] => {
  return Object.keys(CITTA_PER_PROVINCIA).sort();
};

// Funzione per ottenere tutte le città di una provincia specifica
export const getCittaByProvinciaFunction = (provincia: string): string[] => {
  switch (provincia) {
    case "Bari":
      return getCittaBari();
    case "Brindisi":
      return getCittaBrindisi();
    case "Foggia":
      return getCittaFoggia();
    case "Lecce":
      return getCittaLecce();
    case "Taranto":
      return getCittaTaranto();
    case "Milano":
      return getCittaMilano();
    case "Roma":
      return getCittaRoma();
    default:
      return [];
  }
};

// Funzione per ottenere le coordinate di una città
export const getCittaCoordinate = (nomeCitta: string, provincia: string): { lat: number; lon: number } | null => {
  const citta = CITTA_PER_PROVINCIA[provincia];
  if (citta) {
    const found = citta.find(c => c.nome.toLowerCase() === nomeCitta.toLowerCase());
    if (found) {
      return { lat: found.lat, lon: found.lon };
    }
  }
  return null;
};

// Statistiche
export const getStatisticheProvince = () => {
  const stats: Record<string, number> = {};
  for (const provincia in CITTA_PER_PROVINCIA) {
    stats[provincia] = CITTA_PER_PROVINCIA[provincia].length;
  }
  return stats;
};

// Funzione per ottenere il numero di comuni per regione
export const getNumeroComuniRegione = (nomeRegione: string): number | undefined => {
  return getNumeroComuniByRegione(nomeRegione);
};

// Funzione specifica per la Puglia con il numero corretto di comuni
export const getNumeroComuniPuglia = (): number => {
  return getNumeroComuniByRegione("Puglia") || 258;
};
