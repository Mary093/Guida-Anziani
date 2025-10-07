/**
 * mapConfig.ts
 * 
 * Configurazione centralizzata per la mappa Leaflet.
 * Contiene impostazioni per centro default, zoom, bounds, tile layer e stili marker.
 * 
 * Modificando questi valori si può cambiare il comportamento della mappa
 * in tutta l'applicazione senza toccare il codice dei componenti.
 * 
 * @module mapConfig
 */

/**
 * Coordinate geografiche [latitudine, longitudine]
 */
export type Coordinates = [number, number];

/**
 * Bounding box geografica [sud, nord, ovest, est]
 */
export type BoundingBox = [number, number, number, number];

/**
 * Configurazione centro mappa default
 */
export const DEFAULT_CENTER: Coordinates = [41.1171, 16.8719]; // Bari

/**
 * Livello zoom default della mappa
 */
export const DEFAULT_ZOOM = 13;

/**
 * Livello zoom minimo per focus su struttura selezionata
 */
export const MIN_FOCUS_ZOOM = 15;

/**
 * Offset per calcolo bounds da coordinate (in gradi)
 * Usato per creare un'area geografica attorno a un punto
 */
export const BBOX_OFFSET = 0.01;

/**
 * Padding per fitBounds (in pixel)
 * Margine interno quando la mappa si adatta ai bounds
 */
export const BOUNDS_PADDING: [number, number] = [40, 40];

/**
 * Durata animazione flyTo (in secondi)
 */
export const FLY_DURATION = 0.8;

/**
 * Configurazione Tile Layer OpenStreetMap
 */
export const TILE_LAYER = {
  /** URL template per i tile */
  url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

  /** Testo attribution (copyright) */
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',

  /** Zoom massimo disponibile */
  maxZoom: 19,

  /** Zoom minimo disponibile */
  minZoom: 5
};

/**
 * Configurazione icone marker personalizzate
 */
export const MARKER_CONFIG = {
  /** Dimensioni icona [larghezza, altezza] in pixel */
  iconSize: [56, 56] as [number, number],

  /** Punto di ancoraggio icona [x, y] dal top-left */
  iconAnchor: [28, 28] as [number, number],

  /** Punto di ancoraggio popup [x, y] dall'iconAnchor */
  popupAnchor: [0, -28] as [number, number],

  /** Border radius icona */
  borderRadius: "12px",

  /** Spessore bordo */
  borderWidth: "5px",

  /** Colore bordo */
  borderColor: "#ffffff",

  /** Shadow box */
  boxShadow: "0 0 0 2px rgba(0,0,0,0.3), 0 6px 16px rgba(0,0,0,0.6)"
};

/**
 * Colori gradiente per categorie strutture (CSS linear-gradient)
 */
export const CATEGORY_COLORS = {
  ospedale: "linear-gradient(135deg, #dc2626, #b91c1c)",
  farmacia: "linear-gradient(135deg, #059669, #047857)",
  asl: "linear-gradient(135deg, #2563eb, #1d4ed8)",
  ambulatorio: "linear-gradient(135deg, #7c3aed, #6d28d9)",
  cup: "linear-gradient(135deg, #ea580c, #c2410c)",
  generic: "linear-gradient(135deg, #6b7280, #4b5563)"
};

/**
 * Emoji per categorie strutture
 */
export const CATEGORY_ICONS = {
  ospedale: "🏥",
  farmacia: "💊",
  asl: "🏥",
  ambulatorio: "🩺",
  cup: "📋",
  generic: "🏢"
};

/**
 * Testo abbreviato per categorie (visualizzato su marker)
 */
export const CATEGORY_LABELS = {
  ospedale: "OSP",
  farmacia: "FAR",
  asl: "ASL",
  ambulatorio: "AMB",
  cup: "CUP",
  osm: "OSM",
  generic: "STR"
};

/**
 * Bounds Italia (per limitare la mappa)
 * [sud, nord, ovest, est]
 */
export const ITALY_BOUNDS: BoundingBox = [
  36.619987291, // Sud (Lampedusa)
  47.115393092, // Nord (Brennero)
  6.6149275, // Ovest (Valle d'Aosta)
  18.7844746 // Est (Puglia)
];

