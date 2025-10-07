/**
 * Custom hook per gestire i filtri di ricerca delle strutture sanitarie.
 * Centralizza tutta la logica di filtraggio per strutture statiche (database)
 * e dinamiche (OpenStreetMap), oltre alla gestione delle città disponibili.
 */

import { useMemo, useState } from "react";
import type { OsmFeature } from "../types";
import type { StrutturaSanitaria } from "../../../../data/strutture";
import { getCittaByProvincia, PROVINCE_SIGLE } from "../utilità/mappatoreRegioni";
import { sanitizeCap } from "../utilità/formattaIndirizzo";

/**
 * Interfaccia per i parametri di input dell'hook
 */
interface UseTrovaStrutturaFiltersParams {
    /** Array di strutture statiche dal database */
    struttureSanitarie: StrutturaSanitaria[];
    /** Array di feature OSM da filtrare */
    osmFeatures: OsmFeature[];
}

/**
 * Interfaccia per il valore di ritorno dell'hook
 */
interface UseTrovaStrutturaFiltersReturn {
    // Stati dei filtri
    cap: string;
    tipologia: string;
    regione: string;
    provincia: string;
    citta: string;
    nomeStruttura: string;
    ordinamento: string;

    // Setter per i filtri
    setCap: (value: string) => void;
    setTipologia: (value: string) => void;
    setRegione: (value: string) => void;
    setProvincia: (value: string) => void;
    setCitta: (value: string) => void;
    setNomeStruttura: (value: string) => void;
    setOrdinamento: (value: string) => void;

    // Dati computati
    cittaDisponibili: string[];
    filteredOsmFeatures: OsmFeature[];
    filteredStatic: StrutturaSanitaria[];
    hasLocalFilters: boolean;

    // Azioni
    resetFilters: () => void;
}

/**
 * Hook personalizzato per gestire tutti i filtri di ricerca delle strutture sanitarie.
 * 
 * Questo hook centralizza:
 * - Stati di tutti i filtri (CAP, tipologia, regione, provincia, città, nome, ordinamento)
 * - Logica di filtraggio per strutture OSM (real-time da OpenStreetMap)
 * - Logica di filtraggio per strutture statiche (database interno)
 * - Calcolo delle città disponibili in base alla provincia selezionata
 * - Ordinamento dei risultati
 * - Reset di tutti i filtri
 * 
 * **Logica di filtraggio OSM:**
 * - Tipologia: mappa le categorie OSM alle tipologie del sistema
 * - CAP: cerca nel campo address (supporta CAP parziali ≥3 cifre)
 * - Città: filtra per città specifica
 * - Provincia: filtra per tutte le città della provincia
 * 
 * **Logica di filtraggio strutture statiche:**
 * - CAP: confronto per prefisso
 * - Tipologia, Regione, Nome: confronto esatto o includes
 * - Provincia: gestisce sia nomi completi che sigle (BA, BR, FG, LE, TA)
 * - Città: confronto bidirezionale (supporta varianti ortografiche)
 * 
 * @param params - Parametri contenenti array strutture e funzioni utility
 * @returns Oggetto contenente stati, dati filtrati e funzioni di controllo
 * 
 * @example
 * ```tsx
 * const {
 *   cap, setCap,
 *   regione, setRegione,
 *   provincia, setProvincia,
 *   citta, setCitta,
 *   cittaDisponibili,
 *   filteredStatic,
 *   filteredOsmFeatures,
 *   resetFilters
 * } = useTrovaStrutturaFilters({
 *   struttureSanitarie,
 *   osmFeatures
 * });
 * ```
 */
