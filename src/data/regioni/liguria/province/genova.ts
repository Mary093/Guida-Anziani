// Città della provincia di Genova
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_GENOVA: Citta[] = [
  { nome: "Genova", cap: "16100", lat: 44.4072, lon: 8.9339 },
  { nome: "Arenzano", cap: "16011", lat: 44.4000, lon: 8.6833 },
  { nome: "Avegno", cap: "16030", lat: 44.3833, lon: 9.1667 },
  { nome: "Bargagli", cap: "16021", lat: 44.4500, lon: 9.0833 },
  { nome: "Bogliasco", cap: "16031", lat: 44.3833, lon: 9.0667 },
  { nome: "Borzonasca", cap: "16041", lat: 44.4167, lon: 9.3833 },
  { nome: "Busalla", cap: "16012", lat: 44.5667, lon: 8.9500 },
  { nome: "Camogli", cap: "16032", lat: 44.3500, lon: 9.1500 },
  { nome: "Campo Ligure", cap: "16013", lat: 44.5333, lon: 8.7000 },
  { nome: "Campomorone", cap: "16014", lat: 44.5000, lon: 8.8833 },
  { nome: "Carasco", cap: "16042", lat: 44.3500, lon: 9.3500 },
  { nome: "Casarza Ligure", cap: "16030", lat: 44.2667, lon: 9.4500 },
  { nome: "Casella", cap: "16015", lat: 44.5333, lon: 9.0000 },
  { nome: "Castiglione Chiavarese", cap: "16030", lat: 44.2667, lon: 9.5167 },
  { nome: "Ceranesi", cap: "16014", lat: 44.5000, lon: 8.8500 },
  { nome: "Chiavari", cap: "16043", lat: 44.3167, lon: 9.3167 },
  { nome: "Cicagna", cap: "16044", lat: 44.4000, lon: 9.2500 },
  { nome: "Cogoleto", cap: "16016", lat: 44.3833, lon: 8.6500 },
  { nome: "Cogorno", cap: "16030", lat: 44.3167, lon: 9.3500 },
  { nome: "Coreglia Ligure", cap: "16040", lat: 44.3833, lon: 9.2667 },
  { nome: "Crocefieschi", cap: "16010", lat: 44.5833, lon: 9.0167 },
  { nome: "Davagna", cap: "16022", lat: 44.4667, lon: 9.0833 },
  { nome: "Fascia", cap: "16020", lat: 44.5833, lon: 9.2167 },
  { nome: "Favale di Malvaro", cap: "16040", lat: 44.4500, lon: 9.2500 },
  { nome: "Fontanigorda", cap: "16023", lat: 44.5500, lon: 9.3000 },
  { nome: "Genova", cap: "16100", lat: 44.4072, lon: 8.9339 },
  { nome: "Gorreto", cap: "16020", lat: 44.6000, lon: 9.2833 },
  { nome: "Isola del Cantone", cap: "16017", lat: 44.6500, lon: 8.9500 },
  { nome: "Lavagna", cap: "16033", lat: 44.3000, lon: 9.3500 },
  { nome: "Leivi", cap: "16040", lat: 44.3500, lon: 9.3167 },
  { nome: "Lorsica", cap: "16045", lat: 44.4333, lon: 9.2667 },
  { nome: "Lumarzo", cap: "16024", lat: 44.4333, lon: 9.1333 },
  { nome: "Masone", cap: "16010", lat: 44.5000, lon: 8.7167 },
  { nome: "Mele", cap: "16010", lat: 44.4500, lon: 8.7500 },
  { nome: "Mezzanego", cap: "16046", lat: 44.3833, lon: 9.3667 },
  { nome: "Mignanego", cap: "16018", lat: 44.5167, lon: 8.9167 },
  { nome: "Moconesi", cap: "16047", lat: 44.4167, lon: 9.2000 },
  { nome: "Moneglia", cap: "16030", lat: 44.2333, lon: 9.4833 },
  { nome: "Montebruno", cap: "16025", lat: 44.5167, lon: 9.2500 },
  { nome: "Montoggio", cap: "16026", lat: 44.5167, lon: 9.0500 },
  { nome: "Ne", cap: "16040", lat: 44.3500, lon: 9.4000 },
  { nome: "Neirone", cap: "16040", lat: 44.4500, lon: 9.2000 },
  { nome: "Orero", cap: "16030", lat: 44.4000, lon: 9.2667 },
  { nome: "Pieve Ligure", cap: "16031", lat: 44.3667, lon: 9.0833 },
  { nome: "Portofino", cap: "16034", lat: 44.3000, lon: 9.2000 },
  { nome: "Propata", cap: "16027", lat: 44.5667, lon: 9.1833 },
  { nome: "Rapallo", cap: "16035", lat: 44.3500, lon: 9.2333 },
  { nome: "Recco", cap: "16036", lat: 44.3667, lon: 9.1333 },
  { nome: "Rezzoaglio", cap: "16048", lat: 44.5167, lon: 9.3833 },
  { nome: "Ronco Scrivia", cap: "16019", lat: 44.6167, lon: 8.9500 },
  { nome: "Rondanina", cap: "16025", lat: 44.5667, lon: 9.2167 },
  { nome: "Rossiglione", cap: "16010", lat: 44.5667, lon: 8.6667 },
  { nome: "Rovegno", cap: "16028", lat: 44.5667, lon: 9.2667 },
  { nome: "San Colombano Certenoli", cap: "16040", lat: 44.3667, lon: 9.3167 },
  { nome: "Sant'Olcese", cap: "16010", lat: 44.4833, lon: 8.9667 },
  { nome: "Santa Margherita Ligure", cap: "16038", lat: 44.3333, lon: 9.2000 },
  { nome: "Sant'Olcese", cap: "16010", lat: 44.4833, lon: 8.9667 },
  { nome: "Santo Stefano d'Aveto", cap: "16049", lat: 44.5500, lon: 9.4500 },
  { nome: "Savignone", cap: "16010", lat: 44.5500, lon: 8.9833 },
  { nome: "Serra Riccò", cap: "16010", lat: 44.5167, lon: 8.9333 },
  { nome: "Sestri Levante", cap: "16039", lat: 44.2667, lon: 9.4000 },
  { nome: "Sori", cap: "16031", lat: 44.3667, lon: 9.1000 },
  { nome: "Tiglieto", cap: "16010", lat: 44.5167, lon: 8.6167 },
  { nome: "Torriglia", cap: "16029", lat: 44.5167, lon: 9.1500 },
  { nome: "Tribogna", cap: "16030", lat: 44.4167, lon: 9.2000 },
  { nome: "Uscio", cap: "16030", lat: 44.4167, lon: 9.1667 },
  { nome: "Valbrevenna", cap: "16010", lat: 44.5500, lon: 9.0667 },
  { nome: "Vobbia", cap: "16010", lat: 44.6000, lon: 9.0333 },
  { nome: "Zoagli", cap: "16030", lat: 44.3333, lon: 9.2667 }
];

// Funzioni helper per la provincia di Genova
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_GENOVA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_GENOVA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_GENOVA.map(citta => citta.nome);
};
