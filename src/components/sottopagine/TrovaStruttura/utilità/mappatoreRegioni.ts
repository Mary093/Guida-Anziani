/**
 * Mapper dinamico per i dati regionali.
 * Elimina la necessità di importare manualmente 20+ regioni nel componente principale.
 * Fornisce un'interfaccia unificata per accedere ai dati di tutte le regioni italiane.
 */

import * as Puglia from '../../../../data/regioni/puglia';
import * as Abruzzo from '../../../../data/regioni/abruzzo';
import * as Basilicata from '../../../../data/regioni/basilicata';
import * as Calabria from '../../../../data/regioni/calabria';
import * as Campania from '../../../../data/regioni/campania';
import * as EmiliaRomagna from '../../../../data/regioni/emilia-romagna';
import * as FriuliVeneziaGiulia from '../../../../data/regioni/friuli-venezia-giulia';
import * as Lazio from '../../../../data/regioni/lazio';
import * as Liguria from '../../../../data/regioni/liguria';
import * as Lombardia from '../../../../data/regioni/lombardia';
import * as Marche from '../../../../data/regioni/marche';
import * as Molise from '../../../../data/regioni/molise';
import * as Piemonte from '../../../../data/regioni/piemonte';
import * as Sardegna from '../../../../data/regioni/sardegna';
import * as Sicilia from '../../../../data/regioni/sicilia';
import * as Toscana from '../../../../data/regioni/toscana';
import * as TrentinoAltoAdige from '../../../../data/regioni/trentino-alto-adige';
import * as Umbria from '../../../../data/regioni/umbria';
import * as ValleDAosta from '../../../../data/regioni/valle-d-aosta';
import * as Veneto from '../../../../data/regioni/veneto';

/**
 * Interfaccia che ogni modulo regionale deve implementare
 */
interface RegionData {
    getProvinceDisponibili: () => string[];
    getCittaByProvincia: (provincia: string) => string[];
    getCoordinateCitta: (citta: string) => { lat: number; lon: number } | null;
}

/**
 * Mappa di tutte le regioni italiane con i loro dati.
 * La chiave è il nome della regione normalizzato (lowercase, senza spazi).
 */
const REGION_DATA_MAP: Record<string, RegionData> = {
    'puglia': Puglia,
    'abruzzo': Abruzzo,
    'basilicata': Basilicata,
    'calabria': Calabria,
    'campania': Campania,
    'emilia-romagna': EmiliaRomagna,
    'friuli-venezia-giulia': FriuliVeneziaGiulia,
    'friuli': FriuliVeneziaGiulia, // Alias
    'lazio': Lazio,
    'liguria': Liguria,
    'lombardia': Lombardia,
    'marche': Marche,
    'molise': Molise,
    'piemonte': Piemonte,
    'sardegna': Sardegna,
    'sicilia': Sicilia,
    'toscana': Toscana,
    'trentino-alto-adige': TrentinoAltoAdige,
    'trentino': TrentinoAltoAdige, // Alias
    'umbria': Umbria,
    'valle-d-aosta': ValleDAosta,
    'valle-daosta': ValleDAosta, // Alias
    'veneto': Veneto,
};

/**
 * Mappa delle sigle delle province italiane
 */
