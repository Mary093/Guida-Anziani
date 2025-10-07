/**
 * FILE: bari/index.ts
 * SCOPO: File di aggregazione per tutte le strutture sanitarie della provincia di Bari
 * 
 * Questo file importa e aggrega tutti i dati delle strutture sanitarie della provincia di Bari,
 * che è il capoluogo di regione e rappresenta il centro economico e amministrativo della Puglia.
 * 
 * STRUTTURE INCLUSE:
 * - ASL: Aziende Sanitarie Locali
 * - CUP: Centri Unici di Prenotazione
 * - Ospedali: Strutture ospedaliere pubbliche e private
 * - Farmacie: Farmacie comunali e private
 * - Ambulatori: Strutture ambulatoriali
 * - Autoscuole: Scuole guida
 * - Motorizzazione: Uffici della motorizzazione civile
 */

/**
 * ARRAY: comuniBari
 * SCOPO: Lista di tutti i comuni della provincia di Bari
 * 
 * Questo array contiene i nomi di tutti i 52 comuni della provincia di Bari,
 * utili per la ricerca e il filtraggio delle strutture sanitarie.
 */
export const comuniBari = [
  "Bari",
  "Acquaviva delle Fonti",
  "Adelfia",
  "Alberobello",
  "Altamura",
  "Bari",
  "Binetto",
  "Bisceglie",
  "Bitonto",
  "Bitritto",
  "Capurso",
  "Casamassima",
  "Cassano delle Murge",
  "Castellana Grotte",
  "Cellamare",
  "Conversano",
  "Corato",
  "Gioia del Colle",
  "Giovinazzo",
  "Gravina in Puglia",
  "Grumo Appula",
  "Locorotondo",
  "Modugno",
  "Mola di Bari",
  "Molfetta",
  "Monopoli",
  "Noci",
  "Noicattaro",
  "Palo del Colle",
  "Poggiorsini",
  "Polignano a Mare",
  "Putignano",
  "Rutigliano",
  "Ruvo di Puglia",
  "Sammichele di Bari",
  "Sannicandro di Bari",
  "Santeramo in Colle",
  "Terlizzi",
  "Toritto",
  "Triggiano",
  "Turi",
  "Valenzano"
];

/**
 * OGGETTO: infoProvinciaBari
 * SCOPO: Informazioni generali sulla provincia di Bari
 * 
 * Contiene i dati principali della provincia:
 * - Nome e sigla
 * - Capoluogo
 * - Numero di comuni
 * - Superficie e popolazione
 */
export const infoProvinciaBari = {
  nome: "Bari",
  sigla: "BA",
  capoluogo: "Bari",
  numeroComuni: comuniBari.length,
  superficie: "3825 km²",
  popolazione: "1258000 abitanti"
};

// ===== IMPORT DELLE STRUTTURE SANITARIE =====
// Import di tutte le tipologie di strutture sanitarie della provincia di Bari
import { aslBari } from './asl';
import { struttureCupBari } from './cup';
import { struttureOspedaliBari } from './ospedali';
import { struttureFarmacieBari } from './farmacie';
import { struttureAmbulatoriBari } from './ambulatori';
import { struttureAutoscuoleBari } from './autoscuole';
import { struttureMotorizzazioneBari } from './motorizzazione';

// ===== EXPORT DELLE STRUTTURE SANITARIE =====
// Re-export di tutte le strutture sanitarie per facilitare l'importazione
export { 
  aslBari as struttureASL,
  struttureCupBari,
  struttureOspedaliBari,
  struttureFarmacieBari,
  struttureAmbulatoriBari,
  struttureAutoscuoleBari,
  struttureMotorizzazioneBari
};

