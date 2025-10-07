import type { StrutturaSanitaria } from '../../../strutture';

export const struttureASL: StrutturaSanitaria[] = [
  {
    id: "asl-taranto",
    nome: "ASL Taranto",
    tipologia: "ASL",
    indirizzo: "Via Ancona, 20",
    citta: "Taranto",
    provincia: "TA",
    regione: "Puglia",
    cap: "74100",
    telefono: "099 4581111",
    orari: "Lun-Ven 8:00-14:00, Mar-Gio 8:00-14:00 e 15:00-17:00",
    servizi: ["Assistenza sanitaria", "Medicina preventiva", "Igiene pubblica", "Servizi veterinari", "Servizi farmaceutici"],
    lat: 40.4167,
    lon: 17.2333,
    geocoded: true,
  },
];
