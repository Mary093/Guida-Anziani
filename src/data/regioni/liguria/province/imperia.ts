// Città della provincia di Imperia
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_IMPERIA: Citta[] = [
  { nome: "Imperia", cap: "18100", lat: 43.8833, lon: 8.0333 },
  { nome: "Airole", cap: "18030", lat: 43.8667, lon: 7.5500 },
  { nome: "Apricale", cap: "18035", lat: 43.8833, lon: 7.6500 },
  { nome: "Aquila d'Arroscia", cap: "18020", lat: 44.0000, lon: 8.0000 },
  { nome: "Armo", cap: "18026", lat: 44.0833, lon: 7.9167 },
  { nome: "Aurigo", cap: "18020", lat: 43.9833, lon: 7.9167 },
  { nome: "Badalucco", cap: "18010", lat: 43.9167, lon: 7.8500 },
  { nome: "Bajardo", cap: "18031", lat: 43.9000, lon: 7.7167 },
  { nome: "Bordighera", cap: "18012", lat: 43.7833, lon: 7.6667 },
  { nome: "Borghetto d'Arroscia", cap: "18020", lat: 44.0500, lon: 7.9833 },
  { nome: "Borgomaro", cap: "18021", lat: 43.9667, lon: 7.9333 },
  { nome: "Camporosso", cap: "18033", lat: 43.8167, lon: 7.6167 },
  { nome: "Caravonica", cap: "18020", lat: 43.9833, lon: 7.9500 },
  { nome: "Carpasio", cap: "18010", lat: 43.9500, lon: 7.8667 },
  { nome: "Castellaro", cap: "18011", lat: 43.8667, lon: 7.8667 },
  { nome: "Castel Vittorio", cap: "18030", lat: 43.9167, lon: 7.6667 },
  { nome: "Ceriana", cap: "18034", lat: 43.8833, lon: 7.7667 },
  { nome: "Chiusanico", cap: "18027", lat: 43.9667, lon: 7.9833 },
  { nome: "Chiusavecchia", cap: "18027", lat: 43.9667, lon: 7.9833 },
  { nome: "Cipressa", cap: "18017", lat: 43.8500, lon: 7.9333 },
  { nome: "Civezza", cap: "18017", lat: 43.8667, lon: 7.9500 },
  { nome: "Cosio d'Arroscia", cap: "18023", lat: 44.0667, lon: 7.8333 },
  { nome: "Costarainera", cap: "18017", lat: 43.8500, lon: 7.9500 },
  { nome: "Diano Arentino", cap: "18013", lat: 43.9500, lon: 8.0167 },
  { nome: "Diano Castello", cap: "18013", lat: 43.9167, lon: 8.0667 },
  { nome: "Diano Marina", cap: "18013", lat: 43.9000, lon: 8.0833 },
  { nome: "Diano San Pietro", cap: "18013", lat: 43.9333, lon: 8.0500 },
  { nome: "Dolceacqua", cap: "18035", lat: 43.8500, lon: 7.6167 },
  { nome: "Dolcedo", cap: "18020", lat: 43.9167, lon: 7.9500 },
  { nome: "Imperia", cap: "18100", lat: 43.8833, lon: 8.0333 },
  { nome: "Isolabona", cap: "18030", lat: 43.8833, lon: 7.6333 },
  { nome: "Lucinasco", cap: "18020", lat: 43.9667, lon: 7.9667 },
  { nome: "Mendatica", cap: "18025", lat: 44.0833, lon: 7.8000 },
  { nome: "Molini di Triora", cap: "18010", lat: 43.9833, lon: 7.7667 },
  { nome: "Montalto Ligure", cap: "18010", lat: 43.9333, lon: 7.8500 },
  { nome: "Montegrosso Pian Latte", cap: "18025", lat: 44.0667, lon: 7.8167 },
  { nome: "Olivetta San Michele", cap: "18030", lat: 43.8833, lon: 7.5167 },
  { nome: "Ospedaletti", cap: "18014", lat: 43.8000, lon: 7.7167 },
  { nome: "Perinaldo", cap: "18032", lat: 43.8667, lon: 7.6667 },
  { nome: "Pietrabruna", cap: "18010", lat: 43.8833, lon: 7.9000 },
  { nome: "Pieve di Teco", cap: "18026", lat: 44.0500, lon: 7.9167 },
  { nome: "Pigna", cap: "18037", lat: 43.9333, lon: 7.6667 },
  { nome: "Pompeiana", cap: "18015", lat: 43.8500, lon: 7.8833 },
  { nome: "Pontedassio", cap: "18027", lat: 43.9333, lon: 8.0167 },
  { nome: "Pornassio", cap: "18024", lat: 44.0667, lon: 7.8667 },
  { nome: "Prelà", cap: "18020", lat: 43.9167, lon: 7.9333 },
  { nome: "Ranzo", cap: "18020", lat: 44.0000, lon: 8.0167 },
  { nome: "Rezzo", cap: "18026", lat: 44.0167, lon: 7.8667 },
  { nome: "Riva Ligure", cap: "18015", lat: 43.8333, lon: 7.8833 },
  { nome: "Rocchetta Nervina", cap: "18030", lat: 43.8833, lon: 7.6000 },
  { nome: "San Bartolomeo al Mare", cap: "18016", lat: 43.9167, lon: 8.1000 },
  { nome: "San Biagio della Cima", cap: "18036", lat: 43.8167, lon: 7.6500 },
  { nome: "San Lorenzo al Mare", cap: "18017", lat: 43.8500, lon: 7.9667 },
  { nome: "Sanremo", cap: "18038", lat: 43.8167, lon: 7.7667 },
  { nome: "Santo Stefano al Mare", cap: "18010", lat: 43.8333, lon: 7.9000 },
  { nome: "Seborga", cap: "18012", lat: 43.8167, lon: 7.7000 },
  { nome: "Soldano", cap: "18036", lat: 43.8167, lon: 7.6500 },
  { nome: "Taggia", cap: "18018", lat: 43.8667, lon: 7.8500 },
  { nome: "Terzorio", cap: "18010", lat: 43.8500, lon: 7.9000 },
  { nome: "Triora", cap: "18010", lat: 43.9833, lon: 7.7667 },
  { nome: "Vallebona", cap: "18019", lat: 43.8167, lon: 7.6667 },
  { nome: "Vallecrosia", cap: "18019", lat: 43.8000, lon: 7.6500 },
  { nome: "Vasia", cap: "18020", lat: 43.9333, lon: 7.9500 },
  { nome: "Ventimiglia", cap: "18039", lat: 43.7833, lon: 7.6000 },
  { nome: "Vessalico", cap: "18020", lat: 44.0333, lon: 7.9667 },
  { nome: "Villa Faraldi", cap: "18010", lat: 43.9667, lon: 8.0833 }
];

// Funzioni helper per la provincia di Imperia
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_IMPERIA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_IMPERIA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_IMPERIA.map(citta => citta.nome);
};
