// Statistiche regionali italiane
// Dati aggiornati sui comuni, popolazione e altre informazioni demografiche

export interface StatisticheRegione {
  nome: string;
  numeroComuni: number;
  popolazione?: number;
  superficie?: number; // in km²
  capoluogo: string;
  province: string[];
}

export const STATISTICHE_REGIONI: StatisticheRegione[] = [
  {
    nome: "Abruzzo",
    numeroComuni: 305,
    capoluogo: "L'Aquila",
    province: ["L'Aquila", "Chieti", "Pescara", "Teramo"]
  },
  {
    nome: "Basilicata",
    numeroComuni: 131,
    capoluogo: "Potenza",
    province: ["Potenza", "Matera"]
  },
  {
    nome: "Calabria",
    numeroComuni: 404,
    capoluogo: "Catanzaro",
    province: ["Catanzaro", "Cosenza", "Crotone", "Reggio Calabria", "Vibo Valentia"]
  },
  {
    nome: "Campania",
    numeroComuni: 550,
    capoluogo: "Napoli",
    province: ["Napoli", "Avellino", "Benevento", "Caserta", "Salerno"]
  },
  {
    nome: "Emilia-Romagna",
    numeroComuni: 330,
    capoluogo: "Bologna",
    province: ["Bologna", "Ferrara", "Forlì-Cesena", "Modena", "Parma", "Piacenza", "Ravenna", "Reggio Emilia", "Rimini"]
  },
  {
    nome: "Friuli-Venezia Giulia",
    numeroComuni: 215,
    capoluogo: "Trieste",
    province: ["Trieste", "Udine", "Pordenone", "Gorizia"]
  },
  {
    nome: "Lazio",
    numeroComuni: 378,
    capoluogo: "Roma",
    province: ["Roma", "Frosinone", "Latina", "Rieti", "Viterbo"]
  },
  {
    nome: "Liguria",
    numeroComuni: 234,
    capoluogo: "Genova",
    province: ["Genova", "Imperia", "La Spezia", "Savona"]
  },
  {
    nome: "Lombardia",
    numeroComuni: 1504,
    capoluogo: "Milano",
    province: ["Milano", "Bergamo", "Brescia", "Como", "Cremona", "Mantova", "Pavia", "Sondrio", "Varese", "Lecco", "Lodi", "Monza e Brianza"]
  },
  {
    nome: "Marche",
    numeroComuni: 228,
    capoluogo: "Ancona",
    province: ["Ancona", "Ascoli Piceno", "Fermo", "Macerata", "Pesaro e Urbino"]
  },
  {
    nome: "Molise",
    numeroComuni: 136,
    capoluogo: "Campobasso",
    province: ["Campobasso", "Isernia"]
  },
  {
    nome: "Piemonte",
    numeroComuni: 1181,
    capoluogo: "Torino",
    province: ["Torino", "Alessandria", "Asti", "Biella", "Cuneo", "Novara", "Verbano-Cusio-Ossola", "Vercelli"]
  },
  {
    nome: "Puglia",
    numeroComuni: 258,
    capoluogo: "Bari",
    province: ["Bari", "Barletta-Andria-Trani", "Brindisi", "Foggia", "Lecce", "Taranto"]
  },
  {
    nome: "Sardegna",
    numeroComuni: 377,
    capoluogo: "Cagliari",
    province: ["Cagliari", "Carbonia-Iglesias", "Medio Campidano", "Nuoro", "Ogliastra", "Olbia-Tempio", "Oristano", "Sassari"]
  },
  {
    nome: "Sicilia",
    numeroComuni: 390,
    capoluogo: "Palermo",
    province: ["Palermo", "Agrigento", "Caltanissetta", "Catania", "Enna", "Messina", "Ragusa", "Siracusa", "Trapani"]
  },
  {
    nome: "Toscana",
    numeroComuni: 273,
    capoluogo: "Firenze",
    province: ["Firenze", "Arezzo", "Grosseto", "Livorno", "Lucca", "Massa-Carrara", "Pisa", "Pistoia", "Prato", "Siena"]
  },
  {
    nome: "Trentino-Alto Adige",
    numeroComuni: 282,
    capoluogo: "Trento",
    province: ["Trento", "Bolzano"]
  },
  {
    nome: "Umbria",
    numeroComuni: 92,
    capoluogo: "Perugia",
    province: ["Perugia", "Terni"]
  },
  {
    nome: "Valle d'Aosta",
    numeroComuni: 74,
    capoluogo: "Aosta",
    province: ["Aosta"]
  },
  {
    nome: "Veneto",
    numeroComuni: 563,
    capoluogo: "Venezia",
    province: ["Venezia", "Belluno", "Padova", "Rovigo", "Treviso", "Verona", "Vicenza"]
  }
];

// Funzioni helper per accedere alle statistiche
export const getStatisticheByRegione = (nomeRegione: string): StatisticheRegione | undefined => {
  return STATISTICHE_REGIONI.find(regione => 
    regione.nome.toLowerCase() === nomeRegione.toLowerCase()
  );
};

export const getNumeroComuniByRegione = (nomeRegione: string): number | undefined => {
  const regione = getStatisticheByRegione(nomeRegione);
  return regione?.numeroComuni;
};

export const getAllStatistiche = (): StatisticheRegione[] => {
  return STATISTICHE_REGIONI;
};

export const getStatistichePerProvincia = (): Record<string, number> => {
  const stats: Record<string, number> = {};
  STATISTICHE_REGIONI.forEach(regione => {
    stats[regione.nome] = regione.numeroComuni;
  });
  return stats;
};

