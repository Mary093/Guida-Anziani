/**
 * FILE: puglia.ts
 * SCOPO: File principale che aggrega tutte le strutture sanitarie della regione Puglia
 * 
 * Questo file importa e combina tutti i dati delle strutture sanitarie delle 6 province pugliesi:
 * - Bari (capoluogo di regione)
 * - Brindisi 
 * - Foggia
 * - Lecce
 * - Taranto
 * - BAT (Barletta-Andria-Trani)
 * 
 * Per ogni provincia vengono importate 7 tipologie di strutture:
 * - ASL: Aziende Sanitarie Locali
 * - CUP: Centri Unici di Prenotazione
 * - Ospedali: Strutture ospedaliere pubbliche e private
 * - Farmacie: Farmacie comunali e private
 * - Ambulatori: Strutture ambulatoriali
 * - Autoscuole: Scuole guida
 * - Motorizzazione: Uffici della motorizzazione civile
 */

// Import delle strutture per provincia - BARI
import { 
  struttureASL as struttureASLBari,
  struttureCupBari,
  struttureOspedaliBari,
  struttureFarmacieBari,
  struttureAmbulatoriBari,
  struttureAutoscuoleBari,
  struttureMotorizzazioneBari
} from './bari';

// Import delle strutture per provincia - BRINDISI
import { 
  struttureASL as struttureASLBrindisi,
  struttureCupBrindisi,
  struttureOspedaliBrindisi,
  struttureFarmacieBrindisi,
  struttureAmbulatoriBrindisi,
  struttureAutoscuoleBrindisi,
  struttureMotorizzazioneBrindisi
} from './brindisi';

// Import delle strutture per provincia - FOGGIA
import { 
  struttureASL as struttureASLFoggia,
  struttureCupFoggia,
  struttureOspedaliFoggia,
  struttureFarmacieFoggia,
  struttureAmbulatoriFoggia,
  struttureAutoscuoleFoggia,
  struttureMotorizzazioneFoggia
} from './foggia';

// Import delle strutture per provincia - LECCE
import { 
  struttureASL as struttureASLLecce,
  struttureCupLecce,
  struttureOspedaliLecce,
  struttureFarmacieLecce,
  struttureAmbulatoriLecce,
  struttureAutoscuoleLecce,
  struttureMotorizzazioneLecce
} from './lecce';

// Import delle strutture per provincia - TARANTO
import { 
  struttureASL as struttureASLTaranto,
  struttureCupTaranto,
  struttureOspedaliTaranto,
  struttureFarmacieTaranto,
  struttureAmbulatoriTaranto,
  struttureAutoscuoleTaranto,
  struttureMotorizzazioneTaranto
} from './taranto';

// Import delle strutture per provincia - BAT (Barletta-Andria-Trani)
import { 
  struttureASL as struttureASLBAT,
  struttureCupBAT,
  struttureOspedaliBAT,
  struttureFarmacieBAT,
  struttureAmbulatoriBAT,
  struttureAutoscuoleBAT,
  struttureMotorizzazioneBAT
} from './bat';

/**
 * INTERFACCIA: StrutturaSanitaria
 * SCOPO: Definisce la struttura dati per tutte le strutture sanitarie e amministrative
 * 
 * Questa interfaccia viene definita localmente per evitare import circolari.
 * Ogni struttura contiene tutte le informazioni necessarie per:
 * - Identificazione univoca (id, nome, tipologia)
 * - Localizzazione geografica (indirizzo, città, provincia, regione, CAP)
 * - Coordinate GPS per mappe interattive (lat, lon, geocoded)
 * - Informazioni di contatto (telefono, orari)
 * - Servizi offerti (array di stringhe)
 */
type StrutturaSanitaria = {
  id: string;                    // Identificatore univoco della struttura
  nome: string;                  // Nome completo della struttura
  tipologia: "Ospedale" | "ASL" | "Ambulatorio" | "Farmacia" | "CUP" | "Autoscuola" | "Motorizzazione";
  indirizzo: string;             // Indirizzo completo della struttura
  citta: string;                 // Città di appartenenza
  provincia: string;             // Provincia (sigla a 2 lettere)
  regione: string;               // Regione di appartenenza
  cap: string;                   // Codice postale
  telefono?: string;             // Numero di telefono (opzionale)
  orari?: string;                // Orari di apertura (opzionale)
  servizi: string[];             // Array dei servizi offerti
  lat?: number;                  // Latitudine GPS per mappe
  lon?: number;                  // Longitudine GPS per mappe
  geocoded?: boolean;            // Flag per indicare se le coordinate sono state verificate
};

