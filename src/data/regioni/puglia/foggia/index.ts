// Lista di tutti i comuni della provincia di Foggia
export const comuniFoggia = [
  "Foggia",
  "Accadia",
  "Alberona",
  "Anzano di Puglia",
  "Apricena",
  "Ascoli Satriano",
  "Biccari",
  "Bovino",
  "Cagnano Varano",
  "Candela",
  "Carapelle",
  "Carlantino",
  "Carpino",
  "Casalnuovo Monterotaro",
  "Casalvecchio di Puglia",
  "Castelluccio dei Sauri",
  "Castelluccio Valmaggiore",
  "Castelnuovo della Daunia",
  "Celenza Valfortore",
  "Celle di San Vito",
  "Cerignola",
  "Chieuti",
  "Deliceto",
  "Faeto",
  "Ischitella",
  "Isole Tremiti",
  "Lesina",
  "Lucera",
  "Manfredonia",
  "Mattinata",
  "Monte Sant'Angelo",
  "Monteleone di Puglia",
  "Motta Montecorvino",
  "Orsara di Puglia",
  "Orta Nova",
  "Panni",
  "Peschici",
  "Pietramontecorvino",
  "Poggio Imperiale",
  "Rignano Garganico",
  "Rocchetta Sant'Antonio",
  "Rodi Garganico",
  "Roseto Valfortore",
  "San Giovanni Rotondo",
  "San Marco in Lamis",
  "San Marco la Catola",
  "San Nicandro Garganico",
  "San Paolo di Civitate",
  "San Severo",
  "Sant'Agata di Puglia",
  "Serracapriola",
  "Stornara",
  "Stornarella",
  "Torremaggiore",
  "Troia",
  "Vico del Gargano",
  "Vieste",
  "Volturara Appula",
  "Volturino",
  "Zapponeta"
];

// Informazioni sulla provincia
export const infoProvinciaFoggia = {
  nome: "Foggia",
  sigla: "FG",
  capoluogo: "Foggia",
  numeroComuni: comuniFoggia.length,
  superficie: "6965 km²",
  popolazione: "620000 abitanti"
};

// Import delle strutture sanitarie della provincia di Foggia
import { struttureASL } from './asl';
import { struttureCupFoggia } from './cup';
import { struttureOspedaliFoggia } from './ospedali';
import { struttureFarmacieFoggia } from './farmacie';
import { struttureAmbulatoriFoggia } from './ambulatori';
import { struttureAutoscuoleFoggia } from './autoscuole';
import { struttureMotorizzazioneFoggia } from './motorizzazione';

// Export delle strutture
export {
  struttureASL,
  struttureCupFoggia,
  struttureOspedaliFoggia,
  struttureFarmacieFoggia,
  struttureAmbulatoriFoggia,
  struttureAutoscuoleFoggia,
  struttureMotorizzazioneFoggia
};

