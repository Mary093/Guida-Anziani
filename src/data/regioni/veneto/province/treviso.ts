// Città principali della provincia di Treviso
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_TREVISO: Citta[] = [
  { nome: "Treviso", cap: "31100", lat: 45.6667, lon: 12.2500 },
  { nome: "Altivole", cap: "31030", lat: 45.7500, lon: 11.9500 },
  { nome: "Arcade", cap: "31030", lat: 45.7833, lon: 12.2167 },
  { nome: "Asolo", cap: "31011", lat: 45.8000, lon: 11.9167 },
  { nome: "Borso del Grappa", cap: "31030", lat: 45.8167, lon: 11.7833 },
  { nome: "Breda di Piave", cap: "31030", lat: 45.7167, lon: 12.3333 },
  { nome: "Caerano di San Marco", cap: "31031", lat: 45.7833, lon: 11.9333 },
  { nome: "Cappella Maggiore", cap: "31012", lat: 45.9667, lon: 12.3500 },
  { nome: "Carbonera", cap: "31030", lat: 45.6833, lon: 12.2833 },
  { nome: "Casale sul Sile", cap: "31032", lat: 45.6000, lon: 12.2333 },
  { nome: "Casier", cap: "31030", lat: 45.6500, lon: 12.2833 },
  { nome: "Castelcucco", cap: "31030", lat: 45.8333, lon: 11.8833 },
  { nome: "Castelfranco Veneto", cap: "31033", lat: 45.6667, lon: 11.9167 },
  { nome: "Castello di Godego", cap: "31030", lat: 45.7000, lon: 11.8667 },
  { nome: "Cavaso del Tomba", cap: "31034", lat: 45.8667, lon: 11.9000 },
  { nome: "Cessalto", cap: "31040", lat: 45.7167, lon: 12.6167 },
  { nome: "Chiarano", cap: "31040", lat: 45.7333, lon: 12.5833 },
  { nome: "Cimadolmo", cap: "31010", lat: 45.7833, lon: 12.3667 },
  { nome: "Cison di Valmarino", cap: "31030", lat: 45.9667, lon: 12.1500 },
  { nome: "Codognè", cap: "31013", lat: 45.8667, lon: 12.4167 },
  { nome: "Colle Umberto", cap: "31014", lat: 45.9500, lon: 12.3500 },
  { nome: "Conegliano", cap: "31015", lat: 45.8833, lon: 12.3000 },
  { nome: "Cordignano", cap: "31016", lat: 45.9500, lon: 12.4167 },
  { nome: "Cornuda", cap: "31041", lat: 45.8333, lon: 12.0000 },
  { nome: "Crespano del Grappa", cap: "31017", lat: 45.8333, lon: 11.8333 },
  { nome: "Crocetta del Montello", cap: "31035", lat: 45.8333, lon: 12.0333 },
  { nome: "Farra di Soligo", cap: "31010", lat: 45.9000, lon: 12.1167 },
  { nome: "Follina", cap: "31051", lat: 45.9500, lon: 12.1167 },
  { nome: "Fontanelle", cap: "31043", lat: 45.8333, lon: 12.4667 },
  { nome: "Fonte", cap: "31010", lat: 45.7833, lon: 12.4667 },
  { nome: "Fregona", cap: "31010", lat: 46.0000, lon: 12.3333 },
  { nome: "Gaiarine", cap: "31018", lat: 45.8833, lon: 12.4833 },
  { nome: "Giavera del Montello", cap: "31040", lat: 45.8000, lon: 12.1667 },
  { nome: "Godega di Sant'Urbano", cap: "31010", lat: 45.9333, lon: 12.4000 },
  { nome: "Gorgo al Monticano", cap: "31040", lat: 45.8167, lon: 12.5500 },
  { nome: "Istrana", cap: "31036", lat: 45.6833, lon: 12.1000 },
  { nome: "Loria", cap: "31037", lat: 45.7167, lon: 12.1333 },
  { nome: "Mansuè", cap: "31040", lat: 45.8167, lon: 12.5333 },
  { nome: "Mareno di Piave", cap: "31010", lat: 45.8333, lon: 12.3500 },
  { nome: "Maser", cap: "31010", lat: 45.8000, lon: 11.9667 },
  { nome: "Maserada sul Piave", cap: "31052", lat: 45.7500, lon: 12.3167 },
  { nome: "Meduna di Livenza", cap: "31040", lat: 45.8000, lon: 12.6167 },
  { nome: "Miane", cap: "31050", lat: 45.9500, lon: 12.0833 },
  { nome: "Mogliano Veneto", cap: "31021", lat: 45.5667, lon: 12.2333 },
  { nome: "Monastier di Treviso", cap: "31050", lat: 45.7833, lon: 12.4333 },
  { nome: "Monfumo", cap: "31010", lat: 45.8333, lon: 11.9167 },
  { nome: "Montebelluna", cap: "31044", lat: 45.7667, lon: 12.0500 },
  { nome: "Morgano", cap: "31050", lat: 45.6500, lon: 12.0833 },
  { nome: "Moriago della Battaglia", cap: "31010", lat: 45.8667, lon: 12.1000 },
  { nome: "Motta di Livenza", cap: "31045", lat: 45.7667, lon: 12.6000 },
  { nome: "Nervesa della Battaglia", cap: "31040", lat: 45.8167, lon: 12.2000 },
  { nome: "Oderzo", cap: "31046", lat: 45.7833, lon: 12.5000 },
  { nome: "Ormelle", cap: "31024", lat: 45.7833, lon: 12.4167 },
  { nome: "Orsago", cap: "31010", lat: 45.9333, lon: 12.4167 },
  { nome: "Paese", cap: "31038", lat: 45.6667, lon: 12.1500 },
  { nome: "Pederobba", cap: "31040", lat: 45.8667, lon: 11.9500 },
  { nome: "Pieve di Soligo", cap: "31053", lat: 45.9000, lon: 12.1667 },
  { nome: "Ponte di Piave", cap: "31047", lat: 45.7167, lon: 12.4667 },
  { nome: "Ponzano Veneto", cap: "31050", lat: 45.7167, lon: 12.2000 },
  { nome: "Portobuffolè", cap: "31040", lat: 45.8500, lon: 12.5333 },
  { nome: "Possagno", cap: "31054", lat: 45.8500, lon: 11.8667 },
  { nome: "Povegliano", cap: "31050", lat: 45.7667, lon: 12.2000 },
  { nome: "Preganziol", cap: "31022", lat: 45.6000, lon: 12.2333 },
  { nome: "Quinto di Treviso", cap: "31055", lat: 45.6500, lon: 12.1667 },
  { nome: "Refrontolo", cap: "31020", lat: 45.9167, lon: 12.2000 },
  { nome: "Resana", cap: "31023", lat: 45.6333, lon: 11.9500 },
  { nome: "Revine Lago", cap: "31020", lat: 45.9833, lon: 12.2500 },
  { nome: "Riese Pio X", cap: "31039", lat: 45.7167, lon: 11.9167 },
  { nome: "Roncade", cap: "31056", lat: 45.6167, lon: 12.3667 },
  { nome: "Salgareda", cap: "31040", lat: 45.7000, lon: 12.5000 },
  { nome: "San Biagio di Callalta", cap: "31048", lat: 45.6833, lon: 12.3833 },
  { nome: "San Fior", cap: "31020", lat: 45.9167, lon: 12.3500 },
  { nome: "San Pietro di Feletto", cap: "31020", lat: 45.9167, lon: 12.2500 },
  { nome: "San Polo di Piave", cap: "31020", lat: 45.7833, lon: 12.3833 },
  { nome: "Santa Lucia di Piave", cap: "31025", lat: 45.8500, lon: 12.2833 },
  { nome: "San Vendemiano", cap: "31020", lat: 45.8833, lon: 12.3500 },
  { nome: "San Zenone degli Ezzelini", cap: "31020", lat: 45.7833, lon: 11.8333 },
  { nome: "Sarmede", cap: "31026", lat: 45.9833, lon: 12.3833 },
  { nome: "Segusino", cap: "31040", lat: 45.9167, lon: 11.9500 },
  { nome: "Sernaglia della Battaglia", cap: "31020", lat: 45.8667, lon: 12.1333 },
  { nome: "Silea", cap: "31057", lat: 45.6500, lon: 12.3000 },
  { nome: "Spresiano", cap: "31027", lat: 45.7833, lon: 12.2500 },
  { nome: "Susegana", cap: "31058", lat: 45.8500, lon: 12.2500 },
  { nome: "Tarzo", cap: "31020", lat: 45.9667, lon: 12.2333 },
  { nome: "Trevignano", cap: "31040", lat: 45.7333, lon: 12.1000 },
  { nome: "Treviso", cap: "31100", lat: 45.6667, lon: 12.2500 },
  { nome: "Valdobbiadene", cap: "31049", lat: 45.9167, lon: 11.9500 },
  { nome: "Vazzola", cap: "31028", lat: 45.8333, lon: 12.3833 },
  { nome: "Vedelago", cap: "31050", lat: 45.6833, lon: 12.0167 },
  { nome: "Vidor", cap: "31020", lat: 45.8667, lon: 12.0333 },
  { nome: "Villorba", cap: "31050", lat: 45.7333, lon: 12.2333 },
  { nome: "Vittorio Veneto", cap: "31029", lat: 45.9833, lon: 12.3000 },
  { nome: "Volpago del Montello", cap: "31040", lat: 45.7833, lon: 12.1167 },
  { nome: "Zenson di Piave", cap: "31050", lat: 45.6833, lon: 12.4833 },
  { nome: "Zero Branco", cap: "31059", lat: 45.6000, lon: 12.1667 }
];

// Funzioni helper per la provincia di Treviso
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_TREVISO.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_TREVISO.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_TREVISO.map(citta => citta.nome);
};
