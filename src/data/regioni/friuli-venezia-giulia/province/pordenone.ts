// Città della provincia di Pordenone
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_PORDENONE: Citta[] = [
  { nome: "Pordenone", cap: "33170", lat: 45.9500, lon: 12.6500 },
  { nome: "Andreis", cap: "33080", lat: 46.2000, lon: 12.6167 },
  { nome: "Arba", cap: "33090", lat: 46.1500, lon: 12.7833 },
  { nome: "Aviano", cap: "33081", lat: 46.0667, lon: 12.5833 },
  { nome: "Azzano Decimo", cap: "33082", lat: 45.8667, lon: 12.7167 },
  { nome: "Barcis", cap: "33080", lat: 46.1833, lon: 12.5500 },
  { nome: "Brugnera", cap: "33070", lat: 45.9000, lon: 12.5333 },
  { nome: "Budoia", cap: "33070", lat: 46.0500, lon: 12.5333 },
  { nome: "Caneva", cap: "33070", lat: 45.9667, lon: 12.4500 },
  { nome: "Casarsa della Delizia", cap: "33072", lat: 45.9500, lon: 12.8333 },
  { nome: "Castelnovo del Friuli", cap: "33090", lat: 46.2000, lon: 12.9000 },
  { nome: "Cavasso Nuovo", cap: "33090", lat: 46.1833, lon: 12.7667 },
  { nome: "Chions", cap: "33083", lat: 45.8500, lon: 12.7167 },
  { nome: "Cimolais", cap: "33080", lat: 46.2833, lon: 12.4333 },
  { nome: "Claut", cap: "33080", lat: 46.2667, lon: 12.5167 },
  { nome: "Clauzetto", cap: "33090", lat: 46.2167, lon: 12.9167 },
  { nome: "Cordenons", cap: "33084", lat: 45.9833, lon: 12.7000 },
  { nome: "Cordovado", cap: "33075", lat: 45.8500, lon: 12.8833 },
  { nome: "Erto e Casso", cap: "33080", lat: 46.2667, lon: 12.3667 },
  { nome: "Fanna", cap: "33092", lat: 46.1833, lon: 12.7500 },
  { nome: "Fiume Veneto", cap: "33080", lat: 45.9167, lon: 12.7333 },
  { nome: "Fontanafredda", cap: "33074", lat: 45.9667, lon: 12.5667 },
  { nome: "Frisanco", cap: "33080", lat: 46.2167, lon: 12.7167 },
  { nome: "Maniago", cap: "33085", lat: 46.1667, lon: 12.7000 },
  { nome: "Meduno", cap: "33092", lat: 46.2000, lon: 12.8000 },
  { nome: "Montereale Valcellina", cap: "33086", lat: 46.1500, lon: 12.6500 },
  { nome: "Morsano al Tagliamento", cap: "33075", lat: 45.8500, lon: 12.9167 },
  { nome: "Pasiano di Pordenone", cap: "33087", lat: 45.8500, lon: 12.6167 },
  { nome: "Pinzano al Tagliamento", cap: "33094", lat: 46.1833, lon: 12.9333 },
  { nome: "Polcenigo", cap: "33070", lat: 46.0333, lon: 12.5000 },
  { nome: "Porcia", cap: "33080", lat: 45.9667, lon: 12.6167 },
  { nome: "Pordenone", cap: "33170", lat: 45.9500, lon: 12.6500 },
  { nome: "Prata di Pordenone", cap: "33080", lat: 45.9000, lon: 12.6000 },
  { nome: "Pravisdomini", cap: "33076", lat: 45.8167, lon: 12.6833 },
  { nome: "Roveredo in Piano", cap: "33080", lat: 46.0000, lon: 12.6167 },
  { nome: "Sacile", cap: "33077", lat: 45.9500, lon: 12.5000 },
  { nome: "San Giorgio della Richinvelda", cap: "33095", lat: 46.0500, lon: 12.8667 },
  { nome: "San Martino al Tagliamento", cap: "33098", lat: 46.0167, lon: 12.8667 },
  { nome: "San Quirino", cap: "33080", lat: 46.0333, lon: 12.6833 },
  { nome: "San Vito al Tagliamento", cap: "33078", lat: 45.9167, lon: 12.8500 },
  { nome: "Sequals", cap: "33090", lat: 46.1667, lon: 12.8333 },
  { nome: "Sesto al Reghena", cap: "33079", lat: 45.8500, lon: 12.8167 },
  { nome: "Spilimbergo", cap: "33097", lat: 46.1167, lon: 12.9000 },
  { nome: "Tramonti di Sopra", cap: "33090", lat: 46.3167, lon: 12.8000 },
  { nome: "Tramonti di Sotto", cap: "33090", lat: 46.2833, lon: 12.7833 },
  { nome: "Travesio", cap: "33090", lat: 46.2000, lon: 12.8667 },
  { nome: "Vajont", cap: "33080", lat: 46.1500, lon: 12.7000 },
  { nome: "Valvasone Arzene", cap: "33098", lat: 46.0000, lon: 12.8667 },
  { nome: "Vito d'Asio", cap: "33090", lat: 46.2333, lon: 12.9333 },
  { nome: "Vivaro", cap: "33099", lat: 46.0833, lon: 12.7667 },
  { nome: "Zoppola", cap: "33080", lat: 45.9667, lon: 12.7667 }
];

// Funzioni helper per la provincia di Pordenone
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_PORDENONE.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_PORDENONE.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_PORDENONE.map(citta => citta.nome);
};
