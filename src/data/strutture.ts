export type TipologiaStruttura =
  | "Ospedale"
  | "ASL"
  | "Ambulatorio"
  | "Farmacia"
  | "CUP"
  | "Autoscuola"
  | "Motorizzazione";

export type StrutturaSanitaria = {
  id: string;
  nome: string;
  tipologia: TipologiaStruttura;
  indirizzo: string;
  citta: string;
  provincia: string;
  regione: string;
  cap: string;
  telefono?: string;
  orari?: string;
  servizi: string[];
  lat?: number;  // Latitudine GPS
  lon?: number;  // Longitudine GPS
  geocoded?: boolean; // Se è stata geocodificata
};

export const TIPOLOGIE: TipologiaStruttura[] = [
  "Ospedale",
  "ASL",
  "Ambulatorio",
  "Farmacia",
  "CUP",
  "Autoscuola",
  "Motorizzazione",
];

export const REGIONI = [
  "Abruzzo",
  "Basilicata",
  "Calabria",
  "Campania",
  "Emilia-Romagna",
  "Friuli-Venezia Giulia",
  "Lazio",
  "Liguria",
  "Lombardia",
  "Marche",
  "Molise",
  "Piemonte",
  "Puglia",
  "Sardegna",
  "Sicilia",
  "Toscana",
  "Trentino-Alto Adige",
  "Umbria",
  "Valle d'Aosta",
  "Veneto",
];

// Import delle strutture regionali
import { struttureLazio } from './regioni/lazio/strutture/lazio';
import { struttureLombardia } from './regioni/lombardia/strutture/lombardia';
import { strutturePuglia } from './regioni/puglia/puglia';
import { struttureCampania } from './regioni/campania/strutture/campania';
import { struttureSicilia } from './regioni/sicilia/strutture/sicilia';
import { struttureToscana } from './regioni/toscana/strutture/toscana';
import { struttureEmiliaRomagna } from './regioni/emilia-romagna/strutture/emilia-romagna';
import { struttureVeneto } from './regioni/veneto/strutture/veneto';
import { strutturePiemonte } from './regioni/piemonte/strutture/piemonte';
import { struttureSardegna } from './regioni/sardegna/strutture/sardegna';
import { struttureLiguria } from './regioni/liguria/strutture/liguria';
import { struttureCalabria } from './regioni/calabria/strutture/calabria';
import { struttureBasilicata } from './regioni/basilicata/strutture/basilicata';
import { struttureMarche } from './regioni/marche/strutture/marche';
import { struttureUmbria } from './regioni/umbria/strutture/umbria';
import { struttureFriuliVeneziaGiulia } from './regioni/friuli-venezia-giulia/strutture/friuli-venezia-giulia';
import { struttureAbruzzo } from './regioni/abruzzo/strutture/abruzzo';
import { struttureMolise } from './regioni/molise/strutture/molise';
import { struttureValleDAosta } from './regioni/valle-d-aosta/strutture/valle-d-aosta';
import { struttureTrentinoAltoAdige } from './regioni/trentino-alto-adige/strutture/trentino-alto-adige';
import { getNumeroComuniByRegione } from './statisticheRegionali';

// Combinazione di tutte le strutture regionali
export const struttureSanitarie: StrutturaSanitaria[] = [
  ...struttureLazio,
  ...struttureLombardia,
  ...strutturePuglia,
  ...struttureCampania,
  ...struttureSicilia,
  ...struttureToscana,
  ...struttureEmiliaRomagna,
  ...struttureVeneto,
  ...strutturePiemonte,
  ...struttureSardegna,
  ...struttureLiguria,
  ...struttureCalabria,
  ...struttureBasilicata,
  ...struttureMarche,
  ...struttureUmbria,
  ...struttureFriuliVeneziaGiulia,
  ...struttureAbruzzo,
  ...struttureMolise,
  ...struttureValleDAosta,
  ...struttureTrentinoAltoAdige,
];


// Funzioni helper per filtrare le strutture
export const getStruttureByRegione = (regione: string): StrutturaSanitaria[] => {
  return struttureSanitarie.filter(struttura => struttura.regione === regione);
};

export const getStruttureByProvincia = (provincia: string): StrutturaSanitaria[] => {
  return struttureSanitarie.filter(struttura => struttura.provincia === provincia);
};

export const getStruttureByTipologia = (tipologia: TipologiaStruttura): StrutturaSanitaria[] => {
  return struttureSanitarie.filter(struttura => struttura.tipologia === tipologia);
};

export const getStruttureByRegioneAndProvincia = (regione: string, provincia: string): StrutturaSanitaria[] => {
  return struttureSanitarie.filter(struttura => 
    struttura.regione === regione && struttura.provincia === provincia
  );
};

export const getStruttureByRegioneAndTipologia = (regione: string, tipologia: TipologiaStruttura): StrutturaSanitaria[] => {
  return struttureSanitarie.filter(struttura => 
    struttura.regione === regione && struttura.tipologia === tipologia
  );
};

