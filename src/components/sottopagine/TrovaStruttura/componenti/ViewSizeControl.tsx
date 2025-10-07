/**
 * ViewSizeControl - Controllo dimensioni vista mappa/risultati
 * 
 * 3 preset: Compatta (400px), Normale (600px), Espansa (800px).
 * Toggle button per cambiare altezza della griglia principale.
 */

import { memo } from "react";
import "../styles/view-size-control.css";

export type ViewSize = "compatta" | "normale" | "espansa";

interface ViewSizeControlProps {
  currentSize: ViewSize;
  onSizeChange: (size: ViewSize) => void;
}

export const ViewSizeControl = memo(({ currentSize, onSizeChange }: ViewSizeControlProps) => {
  // 3 modalità di visualizzazione con emoji
  const sizes: Array<{ value: ViewSize; label: string; icon: string; description: string }> = [
    {
      value: "compatta",
      label: "Compatta",
      icon: "📱",
      description: "Vista ridotta (400px)"
    },
    {
      value: "normale",
      label: "Normale",
      icon: "💻",
      description: "Vista standard (600px)"
    },
    {
      value: "espansa",
      label: "Espansa",
      icon: "🖥️",
      description: "Vista grande (800px)"
    }
  ];

  return (
    <div className="view-size-control">
      <label className="view-size-label">
        📐 Dimensione vista:
      </label>
      {/* Gruppo pulsanti: attivo evidenziato visivamente */}
      <div className="view-size-buttons">
        {sizes.map((size) => (
          <button
            key={size.value}
            className={`view-size-button ${currentSize === size.value ? "active" : ""}`}
            onClick={() => onSizeChange(size.value)}
            title={size.description}
            aria-label={`Imposta dimensione ${size.label}`}
            aria-pressed={currentSize === size.value}
          >
            <span className="view-size-icon">{size.icon}</span>
            <span className="view-size-text">{size.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
});

ViewSizeControl.displayName = "ViewSizeControl";
