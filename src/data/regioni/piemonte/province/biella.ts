// Città principali della provincia di Biella
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_BIELLA: Citta[] = [
  { nome: "Biella", cap: "13900", lat: 45.5667, lon: 8.0500 },
  { nome: "Ailoche", cap: "13861", lat: 45.7000, lon: 8.2167 },
  { nome: "Andorno Micca", cap: "13811", lat: 45.6000, lon: 8.0500 },
  { nome: "Benna", cap: "13871", lat: 45.5167, lon: 8.1167 },
  { nome: "Biella", cap: "13900", lat: 45.5667, lon: 8.0500 },
  { nome: "Bioglio", cap: "13841", lat: 45.6167, lon: 8.1333 },
  { nome: "Borriana", cap: "13872", lat: 45.5000, lon: 8.0333 },
  { nome: "Brusnengo", cap: "13862", lat: 45.6000, lon: 8.2500 },
  { nome: "Callabiana", cap: "13821", lat: 45.6167, lon: 8.1000 },
  { nome: "Camandona", cap: "13821", lat: 45.6500, lon: 8.1000 },
  { nome: "Camburzano", cap: "13891", lat: 45.5500, lon: 8.0000 },
  { nome: "Campiglia Cervo", cap: "13812", lat: 45.6667, lon: 8.0000 },
  { nome: "Candelo", cap: "13878", lat: 45.5500, lon: 8.1000 },
  { nome: "Caprile", cap: "13864", lat: 45.6833, lon: 8.2167 },
  { nome: "Casapinta", cap: "13866", lat: 45.6000, lon: 8.2000 },
  { nome: "Castelletto Cervo", cap: "13853", lat: 45.5167, lon: 8.2500 },
  { nome: "Cavaglià", cap: "13881", lat: 45.4000, lon: 8.1000 },
  { nome: "Cerrione", cap: "13882", lat: 45.4667, lon: 8.0667 },
  { nome: "Coggiola", cap: "13863", lat: 45.6833, lon: 8.1833 },
  { nome: "Cossato", cap: "13836", lat: 45.5667, lon: 8.1833 },
  { nome: "Crevacuore", cap: "13865", lat: 45.6833, lon: 8.2500 },
  { nome: "Curino", cap: "13865", lat: 45.6333, lon: 8.2333 },
  { nome: "Donato", cap: "13893", lat: 45.5167, lon: 7.9000 },
  { nome: "Dorzano", cap: "13881", lat: 45.4167, lon: 8.1000 },
  { nome: "Gaglianico", cap: "13894", lat: 45.5500, lon: 8.0833 },
  { nome: "Gifflenga", cap: "13874", lat: 45.4833, lon: 8.2333 },
  { nome: "Graglia", cap: "13895", lat: 45.5667, lon: 7.9833 },
  { nome: "Lessona", cap: "13853", lat: 45.5833, lon: 8.2000 },
  { nome: "Magnano", cap: "13887", lat: 45.4667, lon: 8.0000 },
  { nome: "Massazza", cap: "13873", lat: 45.4833, lon: 8.1167 },
  { nome: "Masserano", cap: "13866", lat: 45.6000, lon: 8.2167 },
  { nome: "Mezzana Mortigliengo", cap: "13831", lat: 45.6167, lon: 8.1833 },
  { nome: "Miagliano", cap: "13816", lat: 45.6167, lon: 8.0500 },
  { nome: "Mongrando", cap: "13888", lat: 45.5167, lon: 7.9833 },
  { nome: "Mottalciata", cap: "13874", lat: 45.5000, lon: 8.2000 },
  { nome: "Muzzano", cap: "13895", lat: 45.5667, lon: 7.9833 },
  { nome: "Netro", cap: "13896", lat: 45.5333, lon: 7.9500 },
  { nome: "Occhieppo Inferiore", cap: "13897", lat: 45.5500, lon: 8.0167 },
  { nome: "Occhieppo Superiore", cap: "13898", lat: 45.5667, lon: 8.0000 },
  { nome: "Pettinengo", cap: "13843", lat: 45.6167, lon: 8.1000 },
  { nome: "Piatto", cap: "13844", lat: 45.6000, lon: 8.1333 },
  { nome: "Piedicavallo", cap: "13812", lat: 45.7000, lon: 7.9500 },
  { nome: "Pollone", cap: "13814", lat: 45.5833, lon: 8.0000 },
  { nome: "Ponderano", cap: "13875", lat: 45.5333, lon: 8.0500 },
  { nome: "Portula", cap: "13833", lat: 45.6667, lon: 8.1833 },
  { nome: "Pralungo", cap: "13899", lat: 45.5833, lon: 8.0333 },
  { nome: "Pray", cap: "13867", lat: 45.6667, lon: 8.2167 },
  { nome: "Quaregna Cerreto", cap: "13854", lat: 45.5833, lon: 8.1667 },
  { nome: "Ronco Biellese", cap: "13845", lat: 45.5833, lon: 8.1167 },
  { nome: "Roppolo", cap: "13883", lat: 45.4167, lon: 8.0667 },
  { nome: "Rosazza", cap: "13815", lat: 45.6667, lon: 7.9833 },
  { nome: "Sagliano Micca", cap: "13816", lat: 45.6167, lon: 8.0500 },
  { nome: "Sala Biellese", cap: "13884", lat: 45.5000, lon: 7.9833 },
  { nome: "Salussola", cap: "13885", lat: 45.4500, lon: 8.1167 },
  { nome: "Sandigliano", cap: "13876", lat: 45.5167, lon: 8.0667 },
  { nome: "Sordevolo", cap: "13817", lat: 45.5667, lon: 7.9667 },
  { nome: "Sostegno", cap: "13868", lat: 45.6500, lon: 8.2667 },
  { nome: "Strona", cap: "13823", lat: 45.6167, lon: 8.1667 },
  { nome: "Tavigliano", cap: "13811", lat: 45.6167, lon: 8.0500 },
  { nome: "Ternengo", cap: "13844", lat: 45.6000, lon: 8.1167 },
  { nome: "Tollegno", cap: "13818", lat: 45.5833, lon: 8.0500 },
  { nome: "Torrazzo", cap: "13884", lat: 45.5000, lon: 7.9500 },
  { nome: "Valdengo", cap: "13855", lat: 45.5667, lon: 8.1333 },
  { nome: "Vallanzengo", cap: "13847", lat: 45.6000, lon: 8.1500 },
  { nome: "Valle Mosso", cap: "13825", lat: 45.6167, lon: 8.1500 },
  { nome: "Valle San Nicolao", cap: "13847", lat: 45.6000, lon: 8.1333 },
  { nome: "Veglio", cap: "13824", lat: 45.6333, lon: 8.1167 },
  { nome: "Verrone", cap: "13871", lat: 45.5000, lon: 8.1167 },
  { nome: "Vigliano Biellese", cap: "13856", lat: 45.5667, lon: 8.1000 },
  { nome: "Villa del Bosco", cap: "13868", lat: 45.6167, lon: 8.2667 },
  { nome: "Villanova Biellese", cap: "13877", lat: 45.4833, lon: 8.2000 },
  { nome: "Viverone", cap: "13886", lat: 45.4167, lon: 8.0500 },
  { nome: "Zimone", cap: "13887", lat: 45.4500, lon: 8.0333 },
  { nome: "Zubiena", cap: "13888", lat: 45.4833, lon: 7.9833 },
  { nome: "Zumaglia", cap: "13848", lat: 45.5833, lon: 8.0833 }
];

// Funzioni helper per la provincia di Biella
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_BIELLA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_BIELLA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_BIELLA.map(citta => citta.nome);
};
