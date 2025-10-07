// Statistiche del database delle strutture sanitarie
import { struttureSanitarie, REGIONI, TIPOLOGIE } from './strutture';
import { getNumeroComuniByRegione } from './statisticheRegionali';

export interface StatisticheDatabase {
  totaleStrutture: number;
  strutturePerRegione: Record<string, number>;
  strutturePerTipologia: Record<string, number>;
  strutturePerProvincia: Record<string, number>;
  struttureGeocodificate: number;
  struttureNonGeocodificate: number;
  percentualeGeocodificazione: number;
  totaleServizi: number;
  serviziPiuComuni: Array<{ servizio: string; count: number }>;
  regioniConPiuStrutture: Array<{ regione: string; count: number; percentuale: number }>;
  tipologiePiuComuni: Array<{ tipologia: string; count: number; percentuale: number }>;
  comuniPerRegione: Record<string, number>;
  struttureConTelefono: number;
  struttureConOrari: number;
  struttureH24: number;
  totaleProvince: number;
}

// Funzione principale per calcolare tutte le statistiche
export const calcolaStatisticheDatabase = (): StatisticheDatabase => {
  const totaleStrutture = struttureSanitarie.length;
  
  // Strutture per regione
  const strutturePerRegione: Record<string, number> = {};
  REGIONI.forEach(regione => {
    strutturePerRegione[regione] = struttureSanitarie.filter(s => s.regione === regione).length;
  });
  
  // Strutture per tipologia
  const strutturePerTipologia: Record<string, number> = {};
  TIPOLOGIE.forEach(tipologia => {
    strutturePerTipologia[tipologia] = struttureSanitarie.filter(s => s.tipologia === tipologia).length;
  });
  
  // Strutture per provincia
  const strutturePerProvincia: Record<string, number> = {};
  const provinceUniche = [...new Set(struttureSanitarie.map(s => s.provincia))];
  provinceUniche.forEach(provincia => {
    strutturePerProvincia[provincia] = struttureSanitarie.filter(s => s.provincia === provincia).length;
  });
  
  // Geocodificazione
  const struttureGeocodificate = struttureSanitarie.filter(s => s.geocoded && s.lat && s.lon).length;
  const struttureNonGeocodificate = totaleStrutture - struttureGeocodificate;
  const percentualeGeocodificazione = totaleStrutture > 0 ? (struttureGeocodificate / totaleStrutture) * 100 : 0;
  
  // Servizi
  const tuttiServizi: string[] = [];
  struttureSanitarie.forEach(struttura => {
    tuttiServizi.push(...struttura.servizi);
  });
  const totaleServizi = tuttiServizi.length;
  
  // Servizi più comuni
  const serviziCount: Record<string, number> = {};
  tuttiServizi.forEach(servizio => {
    serviziCount[servizio] = (serviziCount[servizio] || 0) + 1;
  });
  const serviziPiuComuni = Object.entries(serviziCount)
    .map(([servizio, count]) => ({ servizio, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
  
  // Regioni con più strutture (con percentuale)
  const regioniConPiuStrutture = Object.entries(strutturePerRegione)
    .map(([regione, count]) => ({
      regione,
      count,
      percentuale: totaleStrutture > 0 ? (count / totaleStrutture) * 100 : 0
    }))
    .sort((a, b) => b.count - a.count);
  
  // Tipologie più comuni (con percentuale)
  const tipologiePiuComuni = Object.entries(strutturePerTipologia)
    .map(([tipologia, count]) => ({
      tipologia,
      count,
      percentuale: totaleStrutture > 0 ? (count / totaleStrutture) * 100 : 0
    }))
    .sort((a, b) => b.count - a.count);
  
  // Comuni per regione
  const comuniPerRegione: Record<string, number> = {};
  REGIONI.forEach(regione => {
    const numeroComuni = getNumeroComuniByRegione(regione);
    if (numeroComuni) {
      comuniPerRegione[regione] = numeroComuni;
    }
  });

  // Statistiche aggiuntive
  const struttureConTelefono = struttureSanitarie.filter(s => s.telefono && s.telefono.trim() !== '').length;
  const struttureConOrari = struttureSanitarie.filter(s => s.orari && s.orari.trim() !== '').length;
  const struttureH24 = struttureSanitarie.filter(s => s.orari && s.orari.toLowerCase().includes('h24')).length;
  const totaleProvince = provinceUniche.length;
  
  return {
    totaleStrutture,
    strutturePerRegione,
    strutturePerTipologia,
    strutturePerProvincia,
    struttureGeocodificate,
    struttureNonGeocodificate,
    percentualeGeocodificazione,
    totaleServizi,
    serviziPiuComuni,
    regioniConPiuStrutture,
    tipologiePiuComuni,
    comuniPerRegione,
    struttureConTelefono,
    struttureConOrari,
    struttureH24,
    totaleProvince
  };
};

// Funzioni helper per ottenere statistiche specifiche
export const getStatisticheRegioni = () => {
  const stats = calcolaStatisticheDatabase();
  return stats.regioniConPiuStrutture;
};

export const getStatisticheTipologie = () => {
  const stats = calcolaStatisticheDatabase();
  return stats.tipologiePiuComuni;
};

export const getStatisticheGeocodificazione = () => {
  const stats = calcolaStatisticheDatabase();
  return {
    geocodificate: stats.struttureGeocodificate,
    nonGeocodificate: stats.struttureNonGeocodificate,
    percentuale: stats.percentualeGeocodificazione
  };
};

export const getTopServizi = (limit: number = 10) => {
  const stats = calcolaStatisticheDatabase();
  return stats.serviziPiuComuni.slice(0, limit);
};

export const getStrutturePerRegione = () => {
  const stats = calcolaStatisticheDatabase();
  return stats.strutturePerRegione;
};

export const getStrutturePerTipologia = () => {
  const stats = calcolaStatisticheDatabase();
  return stats.strutturePerTipologia;
};
