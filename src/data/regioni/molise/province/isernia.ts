// Città della provincia di Isernia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_ISERNIA: Citta[] = [
  { nome: "Isernia", cap: "86170", lat: 41.6000, lon: 14.2333 },
  { nome: "Acquaviva d'Isernia", cap: "86080", lat: 41.6667, lon: 14.1500 },
  { nome: "Agnone", cap: "86081", lat: 41.8000, lon: 14.3667 },
  { nome: "Bagnoli del Trigno", cap: "86091", lat: 41.7000, lon: 14.4500 },
  { nome: "Belmonte del Sannio", cap: "86080", lat: 41.8167, lon: 14.4167 },
  { nome: "Cantalupo nel Sannio", cap: "86092", lat: 41.5167, lon: 14.4000 },
  { nome: "Capracotta", cap: "86082", lat: 41.8333, lon: 14.2667 },
  { nome: "Carovilli", cap: "86083", lat: 41.7167, lon: 14.3000 },
  { nome: "Carpinone", cap: "86093", lat: 41.5833, lon: 14.3167 },
  { nome: "Castel del Giudice", cap: "86080", lat: 41.8500, lon: 14.2333 },
  { nome: "Castelpetroso", cap: "86090", lat: 41.5500, lon: 14.3500 },
  { nome: "Castelpizzuto", cap: "86090", lat: 41.5167, lon: 14.3000 },
  { nome: "Castel San Vincenzo", cap: "86071", lat: 41.6500, lon: 14.0667 },
  { nome: "Castelverrino", cap: "86080", lat: 41.7667, lon: 14.4000 },
  { nome: "Cerro al Volturno", cap: "86072", lat: 41.6500, lon: 14.1000 },
  { nome: "Chiauci", cap: "86090", lat: 41.6833, lon: 14.3833 },
  { nome: "Civitanova del Sannio", cap: "86094", lat: 41.6667, lon: 14.4000 },
  { nome: "Colli a Volturno", cap: "86073", lat: 41.6000, lon: 14.1000 },
  { nome: "Conca Casale", cap: "86070", lat: 41.4833, lon: 14.0167 },
  { nome: "Filignano", cap: "86074", lat: 41.5500, lon: 14.0500 },
  { nome: "Forlì del Sannio", cap: "86084", lat: 41.7000, lon: 14.1833 },
  { nome: "Fornelli", cap: "86070", lat: 41.6000, lon: 14.1333 },
  { nome: "Frosolone", cap: "86095", lat: 41.6000, lon: 14.4500 },
  { nome: "Isernia", cap: "86170", lat: 41.6000, lon: 14.2333 },
  { nome: "Longano", cap: "86090", lat: 41.5167, lon: 14.2500 },
  { nome: "Macchia d'Isernia", cap: "86070", lat: 41.5667, lon: 14.1667 },
  { nome: "Macchiagodena", cap: "86096", lat: 41.5500, lon: 14.4000 },
  { nome: "Miranda", cap: "86080", lat: 41.6500, lon: 14.2500 },
  { nome: "Montaquila", cap: "86070", lat: 41.5667, lon: 14.1167 },
  { nome: "Montenero Val Cocchiara", cap: "86080", lat: 41.7167, lon: 14.0667 },
  { nome: "Monteroduni", cap: "86075", lat: 41.5167, lon: 14.1667 },
  { nome: "Pesche", cap: "86090", lat: 41.6000, lon: 14.2667 },
  { nome: "Pescolanciano", cap: "86097", lat: 41.6833, lon: 14.3333 },
  { nome: "Pescopennataro", cap: "86080", lat: 41.8833, lon: 14.3000 },
  { nome: "Pettoranello del Molise", cap: "86090", lat: 41.5667, lon: 14.2833 },
  { nome: "Pietrabbondante", cap: "86085", lat: 41.7500, lon: 14.3833 },
  { nome: "Pizzone", cap: "86071", lat: 41.6667, lon: 14.0333 },
  { nome: "Poggio Sannita", cap: "86086", lat: 41.7833, lon: 14.4167 },
  { nome: "Pozzilli", cap: "86077", lat: 41.5167, lon: 14.0667 },
  { nome: "Rionero Sannitico", cap: "86087", lat: 41.7167, lon: 14.1333 },
  { nome: "Roccamandolfi", cap: "86092", lat: 41.4833, lon: 14.3500 },
  { nome: "Roccasicura", cap: "86080", lat: 41.7000, lon: 14.2333 },
  { nome: "Rocchetta a Volturno", cap: "86070", lat: 41.6167, lon: 14.0833 },
  { nome: "San Pietro Avellana", cap: "86088", lat: 41.7833, lon: 14.1833 },
  { nome: "Sant'Agapito", cap: "86070", lat: 41.5500, lon: 14.2000 },
  { nome: "Sant'Angelo del Pesco", cap: "86080", lat: 41.8833, lon: 14.2500 },
  { nome: "Sant'Elena Sannita", cap: "86099", lat: 41.5833, lon: 14.4667 },
  { nome: "Santa Maria del Molise", cap: "86090", lat: 41.5500, lon: 14.3667 },
  { nome: "Scapoli", cap: "86070", lat: 41.6167, lon: 14.0500 },
  { nome: "Sessano del Molise", cap: "86097", lat: 41.6333, lon: 14.3333 },
  { nome: "Sesto Campano", cap: "86078", lat: 41.4167, lon: 14.0667 },
  { nome: "Vastogirardi", cap: "86089", lat: 41.7667, lon: 14.2667 },
  { nome: "Venafro", cap: "86079", lat: 41.4833, lon: 14.0500 }
];

// Funzioni helper per la provincia di Isernia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_ISERNIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_ISERNIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_ISERNIA.map(citta => citta.nome);
};