/**
 * ARRAY: strutturePuglia
 * SCOPO: Array principale che contiene tutte le strutture sanitarie e amministrative della Puglia
 * 
 * Questo array combina tutte le strutture delle 6 province pugliesi utilizzando
 * l'operatore spread (...) per unire gli array importati da ogni provincia.
 * 
 * L'ordine di aggregazione segue l'ordine geografico delle province:
 * 1. BARI (capoluogo di regione)
 * 2. BRINDISI (porto adriatico)
 * 3. FOGGIA (capitale del Tavoliere)
 * 4. LECCE (capitale del Salento)
 * 5. TARANTO (porto ionico)
 * 6. BAT (Barletta-Andria-Trani)
 * 
 * Per ogni provincia vengono incluse 7 tipologie di strutture:
 * - ASL: Aziende Sanitarie Locali
 * - CUP: Centri Unici di Prenotazione
 * - Ospedali: Strutture ospedaliere
 * - Farmacie: Farmacie comunali e private
 * - Ambulatori: Strutture ambulatoriali
 * - Autoscuole: Scuole guida
 * - Motorizzazione: Uffici della motorizzazione civile
 */
export const strutturePuglia: StrutturaSanitaria[] = [
  // ===== PROVINCIA DI BARI =====
  // Capoluogo di regione, centro economico e amministrativo della Puglia
  ...struttureASLBari,           // Aziende Sanitarie Locali
  ...struttureCupBari,           // Centri Unici di Prenotazione
  ...struttureOspedaliBari,      // Strutture ospedaliere
  ...struttureFarmacieBari,      // Farmacie comunali e private
  ...struttureAmbulatoriBari,    // Strutture ambulatoriali
  ...struttureAutoscuoleBari,    // Scuole guida
  ...struttureMotorizzazioneBari, // Uffici motorizzazione

  // ===== PROVINCIA DI BRINDISI =====
  // Porto adriatico, importante per i collegamenti con l'Albania e la Grecia
  ...struttureASLBrindisi,
  ...struttureCupBrindisi,
  ...struttureOspedaliBrindisi,
  ...struttureFarmacieBrindisi,
  ...struttureAmbulatoriBrindisi,
  ...struttureAutoscuoleBrindisi,
  ...struttureMotorizzazioneBrindisi,

  // ===== PROVINCIA DI FOGGIA =====
  // Capitale del Tavoliere, importante centro agricolo
  ...struttureASLFoggia,
  ...struttureCupFoggia,
  ...struttureOspedaliFoggia,
  ...struttureFarmacieFoggia,
  ...struttureAmbulatoriFoggia,
  ...struttureAutoscuoleFoggia,
  ...struttureMotorizzazioneFoggia,

  // ===== PROVINCIA DI LECCE =====
  // Capitale del Salento, importante centro culturale e turistico
  ...struttureASLLecce,
  ...struttureCupLecce,
  ...struttureOspedaliLecce,
  ...struttureFarmacieLecce,
  ...struttureAmbulatoriLecce,
  ...struttureAutoscuoleLecce,
  ...struttureMotorizzazioneLecce,

  // ===== PROVINCIA DI TARANTO =====
  // Porto ionico, importante centro industriale e militare
  ...struttureASLTaranto,
  ...struttureCupTaranto,
  ...struttureOspedaliTaranto,
  ...struttureFarmacieTaranto,
  ...struttureAmbulatoriTaranto,
  ...struttureAutoscuoleTaranto,
  ...struttureMotorizzazioneTaranto,

  // ===== PROVINCIA BAT (Barletta-Andria-Trani) =====
  // Provincia più recente della Puglia, istituita nel 2004
  ...struttureASLBAT,
  ...struttureCupBAT,
  ...struttureOspedaliBAT,
  ...struttureFarmacieBAT,
  ...struttureAmbulatoriBAT,
  ...struttureAutoscuoleBAT,
  ...struttureMotorizzazioneBAT,
];
