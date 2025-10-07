/**
 * FILE: index.ts
 * SCOPO: File di esportazione principale per la regione Puglia
 * 
 * Questo file funge da punto di accesso principale per tutti i dati della Puglia.
 * Esporta sia le informazioni geografiche (province e città) che le strutture sanitarie.
 * 
 * STRUTTURA DELLE ESPORTAZIONI:
 * 1. Province: Dati geografici delle 6 province pugliesi
 * 2. Strutture sanitarie: Array completo di tutte le strutture della regione
 * 3. Funzioni helper: Utilità per la ricerca e il filtraggio dei dati
 */

// ===== EXPORT DELLE PROVINCE =====
// Esporta tutti i dati geografici delle province pugliesi
export * from './province';

// ===== EXPORT DELLE STRUTTURE SANITARIE =====
// Esporta l'array principale contenente tutte le strutture sanitarie della Puglia
export { strutturePuglia } from './puglia';

// ===== RE-EXPORT DELLE FUNZIONI PRINCIPALI =====
// Funzioni helper per la ricerca e il filtraggio dei dati geografici
export { 
  getCittaByProvincia,    // Trova città per provincia
  getCoordinateCitta,     // Ottiene coordinate GPS di una città
  getProvinceDisponibili  // Lista di tutte le province disponibili
} from './province';