export const PROVINCE_SIGLE: Record<string, string> = {
    // Puglia
    'Bari': 'BA',
    'Brindisi': 'BR',
    'Foggia': 'FG',
    'Lecce': 'LE',
    'Taranto': 'TA',
    'Barletta-Andria-Trani': 'BT',

    // Lazio
    'Roma': 'RM',
    'Frosinone': 'FR',
    'Latina': 'LT',
    'Rieti': 'RI',
    'Viterbo': 'VT',

    // Lombardia
    'Milano': 'MI',
    'Bergamo': 'BG',
    'Brescia': 'BS',
    'Como': 'CO',
    'Cremona': 'CR',
    'Lecco': 'LC',
    'Lodi': 'LO',
    'Mantova': 'MN',
    'Monza e Brianza': 'MB',
    'Pavia': 'PV',
    'Sondrio': 'SO',
    'Varese': 'VA',

    // Campania
    'Napoli': 'NA',
    'Avellino': 'AV',
    'Benevento': 'BN',
    'Caserta': 'CE',
    'Salerno': 'SA',

    // Sicilia
    'Palermo': 'PA',
    'Agrigento': 'AG',
    'Caltanissetta': 'CL',
    'Catania': 'CT',
    'Enna': 'EN',
    'Messina': 'ME',
    'Ragusa': 'RG',
    'Siracusa': 'SR',
    'Trapani': 'TP',

    // Veneto
    'Venezia': 'VE',
    'Belluno': 'BL',
    'Padova': 'PD',
    'Rovigo': 'RO',
    'Treviso': 'TV',
    'Verona': 'VR',
    'Vicenza': 'VI',

    // Emilia-Romagna
    'Bologna': 'BO',
    'Ferrara': 'FE',
    'Forlì-Cesena': 'FC',
    'Modena': 'MO',
    'Parma': 'PR',
    'Piacenza': 'PC',
    'Ravenna': 'RA',
    'Reggio Emilia': 'RE',
    'Rimini': 'RN',

    // Piemonte
    'Torino': 'TO',
    'Alessandria': 'AL',
    'Asti': 'AT',
    'Biella': 'BI',
    'Cuneo': 'CN',
    'Novara': 'NO',
    'Verbano-Cusio-Ossola': 'VB',
    'Vercelli': 'VC',

    // Toscana
    'Firenze': 'FI',
    'Arezzo': 'AR',
    'Grosseto': 'GR',
    'Livorno': 'LI',
    'Lucca': 'LU',
    'Massa-Carrara': 'MS',
    'Pisa': 'PI',
    'Pistoia': 'PT',
    'Prato': 'PO',
    'Siena': 'SI',

    // Calabria
    'Catanzaro': 'CZ',
    'Cosenza': 'CS',
    'Crotone': 'KR',
    'Reggio Calabria': 'RC',
    'Vibo Valentia': 'VV',

    // Sardegna
    'Cagliari': 'CA',
    'Nuoro': 'NU',
    'Oristano': 'OR',
    'Sassari': 'SS',
    'Sud Sardegna': 'SU',

    // Altre regioni
    'Ancona': 'AN',
    'Ascoli Piceno': 'AP',
    'Fermo': 'FM',
    'Macerata': 'MC',
    'Pesaro e Urbino': 'PU',
    'L\'Aquila': 'AQ',
    'Chieti': 'CH',
    'Pescara': 'PE',
    'Teramo': 'TE',
    'Matera': 'MT',
    'Potenza': 'PZ',
    'Campobasso': 'CB',
    'Isernia': 'IS',
    'Bolzano': 'BZ',
    'Trento': 'TN',
    'Gorizia': 'GO',
    'Pordenone': 'PN',
    'Trieste': 'TS',
    'Udine': 'UD',
    'Genova': 'GE',
    'Imperia': 'IM',
    'La Spezia': 'SP',
    'Savona': 'SV',
    'Perugia': 'PG',
    'Terni': 'TR',
    'Aosta': 'AO',
};

/**
 * Normalizza il nome di una regione per l'uso come chiave.
 * Converte in lowercase e sostituisce spazi con trattini.
 * 
 * @param regione - Nome della regione (es: "Emilia Romagna", "Friuli-Venezia Giulia")
 * @returns Chiave normalizzata (es: "emilia-romagna", "friuli-venezia-giulia")
 * 
 * @example
 * normalizeRegionName("Emilia Romagna") // Returns: "emilia-romagna"
 * normalizeRegionName("Friuli Venezia Giulia") // Returns: "friuli-venezia-giulia"
 */
const normalizeRegionName = (regione: string): string => {
    return regione.toLowerCase().replace(/\s+/g, '-');
};

/**
 * Ottiene i dati di una regione specifica.
 * 
 * @param regione - Nome della regione
 * @returns Oggetto con i dati della regione o null se non trovata
 */
const getRegionData = (regione: string): RegionData | null => {
    if (!regione) return null;
    const regionKey = normalizeRegionName(regione);
    return REGION_DATA_MAP[regionKey] || null;
};

/**
 * Ottiene tutte le province disponibili per una regione.
 * 
 * @param regione - Nome della regione
 * @returns Array di nomi delle province o array vuoto se regione non trovata
 * 
 * @example
 * getProvinceDisponibili("Puglia") 
 * // Returns: ["Bari", "Brindisi", "Foggia", "Lecce", "Taranto", "Barletta-Andria-Trani"]
 */
export const getProvinceDisponibili = (regione: string): string[] => {
    const regionData = getRegionData(regione);
    return regionData?.getProvinceDisponibili() || [];
};

/**
 * Ottiene tutte le città di una provincia specifica.
 * 
 * @param regione - Nome della regione
 * @param provincia - Nome della provincia
 * @returns Array di nomi delle città o array vuoto se non trovate
 * 
 * @example
 * getCittaByProvincia("Puglia", "Bari")
 * // Returns: ["Bari", "Altamura", "Molfetta", "Bitonto", ...]
 */
export const getCittaByProvincia = (regione: string, provincia: string): string[] => {
    const regionData = getRegionData(regione);
    return regionData?.getCittaByProvincia(provincia) || [];
};

/**
 * Ottiene le coordinate geografiche di una città.
 * 
 * @param regione - Nome della regione
 * @param citta - Nome della città
 * @returns Oggetto con lat/lon o null se non trovato
 * 
 * @example
 * getCoordinateCitta("Puglia", "Bari")
 * // Returns: { lat: 41.1171, lon: 16.8719 }
 */
export const getCoordinateCitta = (
    regione: string,
    citta: string
): { lat: number; lon: number } | null => {
    const regionData = getRegionData(regione);
    return regionData?.getCoordinateCitta(citta) || null;
};
