/**
 * StatCard.tsx
 * 
 * Componente card per visualizzare una singola statistica.
 * Supporta overlay hover per mostrare dettagli aggiuntivi (es. tipologie).
 * 
 * Features:
 * - Numero principale formattato
 * - Label e descrizione
 * - Overlay hover opzionale con breakdown dettagli
 * - Memoizzato per performance ottimali
 * 
 * @component
 */

import React from "react";

/**
 * Props per dettaglio tipologia nell'overlay hover
 */
export interface TipologiaDetail {
    /** Numero per questa tipologia */
    number: number;
    /** Label da mostrare */
    label: string;
}

/**
 * Props per il componente StatCard
 */
export interface StatCardProps {
    /** Numero principale da visualizzare */
    number: number;

    /** Label principale della card */
    label: string;

    /** Descrizione dettagliata (sotto la label) */
    description: string;

    /** Se true, la card è espandibile con hover overlay */
    expandable?: boolean;

    /** Dettagli tipologie da mostrare nell'overlay hover (opzionale) */
    tipologie?: TipologiaDetail[];
}

/**
 * Componente StatCard - Card statistica con numero, label e descrizione
 * 
 * Ottimizzato con React.memo per evitare re-render inutili.
 * 
 * @example
 * ```tsx
 * // Card semplice
 * <StatCard
 *   number={1234}
 *   label="STRUTTURE SANITARIE"
 *   description="ospedali, ASL, farmacie in Italia"
 * />
 * 
 * // Card espandibile con tipologie
 * <StatCard
 *   number={1234}
 *   label="STRUTTURE SANITARIE"
 *   description="ospedali, ASL, farmacie in Italia"
 *   expandable
 *   tipologie={[
 *     { number: 500, label: "OSPEDALI" },
 *     { number: 300, label: "FARMACIE" }
 *   ]}
 * />
 * ```
 */
export const StatCard: React.FC<StatCardProps> = React.memo(({
    number,
    label,
    description,
    expandable = false,
    tipologie = []
}) => {
    const className = expandable ? "stat-item stat-item-expandable" : "stat-item";

    return (
        <div className={className}>
            <div className="stat-number">{number.toLocaleString('it-IT')}</div>
            <div className="stat-label">{label}</div>
            <div className="stat-description">{description}</div>

            {/* Hover overlay con le tipologie (solo se expandable) */}
            {expandable && tipologie.length > 0 && (
                <div className="hover-overlay">
                    <div className="tipologie-grid">
                        {tipologie.map((tipologia, index) => (
                            <div key={index} className="tipologia-item">
                                <div className="tipologia-number">{tipologia.number}</div>
                                <div className="tipologia-label">{tipologia.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
});

// Imposta displayName per migliore debugging
StatCard.displayName = 'StatCard';

export default StatCard;
