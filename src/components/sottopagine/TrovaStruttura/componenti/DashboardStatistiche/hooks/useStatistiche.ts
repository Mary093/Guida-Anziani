/**
 * useStatistiche.ts
 * 
 * Custom hook per calcolare e gestire le statistiche del dashboard.
 * Utilizza useMemo per ottimizzare le performance evitando ricalcoli inutili.
 * 
 * Features:
 * - Calcolo statistiche da database
 * - Aggregazione dati regionali
 * - Calcolo strutture per tipologia
 * - Memoization per performance
 * 
 * @module useStatistiche
 */

import { useMemo } from "react";
import { calcolaStatisticheDatabase } from "../../../../../../data/statisticheDatabase";
import { STATISTICHE_REGIONI } from "../../../../../../data/statisticheRegionali";

/**
 * Statistiche aggregate delle strutture sanitarie
 */
export interface Statistiche {
    /** Numero totale di strutture sanitarie */
    totaleStrutture: number;

    /** Numero totale di province coperte */
    totaleProvince: number;

    /** Numero totale di servizi disponibili */
    totaleServizi: number;

    /** Numero strutture con telefono */
    struttureConTelefono: number;

    /** Regioni con più strutture */
    regioniConPiuStrutture: Array<{ regione: string; count: number; percentuale: number }>;

    /** Numero totale di comuni italiani */
    totaleComuni: number;

    /** Statistiche per tipologia */
    strutturePerTipologia: {
        ospedali: number;
        asl: number;
        farmacie: number;
        ambulatori: number;
        cup: number;
    };
}

/**
 * Custom hook per calcolare statistiche dashboard
 * 
 * Utilizza useMemo per evitare ricalcoli costosi ad ogni render.
 * Le statistiche vengono calcolate una sola volta e mantenute in cache.
 * 
 * @returns {Statistiche} Oggetto con tutte le statistiche calcolate
 * 
 * @example
 * ```tsx
 * const DashboardStatistiche = () => {
 *   const stats = useStatistiche();
 *   
 *   return (
 *     <div>
 *       <p>Totale strutture: {stats.totaleStrutture}</p>
 *       <p>Ospedali: {stats.strutturePerTipologia.ospedali}</p>
 *     </div>
 *   );
 * };
 * ```
 */
export const useStatistiche = (): Statistiche => {
    // Calcola statistiche base (memoizzate)
    const statisticheBase = useMemo(() => {
        return calcolaStatisticheDatabase();
    }, []);

    // Calcola totale comuni (memoizzato)
    const totaleComuni = useMemo(() => {
        return STATISTICHE_REGIONI.reduce((sum, regione) => sum + regione.numeroComuni, 0);
    }, []);

    // Calcola strutture per tipologia (memoizzato)
    const strutturePerTipologia = useMemo(() => {
        const tipologie = statisticheBase.strutturePerTipologia;

        return {
            ospedali: tipologie['Ospedale'] || 0,
            asl: tipologie['ASL'] || 0,
            farmacie: tipologie['Farmacia'] || 0,
            ambulatori: tipologie['Ambulatorio'] || 0,
            cup: tipologie['CUP'] || 0
        };
    }, [statisticheBase.strutturePerTipologia]);

    // Ritorna oggetto statistiche completo (memoizzato)
    return useMemo<Statistiche>(() => ({
        totaleStrutture: statisticheBase.totaleStrutture,
        totaleProvince: statisticheBase.totaleProvince,
        totaleServizi: statisticheBase.totaleServizi,
        struttureConTelefono: statisticheBase.struttureConTelefono,
        regioniConPiuStrutture: statisticheBase.regioniConPiuStrutture,
        totaleComuni,
        strutturePerTipologia
    }), [statisticheBase, totaleComuni, strutturePerTipologia]);
};

export default useStatistiche;
