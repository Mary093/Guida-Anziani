import React from 'react';
import './DashboardStatistiche.css';

// Import componenti ottimizzati
import { StatCard } from './StatCard';
import { CoverageInfo } from './CoverageInfo';

// Import custom hook
import { useStatistiche } from './hooks/useStatistiche';

const DashboardStatistiche: React.FC = () => {
  // Usa il custom hook per ottenere tutte le statistiche (memoizzate)
  const stats = useStatistiche();

  return (
    <div className="dashboard-statistiche-anagrafe">
      <div className="stats-container">
        <h2 className="stats-title">Numeri</h2>
        <p className="stats-subtitle">
          I dati principali sulle strutture sanitarie italiane, <strong>accessibili</strong> e <strong>costantemente aggiornati</strong>.
        </p>

        <div className="stats-grid">
          <StatCard
            number={stats.totaleStrutture}
            label="STRUTTURE SANITARIE"
            description="ospedali, ASL, farmacie, ambulatori e CUP in tutto il territorio nazionale"
            expandable
            tipologie={[
              { number: stats.strutturePerTipologia.ospedali, label: "OSPEDALI" },
              { number: stats.strutturePerTipologia.asl, label: "ASL" },
              { number: stats.strutturePerTipologia.farmacie, label: "FARMACIE" },
              { number: stats.strutturePerTipologia.ambulatori, label: "AMBULATORI" },
              { number: stats.strutturePerTipologia.cup, label: "CUP" }
            ]}
          />

          <StatCard
            number={stats.regioniConPiuStrutture.length}
            label="REGIONI ITALIANE"
            description="copertura completa di tutte le regioni e province autonome d'Italia"
          />

          <StatCard
            number={stats.totaleComuni}
            label="COMUNI ITALIANI"
            description="copertura completa di tutti i comuni d'Italia, dal Nord al Sud"
          />
        </div>

        <CoverageInfo
          totaleProvince={stats.totaleProvince}
          struttureConTelefono={stats.struttureConTelefono}
          totaleServizi={stats.totaleServizi}
        />

        <div className="stats-footer">
          <p>Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          })}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardStatistiche;