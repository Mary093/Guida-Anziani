/**
 * CoverageInfo.tsx
 * 
 * Componente per visualizzare le informazioni di copertura del servizio.
 * Mostra dati su province coperte, contatti disponibili e servizi offerti.
 * 
 * Features:
 * - Lista informazioni con icone
 * - Formattazione numeri italiana
 * - Componente memoizzato per performance
 * 
 * @component
 */

import React from "react";

/**
 * Props per singola voce di copertura
 */
export interface CoverageItemData {
    /** Icona emoji da visualizzare */
    icon: string;

    /** Titolo in grassetto */
    title: string;

    /** Testo descrittivo */
    text: string;
}

/**
 * Props per il componente CoverageInfo
 */
export interface CoverageInfoProps {
    /** Numero totale di province coperte */
    totaleProvince: number;

    /** Numero di strutture con telefono */
    struttureConTelefono: number;

    /** Numero totale di servizi disponibili */
    totaleServizi: number;
}

/**
 * Componente CoverageInfo - Sezione informazioni copertura servizio
 * 
 * Ottimizzato con React.memo per evitare re-render quando le props non cambiano.
 * 
 * @example
 * ```tsx
 * <CoverageInfo
 *   totaleProvince={107}
 *   struttureConTelefono={850}
 *   totaleServizi={2500}
 * />
 * ```
 */
export const CoverageInfo: React.FC<CoverageInfoProps> = React.memo(({
    totaleProvince,
    struttureConTelefono,
    totaleServizi
}) => {
    // Prepara i dati delle voci di copertura
    const coverageItems: CoverageItemData[] = [
        {
            icon: "🗺️",
            title: "Copertura Provinciale",
            text: `${totaleProvince} province italiane coperte`
        },
        {
            icon: "📞",
            title: "Informazioni Complete",
            text: `${struttureConTelefono} strutture con contatti telefonici`
        },
        {
            icon: "🔧",
            title: "Servizi Diversificati",
            text: `${totaleServizi.toLocaleString('it-IT')} servizi sanitari disponibili`
        }
    ];

    return (
        <div className="coverage-info">
            {coverageItems.map((item, index) => (
                <div key={index} className="coverage-item">
                    <span className="coverage-icon">{item.icon}</span>
                    <span className="coverage-text">
                        <strong>{item.title}</strong> - {item.text}
                    </span>
                </div>
            ))}
        </div>
    );
});

// Imposta displayName per migliore debugging
CoverageInfo.displayName = 'CoverageInfo';

export default CoverageInfo;
