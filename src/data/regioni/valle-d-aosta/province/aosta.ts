// Città principali della Valle d'Aosta (unica provincia)
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_AOSTA: Citta[] = [
  { nome: "Aosta", cap: "11100", lat: 45.7333, lon: 7.3167 },
  { nome: "Allein", cap: "11010", lat: 45.8000, lon: 7.2667 },
  { nome: "Antey-Saint-André", cap: "11020", lat: 45.8000, lon: 7.6000 },
  { nome: "Aosta", cap: "11100", lat: 45.7333, lon: 7.3167 },
  { nome: "Arnad", cap: "11020", lat: 45.6500, lon: 7.7167 },
  { nome: "Arvier", cap: "11011", lat: 45.7000, lon: 7.1667 },
  { nome: "Avise", cap: "11010", lat: 45.7167, lon: 7.1333 },
  { nome: "Ayas", cap: "11020", lat: 45.8167, lon: 7.6833 },
  { nome: "Aymavilles", cap: "11010", lat: 45.7000, lon: 7.2500 },
  { nome: "Bard", cap: "11020", lat: 45.6167, lon: 7.7500 },
  { nome: "Bionaz", cap: "11010", lat: 45.8667, lon: 7.4167 },
  { nome: "Brissogne", cap: "11020", lat: 45.7167, lon: 7.4000 },
  { nome: "Brusson", cap: "11022", lat: 45.7500, lon: 7.7333 },
  { nome: "Challand-Saint-Anselme", cap: "11020", lat: 45.7167, lon: 7.7333 },
  { nome: "Challand-Saint-Victor", cap: "11020", lat: 45.7000, lon: 7.7000 },
  { nome: "Chambave", cap: "11023", lat: 45.7500, lon: 7.5500 },
  { nome: "Chamois", cap: "11020", lat: 45.8333, lon: 7.6167 },
  { nome: "Champdepraz", cap: "11020", lat: 45.6833, lon: 7.6500 },
  { nome: "Champorcher", cap: "11020", lat: 45.6167, lon: 7.6167 },
  { nome: "Charvensod", cap: "11020", lat: 45.7167, lon: 7.3167 },
  { nome: "Châtillon", cap: "11024", lat: 45.7500, lon: 7.6167 },
  { nome: "Cogne", cap: "11012", lat: 45.6000, lon: 7.3500 },
  { nome: "Courmayeur", cap: "11013", lat: 45.7833, lon: 6.9667 },
  { nome: "Donnas", cap: "11020", lat: 45.6000, lon: 7.7667 },
  { nome: "Doues", cap: "11010", lat: 45.8167, lon: 7.3000 },
  { nome: "Émarèse", cap: "11020", lat: 45.7167, lon: 7.7000 },
  { nome: "Étroubles", cap: "11014", lat: 45.8167, lon: 7.2167 },
  { nome: "Fénis", cap: "11020", lat: 45.7333, lon: 7.5000 },
  { nome: "Fontainemore", cap: "11020", lat: 45.6500, lon: 7.8667 },
  { nome: "Gaby", cap: "11020", lat: 45.7167, lon: 7.8833 },
  { nome: "Gignod", cap: "11010", lat: 45.7833, lon: 7.3000 },
  { nome: "Gressan", cap: "11020", lat: 45.7167, lon: 7.2833 },
  { nome: "Gressoney-La-Trinité", cap: "11020", lat: 45.8333, lon: 7.8333 },
  { nome: "Gressoney-Saint-Jean", cap: "11025", lat: 45.7833, lon: 7.8167 },
  { nome: "Hône", cap: "11020", lat: 45.6167, lon: 7.7333 },
  { nome: "Introd", cap: "11010", lat: 45.6833, lon: 7.1833 },
  { nome: "Issime", cap: "11020", lat: 45.6833, lon: 7.8500 },
  { nome: "Issogne", cap: "11020", lat: 45.6500, lon: 7.6833 },
  { nome: "Jovençan", cap: "11020", lat: 45.7167, lon: 7.4000 },
  { nome: "La Magdeleine", cap: "11020", lat: 45.8167, lon: 7.6167 },
  { nome: "La Salle", cap: "11015", lat: 45.7500, lon: 7.0667 },
  { nome: "La Thuile", cap: "11016", lat: 45.7167, lon: 6.9500 },
  { nome: "Lillianes", cap: "11020", lat: 45.6333, lon: 7.8500 },
  { nome: "Montjovet", cap: "11020", lat: 45.7000, lon: 7.6667 },
  { nome: "Morgex", cap: "11017", lat: 45.7500, lon: 7.0333 },
  { nome: "Nus", cap: "11020", lat: 45.7333, lon: 7.4667 },
  { nome: "Ollomont", cap: "11010", lat: 45.8500, lon: 7.3167 },
  { nome: "Oyace", cap: "11010", lat: 45.8500, lon: 7.3833 },
  { nome: "Perloz", cap: "11020", lat: 45.6167, lon: 7.8167 },
  { nome: "Pollein", cap: "11020", lat: 45.7167, lon: 7.3500 },
  { nome: "Pont-Saint-Martin", cap: "11026", lat: 45.6000, lon: 7.8000 },
  { nome: "Pontboset", cap: "11020", lat: 45.6000, lon: 7.6833 },
  { nome: "Pontey", cap: "11024", lat: 45.7333, lon: 7.5833 },
  { nome: "Pré-Saint-Didier", cap: "11010", lat: 45.7667, lon: 6.9833 },
  { nome: "Quart", cap: "11020", lat: 45.7500, lon: 7.4167 },
  { nome: "Rhêmes-Notre-Dame", cap: "11010", lat: 45.5667, lon: 7.1167 },
  { nome: "Rhêmes-Saint-Georges", cap: "11010", lat: 45.6500, lon: 7.1500 },
  { nome: "Roisan", cap: "11100", lat: 45.7833, lon: 7.3167 },
  { nome: "Saint-Christophe", cap: "11020", lat: 45.7500, lon: 7.3500 },
  { nome: "Saint-Denis", cap: "11023", lat: 45.7500, lon: 7.5500 },
  { nome: "Saint-Marcel", cap: "11020", lat: 45.7333, lon: 7.4500 },
  { nome: "Saint-Nicolas", cap: "11010", lat: 45.7167, lon: 7.1667 },
  { nome: "Saint-Oyen", cap: "11014", lat: 45.8167, lon: 7.2167 },
  { nome: "Saint-Pierre", cap: "11010", lat: 45.7167, lon: 7.2333 },
  { nome: "Saint-Rhémy-en-Bosses", cap: "11010", lat: 45.8333, lon: 7.1833 },
  { nome: "Saint-Vincent", cap: "11027", lat: 45.7500, lon: 7.6500 },
  { nome: "Sarre", cap: "11010", lat: 45.7167, lon: 7.2500 },
  { nome: "Torgnon", cap: "11020", lat: 45.8000, lon: 7.5667 },
  { nome: "Valgrisenche", cap: "11010", lat: 45.6333, lon: 7.0667 },
  { nome: "Valpelline", cap: "11010", lat: 45.8167, lon: 7.3333 },
  { nome: "Valsavarenche", cap: "11010", lat: 45.5833, lon: 7.2000 },
  { nome: "Valtournenche", cap: "11028", lat: 45.8667, lon: 7.6167 },
  { nome: "Verrayes", cap: "11020", lat: 45.7667, lon: 7.5333 },
  { nome: "Verrès", cap: "11029", lat: 45.6667, lon: 7.7000 },
  { nome: "Villeneuve", cap: "11018", lat: 45.7000, lon: 7.2000 }
];

// Funzioni helper per la Valle d'Aosta
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_AOSTA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_AOSTA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_AOSTA.map(citta => citta.nome);
};
