// Lista di tutti i comuni della provincia di Brindisi
export const comuniBrindisi = [
  "Brindisi",
  "Carovigno",
  "Ceglie Messapica",
  "Cellino San Marco",
  "Cisternino",
  "Erchie",
  "Fasano",
  "Francavilla Fontana",
  "Latiano",
  "Mesagne",
  "Oria",
  "Ostuni",
  "San Donaci",
  "San Michele Salentino",
  "San Pancrazio Salentino",
  "San Pietro Vernotico",
  "San Vito dei Normanni",
  "Torchiarolo",
  "Torre Santa Susanna",
  "Villa Castelli"
];

// Informazioni sulla provincia
export const infoProvinciaBrindisi = {
  nome: "Brindisi",
  sigla: "BR",
  capoluogo: "Brindisi",
  numeroComuni: comuniBrindisi.length,
  superficie: "1839 km²",
  popolazione: "400000 abitanti"
};

// Import delle strutture sanitarie della provincia di Brindisi
import { struttureASL } from './asl';
import { struttureCupBrindisi } from './cup';
import { struttureOspedaliBrindisi } from './ospedali';
import { struttureFarmacieBrindisi } from './farmacie';
import { struttureAmbulatoriBrindisi } from './ambulatori';
import { struttureAutoscuoleBrindisi } from './autoscuole';
import { struttureMotorizzazioneBrindisi } from './motorizzazione';

// Export delle strutture
export { 
  struttureASL,
  struttureCupBrindisi,
  struttureOspedaliBrindisi,
  struttureFarmacieBrindisi,
  struttureAmbulatoriBrindisi,
  struttureAutoscuoleBrindisi,
  struttureMotorizzazioneBrindisi
};

