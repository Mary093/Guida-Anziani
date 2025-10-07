// Città della provincia di Ascoli Piceno
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_ASCOLI_PICENO: Citta[] = [
  { nome: "Ascoli Piceno", cap: "63100", lat: 42.8500, lon: 13.5667 },
  { nome: "Acquasanta Terme", cap: "63095", lat: 42.7667, lon: 13.4000 },
  { nome: "Acquaviva Picena", cap: "63075", lat: 42.9333, lon: 13.8167 },
  { nome: "Appignano del Tronto", cap: "63083", lat: 42.9000, lon: 13.6667 },
  { nome: "Arquata del Tronto", cap: "63096", lat: 42.7667, lon: 13.3000 },
  { nome: "Ascoli Piceno", cap: "63100", lat: 42.8500, lon: 13.5667 },
  { nome: "Carassai", cap: "63063", lat: 43.0333, lon: 13.6833 },
  { nome: "Castel di Lama", cap: "63082", lat: 42.8667, lon: 13.7167 },
  { nome: "Castignano", cap: "63072", lat: 42.9333, lon: 13.5000 },
  { nome: "Castorano", cap: "63081", lat: 42.9000, lon: 13.7167 },
  { nome: "Colli del Tronto", cap: "63079", lat: 42.8667, lon: 13.7500 },
  { nome: "Comunanza", cap: "63087", lat: 42.9500, lon: 13.4167 },
  { nome: "Cossignano", cap: "63067", lat: 42.9833, lon: 13.6833 },
  { nome: "Cupra Marittima", cap: "63064", lat: 43.0167, lon: 13.8500 },
  { nome: "Folignano", cap: "63084", lat: 42.8167, lon: 13.6333 },
  { nome: "Force", cap: "63088", lat: 42.9667, lon: 13.4833 },
  { nome: "Grottammare", cap: "63066", lat: 42.9833, lon: 13.8667 },
  { nome: "Maltignano", cap: "63085", lat: 42.8333, lon: 13.6833 },
  { nome: "Massignano", cap: "63061", lat: 43.0500, lon: 13.8000 },
  { nome: "Monsampolo del Tronto", cap: "63077", lat: 42.9000, lon: 13.7833 },
  { nome: "Montalto delle Marche", cap: "63068", lat: 42.9833, lon: 13.6000 },
  { nome: "Montedinove", cap: "63069", lat: 42.9667, lon: 13.5833 },
  { nome: "Montefiore dell'Aso", cap: "63062", lat: 43.0500, lon: 13.7500 },
  { nome: "Montegallo", cap: "63094", lat: 42.8333, lon: 13.3333 },
  { nome: "Montemonaco", cap: "63048", lat: 42.9000, lon: 13.3333 },
  { nome: "Monteprandone", cap: "63076", lat: 42.9167, lon: 13.8333 },
  { nome: "Offida", cap: "63073", lat: 42.9333, lon: 13.6833 },
  { nome: "Palmiano", cap: "63092", lat: 42.9000, lon: 13.4500 },
  { nome: "Ripatransone", cap: "63065", lat: 43.0000, lon: 13.7667 },
  { nome: "Roccafluvione", cap: "63049", lat: 42.8500, lon: 13.4667 },
  { nome: "Rotella", cap: "63071", lat: 42.9500, lon: 13.5500 },
  { nome: "San Benedetto del Tronto", cap: "63074", lat: 42.9500, lon: 13.8833 },
  { nome: "Spinetoli", cap: "63078", lat: 42.8833, lon: 13.7667 },
  { nome: "Venarotta", cap: "63091", lat: 42.8833, lon: 13.5000 }
];

// Funzioni helper per la provincia di Ascoli Piceno
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_ASCOLI_PICENO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_ASCOLI_PICENO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_ASCOLI_PICENO.map(citta => citta.nome);
};