/**
 * Helper per ottenere icona per categoria
 */
export interface CategoryIconData {
  color: string;
  icon: string;
  text: string;
}

/**
 * Ottiene dati icona per una categoria
 * 
 * @param category - Nome categoria (case-insensitive)
 * @returns Oggetto con colore, emoji e testo abbreviato
 * 
 * @example
 * ```ts
 * const iconData = getCategoryIcon("Ospedale");
 * // { color: "linear-gradient(...)", icon: "🏥", text: "OSP" }
 * ```
 */
export const getCategoryIcon = (category: string): CategoryIconData => {
  const categoryLower = category.toLowerCase();

  if (categoryLower.includes("ospedale") || categoryLower.includes("hospital")) {
    return {
      color: CATEGORY_COLORS.ospedale,
      icon: CATEGORY_ICONS.ospedale,
      text: CATEGORY_LABELS.ospedale
    };
  }

  if (categoryLower.includes("farmacia") || categoryLower.includes("pharmacy")) {
    return {
      color: CATEGORY_COLORS.farmacia,
      icon: CATEGORY_ICONS.farmacia,
      text: CATEGORY_LABELS.farmacia
    };
  }

  if (categoryLower.includes("asl") || categoryLower.includes("clinica") || categoryLower.includes("clinic")) {
    return {
      color: CATEGORY_COLORS.asl,
      icon: CATEGORY_ICONS.asl,
      text: CATEGORY_LABELS.asl
    };
  }

  if (categoryLower.includes("ambulatorio") || categoryLower.includes("studio medico") || categoryLower.includes("doctors")) {
    return {
      color: CATEGORY_COLORS.ambulatorio,
      icon: CATEGORY_ICONS.ambulatorio,
      text: CATEGORY_LABELS.ambulatorio
    };
  }

  if (categoryLower.includes("cup") || categoryLower.includes("ufficio") || categoryLower.includes("office")) {
    return {
      color: CATEGORY_COLORS.cup,
      icon: CATEGORY_ICONS.cup,
      text: CATEGORY_LABELS.cup
    };
  }

  // Default generico
  return {
    color: CATEGORY_COLORS.generic,
    icon: CATEGORY_ICONS.generic,
    text: categoryLower.includes("osm") ? CATEGORY_LABELS.osm : CATEGORY_LABELS.generic
  };
};

/**
 * Ottiene dati icona per tipologia interna
 * 
 * @param tipologia - Tipologia struttura dal database interno
 * @returns Oggetto con colore, emoji e testo abbreviato
 */
export const getTypeIcon = (tipologia: string): CategoryIconData => {
  const tipologiaLower = tipologia.toLowerCase();

  const mapping: Record<string, CategoryIconData> = {
    ospedale: {
      color: CATEGORY_COLORS.ospedale,
      icon: CATEGORY_ICONS.ospedale,
      text: CATEGORY_LABELS.ospedale
    },
    farmacia: {
      color: CATEGORY_COLORS.farmacia,
      icon: CATEGORY_ICONS.farmacia,
      text: CATEGORY_LABELS.farmacia
    },
    asl: {
      color: CATEGORY_COLORS.asl,
      icon: CATEGORY_ICONS.asl,
      text: CATEGORY_LABELS.asl
    },
    ambulatorio: {
      color: CATEGORY_COLORS.ambulatorio,
      icon: CATEGORY_ICONS.ambulatorio,
      text: CATEGORY_LABELS.ambulatorio
    },
    cup: {
      color: CATEGORY_COLORS.cup,
      icon: CATEGORY_ICONS.cup,
      text: CATEGORY_LABELS.cup
    }
  };

  return mapping[tipologiaLower] || {
    color: CATEGORY_COLORS.generic,
    icon: CATEGORY_ICONS.generic,
    text: CATEGORY_LABELS.generic
  };
};

export default {
  DEFAULT_CENTER,
  DEFAULT_ZOOM,
  MIN_FOCUS_ZOOM,
  BBOX_OFFSET,
  BOUNDS_PADDING,
  FLY_DURATION,
  TILE_LAYER,
  MARKER_CONFIG,
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  ITALY_BOUNDS,
  getCategoryIcon,
  getTypeIcon
};
