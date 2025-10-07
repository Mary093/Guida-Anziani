// Città principali della provincia di Verona
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_VERONA: Citta[] = [
  { nome: "Verona", cap: "37100", lat: 45.4333, lon: 10.9833 },
  { nome: "Affi", cap: "37010", lat: 45.5500, lon: 10.7833 },
  { nome: "Albaredo d'Adige", cap: "37040", lat: 45.3167, lon: 11.2667 },
  { nome: "Angiari", cap: "37050", lat: 45.2167, lon: 11.2833 },
  { nome: "Arcole", cap: "37040", lat: 45.3500, lon: 11.2833 },
  { nome: "Badia Calavena", cap: "37030", lat: 45.5667, lon: 11.1500 },
  { nome: "Bardolino", cap: "37011", lat: 45.5500, lon: 10.7167 },
  { nome: "Belfiore", cap: "37050", lat: 45.3833, lon: 11.2000 },
  { nome: "Bevilacqua", cap: "37040", lat: 45.2333, lon: 11.4000 },
  { nome: "Bonavigo", cap: "37040", lat: 45.2500, lon: 11.2833 },
  { nome: "Boschi Sant'Anna", cap: "37040", lat: 45.2167, lon: 11.3500 },
  { nome: "Bosco Chiesanuova", cap: "37021", lat: 45.6167, lon: 11.0333 },
  { nome: "Bovolone", cap: "37051", lat: 45.2500, lon: 11.1167 },
  { nome: "Brentino Belluno", cap: "37020", lat: 45.6500, lon: 10.8833 },
  { nome: "Brenzone sul Garda", cap: "37010", lat: 45.7000, lon: 10.7667 },
  { nome: "Bussolengo", cap: "37012", lat: 45.4667, lon: 10.8500 },
  { nome: "Buttapietra", cap: "37060", lat: 45.3500, lon: 11.0000 },
  { nome: "Caldiero", cap: "37042", lat: 45.4167, lon: 11.1833 },
  { nome: "Caprino Veronese", cap: "37013", lat: 45.6000, lon: 10.8000 },
  { nome: "Casaleone", cap: "37052", lat: 45.1667, lon: 11.2000 },
  { nome: "Castagnaro", cap: "37043", lat: 45.1167, lon: 11.4000 },
  { nome: "Castel d'Azzano", cap: "37060", lat: 45.3500, lon: 10.9500 },
  { nome: "Castelnuovo del Garda", cap: "37014", lat: 45.4333, lon: 10.7500 },
  { nome: "Cavaion Veronese", cap: "37010", lat: 45.5333, lon: 10.7667 },
  { nome: "Cazzano di Tramigna", cap: "37030", lat: 45.4833, lon: 11.2000 },
  { nome: "Cerea", cap: "37053", lat: 45.2000, lon: 11.2167 },
  { nome: "Cerro Veronese", cap: "37020", lat: 45.6167, lon: 11.0333 },
  { nome: "Cologna Veneta", cap: "37044", lat: 45.3000, lon: 11.3833 },
  { nome: "Colognola ai Colli", cap: "37030", lat: 45.4333, lon: 11.1833 },
  { nome: "Concamarise", cap: "37050", lat: 45.2000, lon: 11.1333 },
  { nome: "Costermano sul Garda", cap: "37010", lat: 45.5833, lon: 10.7500 },
  { nome: "Dolcè", cap: "37020", lat: 45.6000, lon: 10.8500 },
  { nome: "Erbè", cap: "37060", lat: 45.2333, lon: 10.9667 },
  { nome: "Erbezzo", cap: "37020", lat: 45.6333, lon: 11.0000 },
  { nome: "Ferrara di Monte Baldo", cap: "37020", lat: 45.6667, lon: 10.8667 },
  { nome: "Fumane", cap: "37022", lat: 45.5500, lon: 10.8833 },
  { nome: "Garda", cap: "37016", lat: 45.5667, lon: 10.7000 },
  { nome: "Gazzo Veronese", cap: "37060", lat: 45.1333, lon: 11.0833 },
  { nome: "Grezzana", cap: "37023", lat: 45.5167, lon: 11.0167 },
  { nome: "Illasi", cap: "37031", lat: 45.4667, lon: 11.1833 },
  { nome: "Isola della Scala", cap: "37063", lat: 45.2667, lon: 11.0000 },
  { nome: "Isola Rizza", cap: "37050", lat: 45.2833, lon: 11.2000 },
  { nome: "Lavagno", cap: "37030", lat: 45.4333, lon: 11.1333 },
  { nome: "Lazise", cap: "37017", lat: 45.5000, lon: 10.7333 },
  { nome: "Legnago", cap: "37045", lat: 45.1833, lon: 11.3000 },
  { nome: "Malcesine", cap: "37018", lat: 45.7667, lon: 10.8167 },
  { nome: "Marano di Valpolicella", cap: "37020", lat: 45.5500, lon: 10.9167 },
  { nome: "Mezzane di Sotto", cap: "37030", lat: 45.4833, lon: 11.1333 },
  { nome: "Minerbe", cap: "37046", lat: 45.2333, lon: 11.3333 },
  { nome: "Montecchia di Crosara", cap: "37030", lat: 45.4833, lon: 11.2500 },
  { nome: "Monteforte d'Alpone", cap: "37032", lat: 45.4167, lon: 11.2833 },
  { nome: "Mozzecane", cap: "37060", lat: 45.3000, lon: 10.8167 },
  { nome: "Negrar di Valpolicella", cap: "37024", lat: 45.5333, lon: 10.9333 },
  { nome: "Nogara", cap: "37054", lat: 45.1833, lon: 11.0667 },
  { nome: "Nogarole Rocca", cap: "37060", lat: 45.2833, lon: 10.8667 },
  { nome: "Oppeano", cap: "37050", lat: 45.3000, lon: 11.1833 },
  { nome: "Palù", cap: "37050", lat: 45.3167, lon: 11.1500 },
  { nome: "Pastrengo", cap: "37010", lat: 45.4833, lon: 10.8000 },
  { nome: "Pescantina", cap: "37026", lat: 45.4833, lon: 10.8667 },
  { nome: "Peschiera del Garda", cap: "37019", lat: 45.4333, lon: 10.6833 },
  { nome: "Povegliano Veronese", cap: "37064", lat: 45.3500, lon: 10.8833 },
  { nome: "Pressana", cap: "37040", lat: 45.2833, lon: 11.4000 },
  { nome: "Rivoli Veronese", cap: "37010", lat: 45.5667, lon: 10.8167 },
  { nome: "Roncà", cap: "37030", lat: 45.4667, lon: 11.3000 },
  { nome: "Ronco all'Adige", cap: "37055", lat: 45.3333, lon: 11.2333 },
  { nome: "Roverchiara", cap: "37050", lat: 45.2667, lon: 11.2500 },
  { nome: "Roveredo di Guà", cap: "37040", lat: 45.2667, lon: 11.4500 },
  { nome: "Roverè Veronese", cap: "37028", lat: 45.6000, lon: 11.0667 },
  { nome: "Salizzole", cap: "37056", lat: 45.2333, lon: 11.0833 },
  { nome: "San Bonifacio", cap: "37047", lat: 45.4000, lon: 11.2667 },
  { nome: "San Giovanni Ilarione", cap: "37035", lat: 45.5167, lon: 11.2333 },
  { nome: "San Giovanni Lupatoto", cap: "37057", lat: 45.3833, lon: 11.0333 },
  { nome: "Sanguinetto", cap: "37058", lat: 45.1833, lon: 11.1500 },
  { nome: "San Martino Buon Albergo", cap: "37036", lat: 45.4167, lon: 11.1000 },
  { nome: "San Mauro di Saline", cap: "37030", lat: 45.5667, lon: 11.1167 },
  { nome: "San Pietro di Morubio", cap: "37050", lat: 45.2333, lon: 11.2333 },
  { nome: "San Zeno di Montagna", cap: "37010", lat: 45.6333, lon: 10.7333 },
  { nome: "Sarego", cap: "36040", lat: 45.4167, lon: 11.4000 },
  { nome: "Selva di Progno", cap: "37030", lat: 45.6167, lon: 11.1333 },
  { nome: "Soave", cap: "37038", lat: 45.4167, lon: 11.2500 },
  { nome: "Sommacampagna", cap: "37066", lat: 45.4000, lon: 10.8500 },
  { nome: "Sona", cap: "37060", lat: 45.4333, lon: 10.8333 },
  { nome: "Sorgà", cap: "37060", lat: 45.2167, lon: 10.9833 },
  { nome: "Terrazzo", cap: "37040", lat: 45.1667, lon: 11.4000 },
  { nome: "Torri del Benaco", cap: "37010", lat: 45.6167, lon: 10.6833 },
  { nome: "Tregnago", cap: "37039", lat: 45.5167, lon: 11.1667 },
  { nome: "Trevenzuolo", cap: "37060", lat: 45.2667, lon: 10.9333 },
  { nome: "Valeggio sul Mincio", cap: "37067", lat: 45.3500, lon: 10.7333 },
  { nome: "Velo Veronese", cap: "37030", lat: 45.6000, lon: 11.1000 },
  { nome: "Verona", cap: "37100", lat: 45.4333, lon: 10.9833 },
  { nome: "Veronella", cap: "37040", lat: 45.3167, lon: 11.3167 },
  { nome: "Vestenanova", cap: "37030", lat: 45.5667, lon: 11.2167 },
  { nome: "Vigasio", cap: "37068", lat: 45.3167, lon: 10.9333 },
  { nome: "Villa Bartolomea", cap: "37049", lat: 45.1500, lon: 11.3500 },
  { nome: "Villafranca di Verona", cap: "37069", lat: 45.3500, lon: 10.8500 },
  { nome: "Zevio", cap: "37059", lat: 45.3667, lon: 11.1333 },
  { nome: "Zimella", cap: "37040", lat: 45.3333, lon: 11.3667 }
];

// Funzioni helper per la provincia di Verona
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_VERONA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_VERONA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_VERONA.map(citta => citta.nome);
};