export const useFiltraggio = ({
    struttureSanitarie,
    osmFeatures
}: UseTrovaStrutturaFiltersParams): UseTrovaStrutturaFiltersReturn => {
    // Stati per i filtri di ricerca
    const [cap, setCap] = useState<string>("");
    const [tipologia, setTipologia] = useState<string>("");
    const [regione, setRegione] = useState<string>("");
    const [provincia, setProvincia] = useState<string>("");
    const [citta, setCitta] = useState<string>("");
    const [nomeStruttura, setNomeStruttura] = useState<string>("");
    const [ordinamento, setOrdinamento] = useState<string>("nome");

    /**
     * Flag che indica se ci sono filtri locali attivi (regione/provincia/città).
     * Utilizzato per disabilitare la ricerca OSM globale quando si usano filtri regionali.
     */
    const hasLocalFilters = Boolean(regione || provincia || citta);

    /**
     * Calcola le città disponibili in base alla regione e provincia selezionate.
     */
    const cittaDisponibili = useMemo(() => {
        if (!provincia || !regione) return [];
        return getCittaByProvincia(regione, provincia);
    }, [provincia, regione]);

    /**
     * Filtra i risultati OSM in base ai filtri attivi.
     * Applica filtri per tipologia, CAP, città e provincia.
     */
    const filteredOsmFeatures = useMemo(() => {
        let filtered = osmFeatures;

        // Filtra per tipologia se selezionata
        if (tipologia) {
            filtered = filtered.filter((feature) => {
                const category = feature.category.toLowerCase();
                const tipologiaLower = tipologia.toLowerCase();

                // Mappa le categorie OSM alle tipologie del sistema
                switch (tipologiaLower) {
                    case "ospedale":
                        return (
                            category.includes("ospedale") || category.includes("hospital")
                        );
                    case "farmacia":
                        return (
                            category.includes("farmacia") || category.includes("pharmacy")
                        );
                    case "asl":
                        return (
                            category.includes("asl") ||
                            category.includes("clinica") ||
                            category.includes("clinic")
                        );
                    case "ambulatorio":
                        return (
                            category.includes("ambulatorio") ||
                            category.includes("studio medico") ||
                            category.includes("doctors")
                        );
                    case "cup":
                        return (
                            category.includes("cup") ||
                            category.includes("ufficio") ||
                            category.includes("office")
                        );
                    default:
                        return true;
                }
            });
        }

        // Filtra per CAP se inserito (minimo 3 cifre)
        if (cap && cap.length >= 3) {
            const capValue = sanitizeCap(cap);
            filtered = filtered.filter((feature) => {
                const address = feature.address?.toLowerCase() || "";

                if (capValue.length >= 5) {
                    // CAP completo: cerca corrispondenza esatta
                    return address.includes(capValue);
                } else {
                    // CAP parziale: cerca corrispondenza parziale
                    return address.includes(capValue);
                }
            });
        }

        // Filtra per città se selezionata (priorità sulla provincia)
        if (citta) {
            filtered = filtered.filter((feature) => {
                const address = feature.address?.toLowerCase() || "";
                return address.includes(citta.toLowerCase());
            });
        } else if (provincia && regione) {
            // Se è selezionata solo la provincia, filtra per tutte le città di quella provincia
            const cittaInProvincia = getCittaByProvincia(regione, provincia);
            filtered = filtered.filter((feature) => {
                const address = feature.address?.toLowerCase() || "";
                return cittaInProvincia.some((cittaNome: string) =>
                    address.includes(cittaNome.toLowerCase())
                );
            });
        }

        return filtered;
    }, [osmFeatures, tipologia, provincia, citta, cap, regione]);

    /**
     * Filtra le strutture statiche dal database in base ai filtri attivi.
     * Applica filtri per CAP, tipologia, regione, provincia, città, nome.
     * Ordina i risultati in base al criterio selezionato.
     */
    const filteredStatic = useMemo(() => {
        const capValue = sanitizeCap(cap);

        const filtered = struttureSanitarie.filter((struttura) => {
            // Verifica CAP (minimo 3 cifre, confronto per prefisso)
            const matchesCap =
                capValue.length >= 3 ? struttura.cap.startsWith(capValue) : true;

            // Verifica tipologia (confronto esatto)
            const matchesTipologia = tipologia
                ? struttura.tipologia === tipologia
                : true;

            // Verifica regione (confronto esatto)
            const matchesRegione = regione ? struttura.regione === regione : true;

            // Verifica nome struttura (confronto case-insensitive con includes)
            const matchesNome = nomeStruttura
                ? struttura.nome.toLowerCase().includes(nomeStruttura.toLowerCase())
                : true;

            // Se è selezionata una città specifica, filtra per quella città
            if (citta) {
                const matchesCitta =
                    struttura.citta.toLowerCase().includes(citta.toLowerCase()) ||
                    citta.toLowerCase().includes(struttura.citta.toLowerCase());
                return (
                    matchesCap &&
                    matchesTipologia &&
                    matchesRegione &&
                    matchesCitta &&
                    matchesNome
                );
            }

            // Se è selezionata solo la provincia, mostra tutte le città di quella provincia
            // Supporta sia nomi completi che sigle (es: "Bari" o "BA")
            const matchesProvincia = provincia
                ? struttura.provincia.toLowerCase() === provincia.toLowerCase() ||
                struttura.provincia.toLowerCase() ===
                PROVINCE_SIGLE[provincia]?.toLowerCase()
                : true;

            return (
                matchesCap &&
                matchesTipologia &&
                matchesRegione &&
                matchesProvincia &&
                matchesNome
            );
        });

        // Ordinamento dei risultati in base al criterio selezionato
        const sorted = [...filtered].sort((a, b) => {
            switch (ordinamento) {
                case "nome":
                    return a.nome.localeCompare(b.nome, "it");
                case "tipologia":
                    return a.tipologia.localeCompare(b.tipologia, "it");
                case "citta":
                    return a.citta.localeCompare(b.citta, "it");
                case "provincia":
                    return a.provincia.localeCompare(b.provincia, "it");
                case "regione":
                    return a.regione.localeCompare(b.regione, "it");
                default:
                    return 0;
            }
        });

        return sorted;
    }, [
        cap,
        tipologia,
        regione,
        provincia,
        citta,
        nomeStruttura,
        ordinamento,
        struttureSanitarie
    ]);

    /**
     * Reset di tutti i filtri ai valori di default.
     * Utile per il pulsante "Reset" nell'interfaccia.
     */
    const resetFilters = () => {
        setCap("");
        setTipologia("");
        setRegione("");
        setProvincia("");
        setCitta("");
        setNomeStruttura("");
        setOrdinamento("nome");
    };

    return {
        // Stati dei filtri
        cap,
        tipologia,
        regione,
        provincia,
        citta,
        nomeStruttura,
        ordinamento,

        // Setter
        setCap,
        setTipologia,
        setRegione,
        setProvincia,
        setCitta,
        setNomeStruttura,
        setOrdinamento,

        // Dati computati
        cittaDisponibili,
        filteredOsmFeatures,
        filteredStatic,
        hasLocalFilters,

        // Azioni
        resetFilters
    };
};
