import React, { useState, useMemo } from 'react';
import { getComuniPerRegione, getStatisticheComuni, cercaComune } from '../../data/elencoComuni';
import type { ComuneInfo } from '../../data/elencoComuni';
import './ElencoComuni.css';

const ElencoComuni: React.FC = () => {
  const [regioneSelezionata, setRegioneSelezionata] = useState<string>('');
  const [cerca, setCerca] = useState<string>('');
  const [ordinamento, setOrdinamento] = useState<'nome' | 'provincia' | 'strutture'>('nome');
  const [visualizzaTutti, setVisualizzaTutti] = useState<boolean>(false);

  const comuniPerRegione = getComuniPerRegione();
  const statistiche = getStatisticheComuni();

  // Filtra i comuni in base alla ricerca
  const comuniFiltrati = useMemo(() => {
    if (cerca.trim()) {
      return cercaComune(cerca);
    }
    
    if (regioneSelezionata) {
      const regione = comuniPerRegione.find(r => r.regione === regioneSelezionata);
      return regione ? regione.comuni : [];
    }
    
    return [];
  }, [cerca, regioneSelezionata, comuniPerRegione]);

  // Ordina i comuni
  const comuniOrdinati = useMemo(() => {
    return [...comuniFiltrati].sort((a, b) => {
      switch (ordinamento) {
        case 'nome':
          return a.nome.localeCompare(b.nome);
        case 'provincia':
          return a.provincia.localeCompare(b.provincia) || a.nome.localeCompare(b.nome);
        case 'strutture':
          return b.numeroStrutture - a.numeroStrutture;
        default:
          return 0;
      }
    });
  }, [comuniFiltrati, ordinamento]);

  const resetFiltri = () => {
    setRegioneSelezionata('');
    setCerca('');
    setVisualizzaTutti(false);
  };

  return (
    <div className="elenco-comuni">
      <div className="container">
        <h1 className="title">Elenco Comuni nel Database</h1>
        
        {/* Statistiche Generali */}
        <div className="stats-summary">
          <div className="stat-card">
            <h3>Totale Comuni</h3>
            <p className="stat-number">{statistiche.totaleComuni}</p>
          </div>
          <div className="stat-card">
            <h3>Regioni Coperte</h3>
            <p className="stat-number">{statistiche.regioniConComuni}</p>
          </div>
          <div className="stat-card">
            <h3>Regione con più Comuni</h3>
            <p className="stat-name">{statistiche.topRegioni[0]?.regione}</p>
            <p className="stat-number">{statistiche.topRegioni[0]?.numeroComuni}</p>
          </div>
        </div>

        {/* Filtri e Ricerca */}
        <div className="filters-section">
          <div className="filters-row">
            <div className="filter-group">
              <label htmlFor="ricerca">Cerca Comune:</label>
              <input
                id="ricerca"
                type="text"
                value={cerca}
                onChange={(e) => setCerca(e.target.value)}
                placeholder="Inserisci il nome del comune..."
                className="search-input"
              />
            </div>
            
            <div className="filter-group">
              <label htmlFor="regione">Filtra per Regione:</label>
              <select
                id="regione"
                value={regioneSelezionata}
                onChange={(e) => setRegioneSelezionata(e.target.value)}
                className="region-select"
              >
                <option value="">Tutte le regioni</option>
                {comuniPerRegione.map(regione => (
                  <option key={regione.regione} value={regione.regione}>
                    {regione.regione} ({regione.numeroComuni} comuni)
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="ordinamento">Ordina per:</label>
              <select
                id="ordinamento"
                value={ordinamento}
                onChange={(e) => setOrdinamento(e.target.value as 'nome' | 'provincia' | 'strutture')}
                className="sort-select"
              >
                <option value="nome">Nome</option>
                <option value="provincia">Provincia</option>
                <option value="strutture">Numero Strutture</option>
              </select>
            </div>
          </div>
          
          <div className="filters-actions">
            <button onClick={resetFiltri} className="btn btn-secondary">
              Reset Filtri
            </button>
            <button 
              onClick={() => setVisualizzaTutti(!visualizzaTutti)} 
              className="btn btn-primary"
            >
              {visualizzaTutti ? 'Visualizza Solo Risultati' : 'Visualizza Tutti'}
            </button>
          </div>
        </div>

        {/* Lista Comuni */}
        <div className="results-section">
          {!visualizzaTutti ? (
            // Vista con filtri
            <>
              <h2>
                {cerca ? `Risultati per "${cerca}"` : 
                 regioneSelezionata ? `Comuni in ${regioneSelezionata}` : 
                 'Seleziona una regione o cerca un comune'}
              </h2>
              <p className="results-count">
                {comuniOrdinati.length} comune{comuniOrdinati.length !== 1 ? 'i' : ''} trovato{comuniOrdinati.length !== 1 ? 'i' : ''}
              </p>
              
              <div className="comuni-grid">
                {comuniOrdinati.map((comune) => (
                  <div key={`${comune.nome}-${comune.provincia}`} className="comune-card">
                    <h3>{comune.nome}</h3>
                    <p><strong>Provincia:</strong> {comune.provincia}</p>
                    <p><strong>Regione:</strong> {comune.regione}</p>
                    <p><strong>CAP:</strong> {comune.cap}</p>
                    <p><strong>Strutture:</strong> {comune.numeroStrutture}</p>
                    <div className="tipologie">
                      <strong>Tipologie:</strong>
                      <div className="tipologie-tags">
                        {comune.tipologieStrutture.map(tipologia => (
                          <span key={tipologia} className="tipologia-tag">
                            {tipologia}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            // Vista completa per regione
            <div className="regioni-complete">
              {comuniPerRegione.map(regione => (
                <div key={regione.regione} className="regione-section">
                  <h2 className="regione-title">
                    {regione.regione} 
                    <span className="comuni-count">({regione.numeroComuni} comuni)</span>
                  </h2>
                  
                  <div className="province-groups">
                    {Object.entries(
                      regione.comuni.reduce((acc, comune) => {
                        if (!acc[comune.provincia]) {
                          acc[comune.provincia] = [];
                        }
                        acc[comune.provincia].push(comune);
                        return acc;
                      }, {} as Record<string, ComuneInfo[]>)
                    ).map(([provincia, comuni]) => (
                      <div key={provincia} className="provincia-group">
                        <h3 className="provincia-title">
                          {provincia} ({comuni.length} comuni)
                        </h3>
                        <div className="comuni-list">
                          {comuni
                            .sort((a, b) => a.nome.localeCompare(b.nome))
                            .map(comune => (
                              <div key={comune.nome} className="comune-item">
                                <span className="comune-nome">{comune.nome}</span>
                                <span className="comune-cap">CAP: {comune.cap}</span>
                                <span className="comune-strutture">
                                  {comune.numeroStrutture} strutture
                                </span>
                              </div>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Comuni con più Strutture */}
        <div className="top-comuni">
          <h2>Top 10 Comuni con più Strutture Sanitarie</h2>
          <div className="top-list">
            {statistiche.comuniConPiuStrutture.map((comune, index) => (
              <div key={comune.nome} className="top-item">
                <span className="rank">#{index + 1}</span>
                <span className="nome">{comune.nome}</span>
                <span className="provincia">({comune.provincia})</span>
                <span className="strutture">{comune.numeroStrutture} strutture</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElencoComuni;

