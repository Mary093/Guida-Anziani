// Elenco completo di tutti i comuni presenti nel database per regione
import { struttureSanitarie, REGIONI } from './strutture';

export interface ComuneInfo {
  nome: string;
  provincia: string;
  regione: string;
  cap: string;
  numeroStrutture: number;
  tipologieStrutture: string[];
}

export interface ComuniPerRegione {
  regione: string;
  numeroComuni: number;
  comuni: ComuneInfo[];
}

// Funzione per ottenere tutti i comuni unici dal database
export const getComuniFromDatabase = (): ComuneInfo[] => {
  const comuniMap = new Map<string, ComuneInfo>();
  
  struttureSanitarie.forEach(struttura => {
    const key = `${struttura.citta}-${struttura.provincia}-${struttura.regione}`;
    
    if (comuniMap.has(key)) {
      const comune = comuniMap.get(key)!;
      comune.numeroStrutture++;
      if (!comune.tipologieStrutture.includes(struttura.tipologia)) {
        comune.tipologieStrutture.push(struttura.tipologia);
      }
    } else {
      comuniMap.set(key, {
        nome: struttura.citta,
        provincia: struttura.provincia,
        regione: struttura.regione,
        cap: struttura.cap,
        numeroStrutture: 1,
        tipologieStrutture: [struttura.tipologia]
      });
    }
  });
  
  return Array.from(comuniMap.values()).sort((a, b) => {
    if (a.regione !== b.regione) {
      return a.regione.localeCompare(b.regione);
    }
    if (a.provincia !== b.provincia) {
      return a.provincia.localeCompare(b.provincia);
    }
    return a.nome.localeCompare(b.nome);
  });
};

// Funzione per ottenere i comuni raggruppati per regione
export const getComuniPerRegione = (): ComuniPerRegione[] => {
  const tuttiComuni = getComuniFromDatabase();
  const comuniPerRegione: ComuniPerRegione[] = [];
  
  REGIONI.forEach(regione => {
    const comuniRegione = tuttiComuni.filter(comune => comune.regione === regione);
    if (comuniRegione.length > 0) {
      comuniPerRegione.push({
        regione,
        numeroComuni: comuniRegione.length,
        comuni: comuniRegione
      });
    }
  });
  
  return comuniPerRegione.sort((a, b) => b.numeroComuni - a.numeroComuni);
};

// Funzione per ottenere i comuni di una specifica regione
export const getComuniByRegione = (nomeRegione: string): ComuneInfo[] => {
  return getComuniFromDatabase().filter(comune => 
    comune.regione.toLowerCase() === nomeRegione.toLowerCase()
  );
};

// Funzione per ottenere statistiche sui comuni
export const getStatisticheComuni = () => {
  const tuttiComuni = getComuniFromDatabase();
  const comuniPerRegione = getComuniPerRegione();
  
  const totaleComuni = tuttiComuni.length;
  const regioniConComuni = comuniPerRegione.length;
  
  // Top 10 regioni per numero di comuni
  const topRegioni = comuniPerRegione.slice(0, 10);
  
  // Comuni con più strutture
  const comuniConPiuStrutture = tuttiComuni
    .sort((a, b) => b.numeroStrutture - a.numeroStrutture)
    .slice(0, 10);
  
  // Distribuzione per provincia
  const comuniPerProvincia: Record<string, number> = {};
  tuttiComuni.forEach(comune => {
    const chiave = `${comune.provincia} (${comune.regione})`;
    comuniPerProvincia[chiave] = (comuniPerProvincia[chiave] || 0) + 1;
  });
  
  return {
    totaleComuni,
    regioniConComuni,
    topRegioni,
    comuniConPiuStrutture,
    comuniPerProvincia,
    comuniPerRegione
  };
};

// Funzione per cercare un comune specifico
export const cercaComune = (nomeComune: string): ComuneInfo[] => {
  const nomeLower = nomeComune.toLowerCase();
  return getComuniFromDatabase().filter(comune => 
    comune.nome.toLowerCase().includes(nomeLower)
  );
};

// Funzione per ottenere comuni per provincia
export const getComuniByProvincia = (nomeProvincia: string): ComuneInfo[] => {
  return getComuniFromDatabase().filter(comune => 
    comune.provincia.toLowerCase() === nomeProvincia.toLowerCase()
  );
};

// Export delle funzioni principali
export const elencoComuniDatabase = {
  getComuniFromDatabase,
  getComuniPerRegione,
  getComuniByRegione,
  getStatisticheComuni,
  cercaComune,
  getComuniByProvincia
};