export const getProvinceByRegione = (regione: string): string[] => {
  const province = struttureSanitarie
    .filter(struttura => struttura.regione === regione)
    .map(struttura => struttura.provincia);
  return [...new Set(province)].sort();
};

export const getCittaByRegione = (regione: string): string[] => {
  const citta = struttureSanitarie
    .filter(struttura => struttura.regione === regione)
    .map(struttura => struttura.citta);
  return [...new Set(citta)].sort();
};

export const getCittaByProvincia = (provincia: string): string[] => {
  const citta = struttureSanitarie
    .filter(struttura => struttura.provincia === provincia)
    .map(struttura => struttura.citta);
  return [...new Set(citta)].sort();
};

export const getProvinciaByCitta = (citta: string): string[] => {
  const province = struttureSanitarie
    .filter(struttura => struttura.citta.toLowerCase() === citta.toLowerCase())
    .map(struttura => struttura.provincia);
  return [...new Set(province)].sort();
};

// Funzione per geocoding di una struttura con strategia a cascata
export const geocodeStruttura = async (struttura: StrutturaSanitaria): Promise<{ lat: number; lon: number } | null> => {
  const queries = [
    // Tentativo 1: Nome specifico + indirizzo + città
    `${struttura.nome} ${struttura.indirizzo} ${struttura.citta} Italia`,
    // Tentativo 2: Solo indirizzo + città
    `${struttura.indirizzo} ${struttura.citta} Italia`,
    // Tentativo 3: Solo città (centro città)
    `${struttura.citta} Italia`,
    // Tentativo 4: CAP + città (per piccole località)
    `${struttura.cap} ${struttura.citta} Italia`
  ];

  for (let i = 0; i < queries.length; i++) {
    try {
      const query = queries[i];
      const encodedQuery = encodeURIComponent(query);
      
      console.log(`🔍 Geocoding (tentativo ${i + 1}): ${query}`);
      
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodedQuery}&limit=1&countrycodes=it`,
        {
          headers: {
            'User-Agent': 'ProgettoReactAnziani/1.0'
          }
        }
      );
      
      if (!response.ok) {
        console.warn(`❌ Geocoding failed (tentativo ${i + 1}): HTTP ${response.status}`);
        continue;
      }
      
      const data = await response.json();
      
      if (data && data.length > 0) {
        const result = data[0];
        const accuracy = result.importance || 0;
        
        // Se è solo il centro città (tentativo 3), accettiamo solo se è molto accurato
        if (i === 2 && accuracy < 0.3) {
          console.log(`⚠️ Centro città non abbastanza accurato per ${struttura.citta}`);
          continue;
        }
        
        // Se è CAP + città (tentativo 4), accettiamo solo se è abbastanza accurato
        if (i === 3 && accuracy < 0.2) {
          console.log(`⚠️ CAP + città non abbastanza accurato per ${struttura.cap} ${struttura.citta}`);
          continue;
        }
        
        console.log(`✅ Geocoded (tentativo ${i + 1}): ${struttura.nome} → ${result.lat}, ${result.lon}`);
        return {
          lat: parseFloat(result.lat),
          lon: parseFloat(result.lon)
        };
      }
      
      console.log(`❌ No results (tentativo ${i + 1}): ${query}`);
      
    } catch (error) {
      console.warn(`❌ Geocoding error (tentativo ${i + 1}):`, error);
    }
    
    // Pausa tra i tentativi
    if (i < queries.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  console.warn(`❌ Tutti i tentativi falliti per: ${struttura.nome} in ${struttura.citta}`);
  return null;
};

// Funzione per geocoding batch (con rate limiting)
export const geocodeStrutture = async (
  strutture: StrutturaSanitaria[],
  onProgress?: (completed: number, total: number) => void
): Promise<StrutturaSanitaria[]> => {
  const results: StrutturaSanitaria[] = [];
  
  for (let i = 0; i < strutture.length; i++) {
    const struttura = strutture[i];
    
    // Skip se già geocodificata
    if (struttura.geocoded && struttura.lat && struttura.lon) {
      results.push(struttura);
      onProgress?.(i + 1, strutture.length);
      continue;
    }
    
    const coords = await geocodeStruttura(struttura);
    
    if (coords) {
      results.push({
        ...struttura,
        lat: coords.lat,
        lon: coords.lon,
        geocoded: true
      });
    } else {
      results.push(struttura);
    }
    
    onProgress?.(i + 1, strutture.length);
    
    // Rate limiting: 1 richiesta al secondo
    if (i < strutture.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  return results;
};

// Funzioni per le statistiche regionali
export const getNumeroComuniRegione = (nomeRegione: string): number | undefined => {
  return getNumeroComuniByRegione(nomeRegione);
};

export const getNumeroComuniPuglia = (): number => {
  return getNumeroComuniByRegione("Puglia") || 258;
};

export const getStatisticheRegionali = () => {
  const stats: Record<string, number> = {};
  REGIONI.forEach(regione => {
    const numeroComuni = getNumeroComuniByRegione(regione);
    if (numeroComuni) {
      stats[regione] = numeroComuni;
    }
  });
  return stats;
};


