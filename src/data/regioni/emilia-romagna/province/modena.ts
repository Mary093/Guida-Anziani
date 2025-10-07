// Città della provincia di Modena
export interface Citta {
  nome: string;
  cap: string;
  lat: number;
  lon: number;
}

export const CITTA_MODENA: Citta[] = [
  { nome: "Modena", cap: "41100", lat: 44.6500, lon: 10.9167 },
  { nome: "Bastiglia", cap: "41030", lat: 44.7167, lon: 10.9833 },
  { nome: "Bomporto", cap: "41030", lat: 44.7333, lon: 11.0333 },
  { nome: "Campogalliano", cap: "41011", lat: 44.6833, lon: 10.8500 },
  { nome: "Camposanto", cap: "41031", lat: 44.7833, lon: 11.1333 },
  { nome: "Carpi", cap: "41012", lat: 44.7833, lon: 10.8833 },
  { nome: "Castelfranco Emilia", cap: "41013", lat: 44.6000, lon: 11.0500 },
  { nome: "Castelnuovo Rangone", cap: "41051", lat: 44.5500, lon: 10.9333 },
  { nome: "Castelvetro di Modena", cap: "41014", lat: 44.5000, lon: 10.9500 },
  { nome: "Cavezzo", cap: "41032", lat: 44.8333, lon: 11.0333 },
  { nome: "Concordia sulla Secchia", cap: "41033", lat: 44.9167, lon: 10.9833 },
  { nome: "Fanano", cap: "41021", lat: 44.2167, lon: 10.8000 },
  { nome: "Finale Emilia", cap: "41034", lat: 44.8333, lon: 11.2833 },
  { nome: "Fiorano Modenese", cap: "41042", lat: 44.5333, lon: 10.8333 },
  { nome: "Fiumalbo", cap: "41022", lat: 44.1833, lon: 10.6500 },
  { nome: "Formigine", cap: "41043", lat: 44.5667, lon: 10.8500 },
  { nome: "Frassinoro", cap: "41044", lat: 44.3000, lon: 10.5667 },
  { nome: "Guiglia", cap: "41052", lat: 44.4167, lon: 10.9667 },
  { nome: "Lama Mocogno", cap: "41023", lat: 44.3167, lon: 10.7333 },
  { nome: "Maranello", cap: "41053", lat: 44.5167, lon: 10.8667 },
  { nome: "Marano sul Panaro", cap: "41054", lat: 44.4500, lon: 10.9667 },
  { nome: "Medolla", cap: "41036", lat: 44.8500, lon: 11.0667 },
  { nome: "Mirandola", cap: "41037", lat: 44.8833, lon: 11.0667 },
  { nome: "Modena", cap: "41100", lat: 44.6500, lon: 10.9167 },
  { nome: "Montecreto", cap: "41025", lat: 44.2500, lon: 10.7167 },
  { nome: "Montefiorino", cap: "41045", lat: 44.3500, lon: 10.6167 },
  { nome: "Montese", cap: "41055", lat: 44.2667, lon: 10.9333 },
  { nome: "Nonantola", cap: "41015", lat: 44.6667, lon: 11.0333 },
  { nome: "Novi di Modena", cap: "41016", lat: 44.8833, lon: 10.9000 },
  { nome: "Palagano", cap: "41046", lat: 44.3167, lon: 10.6500 },
  { nome: "Pavullo nel Frignano", cap: "41026", lat: 44.3333, lon: 10.8333 },
  { nome: "Pievepelago", cap: "41027", lat: 44.2000, lon: 10.6167 },
  { nome: "Polinago", cap: "41040", lat: 44.3500, lon: 10.7167 },
  { nome: "Prignano sulla Secchia", cap: "41048", lat: 44.4333, lon: 10.6833 },
  { nome: "Ravarino", cap: "41017", lat: 44.7167, lon: 11.1000 },
  { nome: "Riolunato", cap: "41020", lat: 44.2167, lon: 10.6500 },
  { nome: "San Cesario sul Panaro", cap: "41018", lat: 44.5667, lon: 11.0333 },
  { nome: "San Felice sul Panaro", cap: "41038", lat: 44.8333, lon: 11.1333 },
  { nome: "San Possidonio", cap: "41039", lat: 44.8833, lon: 10.9833 },
  { nome: "San Prospero", cap: "41030", lat: 44.7833, lon: 11.0167 },
  { nome: "Sassuolo", cap: "41049", lat: 44.5500, lon: 10.7833 },
  { nome: "Savignano sul Panaro", cap: "41056", lat: 44.4833, lon: 11.0333 },
  { nome: "Serramazzoni", cap: "41028", lat: 44.4167, lon: 10.7833 },
  { nome: "Sestola", cap: "41029", lat: 44.2333, lon: 10.7667 },
  { nome: "Soliera", cap: "41019", lat: 44.7333, lon: 10.9167 },
  { nome: "Spilamberto", cap: "41057", lat: 44.5333, lon: 11.0167 },
  { nome: "Vignola", cap: "41058", lat: 44.4833, lon: 11.0000 },
  { nome: "Zocca", cap: "41059", lat: 44.3500, lon: 10.9833 }
];

// Funzioni helper per la provincia di Modena
export const getCittaByName = (nome: string): Citta | undefined => {
  return CITTA_MODENA.find(citta => citta.nome.toLowerCase() === nome.toLowerCase());
};

export const getCittaByCap = (cap: string): Citta | undefined => {
  return CITTA_MODENA.find(citta => citta.cap === cap);
};

export const getAllCittaNames = (): string[] => {
  return CITTA_MODENA.map(citta => citta.nome);
};
