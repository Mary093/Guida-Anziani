/**
 * FILE: province/index.ts
 * SCOPO: File di aggregazione per tutti i dati geografici delle province pugliesi
 * 
 * Questo file importa e aggrega i dati geografici delle 5 province principali della Puglia:
 * - BARI: Capoluogo di regione, centro economico e amministrativo
 * - BRINDISI: Porto adriatico, importante per i collegamenti internazionali
 * - FOGGIA: Capitale del Tavoliere, importante centro agricolo
 * - LECCE: Capitale del Salento, importante centro culturale e turistico
 * - TARANTO: Porto ionico, importante centro industriale e militare
 * 
 * NOTA: La provincia BAT (Barletta-Andria-Trani) non è inclusa qui perché
 * i suoi dati geografici sono gestiti separatamente.
 */

// Import delle province della Puglia
import { CITTA_BARI, getCittaByName as getCittaByNameBari, getCittaByCap as getCittaByCapBari, getAllCittaNames as getAllCittaNamesBari } from './bari';
import { CITTA_BRINDISI, getCittaByName as getCittaByNameBrindisi, getCittaByCap as getCittaByCapBrindisi, getAllCittaNames as getAllCittaNamesBrindisi } from './brindisi';
import { CITTA_FOGGIA, getCittaByName as getCittaByNameFoggia, getCittaByCap as getCittaByCapFoggia, getAllCittaNames as getAllCittaNamesFoggia } from './foggia';
import { CITTA_LECCE, getCittaByName as getCittaByNameLecce, getCittaByCap as getCittaByCapLecce, getAllCittaNames as getAllCittaNamesLecce } from './lecce';
import { CITTA_TARANTO, getCittaByName as getCittaByNameTaranto, getCittaByCap as getCittaByCapTaranto, getAllCittaNames as getAllCittaNamesTaranto } from './taranto';

// ===== RE-EXPORT DELLE PROVINCE =====
// Esporta tutti i dati e le funzioni helper per ogni provincia
export { CITTA_BARI, getCittaByNameBari, getCittaByCapBari, getAllCittaNamesBari };
export { CITTA_BRINDISI, getCittaByNameBrindisi, getCittaByCapBrindisi, getAllCittaNamesBrindisi };
export { CITTA_FOGGIA, getCittaByNameFoggia, getCittaByCapFoggia, getAllCittaNamesFoggia };
export { CITTA_LECCE, getCittaByNameLecce, getCittaByCapLecce, getAllCittaNamesLecce };
export { CITTA_TARANTO, getCittaByNameTaranto, getCittaByCapTaranto, getAllCittaNamesTaranto };

// ===== FUNZIONI HELPER PER LA PUGLIA =====

/**
 * FUNZIONE: getCittaByProvincia
 * SCOPO: Restituisce l'elenco di tutte le città di una provincia specifica
 * 
 * @param provincia - Nome della provincia (es. "Bari", "BA", "bari")
 * @returns Array di stringhe con i nomi delle città
 * 
 * ESEMPIO: getCittaByProvincia("Bari") → ["Bari", "Bitonto", "Molfetta", ...]
 */
export const getCittaByProvincia = (provincia: string): string[] => {
  switch (provincia.toLowerCase()) {
    case 'bari':
    case 'ba':
      return getAllCittaNamesBari();
    case 'brindisi':
    case 'br':
      return getAllCittaNamesBrindisi();
    case 'foggia':
    case 'fg':
      return getAllCittaNamesFoggia();
    case 'lecce':
    case 'le':
      return getAllCittaNamesLecce();
    case 'taranto':
    case 'ta':
      return getAllCittaNamesTaranto();
    default:
      return [];
  }
};

/**
 * FUNZIONE: getCoordinateCitta
 * SCOPO: Trova le coordinate GPS di una città cercando in tutte le province pugliesi
 * 
 * @param nomeCitta - Nome della città da cercare
 * @param _provincia - Provincia opzionale (attualmente non utilizzata)
 * @returns Oggetto con latitudine e longitudine, oppure null se non trovata
 * 
 * ESEMPIO: getCoordinateCitta("Bari") → { lat: 41.1177, lon: 16.8719 }
 */
export const getCoordinateCitta = (nomeCitta: string, _provincia?: string): { lat: number; lon: number } | null => {
  // Cerca in tutte le province della Puglia
  const province = ['bari', 'brindisi', 'foggia', 'lecce', 'taranto'];
  
  for (const prov of province) {
    let citta;
    switch (prov) {
      case 'bari':
        citta = getCittaByNameBari(nomeCitta);
        break;
      case 'brindisi':
        citta = getCittaByNameBrindisi(nomeCitta);
        break;
      case 'foggia':
        citta = getCittaByNameFoggia(nomeCitta);
        break;
      case 'lecce':
        citta = getCittaByNameLecce(nomeCitta);
        break;
      case 'taranto':
        citta = getCittaByNameTaranto(nomeCitta);
        break;
    }
    
    if (citta) {
      return { lat: citta.lat, lon: citta.lon };
    }
  }
  
  return null;
};

/**
 * FUNZIONE: getProvinceDisponibili
 * SCOPO: Restituisce l'elenco di tutte le province pugliesi disponibili
 * 
 * @returns Array di stringhe con i nomi delle province
 * 
 * ESEMPIO: getProvinceDisponibili() → ["Bari", "Brindisi", "Foggia", "Lecce", "Taranto"]
 * 
 * NOTA: La provincia BAT (Barletta-Andria-Trani) non è inclusa in questo elenco
 * perché i suoi dati geografici sono gestiti separatamente.
 */
export const getProvinceDisponibili = (): string[] => {
  return ['Bari', 'Brindisi', 'Foggia', 'Lecce', 'Taranto'];
};
