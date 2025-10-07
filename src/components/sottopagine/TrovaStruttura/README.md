# 🏥 TrovaStruttura - Sistema di Ricerca Strutture Sanitarie

## 📋 Indice

- [Panoramica](#panoramica)
- [Architettura](#architettura)
- [Componenti](#componenti)
- [Hooks Personalizzati](#hooks-personalizzati)
- [Configurazione](#configurazione)
- [API Esterne](#api-esterne)
- [Flusso Dati](#flusso-dati)
- [Come Estendere](#come-estendere)
- [Troubleshooting](#troubleshooting)

---

## 📖 Panoramica

**TrovaStruttura** è un sistema completo per la ricerca e visualizzazione di strutture sanitarie (ospedali, farmacie, ASL, ambulatori, CUP) su tutto il territorio italiano. Combina dati aperti da **OpenStreetMap** con un database curato interno per offrire la massima copertura e affidabilità.

### Funzionalità Principali

- ✅ **Ricerca Multi-criterio**: CAP, tipologia, regione/provincia/città, nome
- ✅ **Mappa Interattiva**: Leaflet con marker personalizzati e animazioni
- ✅ **Due Sorgenti Dati**: OSM (dinamici) + Database Portale (verificati)
- ✅ **Filtri Cascading**: Selezione guidata località (Regione → Provincia → Città)
- ✅ **Ordinamento Flessibile**: Per nome, tipologia, località
- ✅ **Geolocalizzazione CAP**: Conversione CAP → coordinate via Nominatim API
- ✅ **Link Navigazione**: Google Maps e OpenStreetMap integrati

---

## 🏗️ Architettura

### Struttura Directory

```
TrovaStruttura/
├── components/           # Componenti UI React
│   ├── FilterPanel.tsx   # Pannello filtri ricerca
│   ├── MapView.tsx       # Mappa Leaflet interattiva
│   └── SearchResults.tsx # Lista risultati
│
├── hooks/                # Custom hooks per logica business
│   ├── useMapCenter.ts            # Gestione centro mappa
│   ├── useNominatimSearch.ts      # Geocoding CAP → coordinate
│   ├── useOverpassSearch.ts       # Ricerca POI OpenStreetMap
│   └── useTrovaStrutturaFilters.ts # Gestione filtri e state
│
├── config/               # File configurazione centralizzata
│   ├── apiConfig.ts      # API URLs, timeout, headers, validatori
│   ├── mapConfig.ts      # Leaflet config, icone, colori, bounds
│   └── overpassQueries.ts # Query Overpass QL, tag arrays
│
├── utils/                # Funzioni utility pure
│   ├── addressFormatter.ts # Formattazione indirizzi
│   └── regionMapper.ts     # Mappatura regioni → coordinate
│
└── types.ts              # TypeScript types e interfacce

TrovaStruttura.tsx        # Componente principale (orchestratore)
```

### Pattern Architetturale

```
┌─────────────────────────────────────────┐
│      TrovaStruttura.tsx (Parent)       │
│  • Orchestrator centrale                │
│  • Gestisce state globale               │
│  • Coordina componenti e hooks          │
└─────────────────────────────────────────┘
          ↓        ↓        ↓
    ┌─────────┬─────────┬─────────┐
    │         │         │         │
┌───▼───┐ ┌──▼──┐  ┌───▼────┐
│Filter │ │Map  │  │Results │
│Panel  │ │View │  │        │
└───────┘ └─────┘  └────────┘
    ↑         ↑         ↑
    └─────────┴─────────┘
         Custom Hooks
    ┌──────────────────────┐
    │ • useMapCenter       │
    │ • useNominatimSearch │
    │ • useOverpassSearch  │
    │ • useFilters         │
    └──────────────────────┘
```

---

## 🧩 Componenti

### FilterPanel.tsx

**Scopo**: Pannello filtri per ricerca strutture

**Props**:
- `cap`, `tipologia`, `regione`, `provincia`, `citta`, `nomeStruttura`: valori filtri
- `onCapChange`, `onTipologiaChange`, etc.: callback per aggiornamenti
- `provinceDisponibili`, `cittaDisponibili`: liste dinamiche per cascading
- `onReset`: callback reset tutti filtri

**Caratteristiche**:
- Validazione CAP (solo numeri, max 5 cifre)
- Filtri geografici cascading (cambio regione → reset provincia/città)
- Accessibilità: label associate, inputMode ottimizzato

**File**: [`components/FilterPanel.tsx`](./components/FilterPanel.tsx)

---

### MapView.tsx

**Scopo**: Mappa interattiva Leaflet con marker strutture

**Props**:
- `center`: centro mappa `[lat, lon]`
- `bbox`: bounding box per auto-fit `[south, north, west, east]`
- `selectedFeature`: struttura selezionata (per animazione flyTo)
- `onSelectFeature`: callback click marker
- `osmFeatures`: strutture OSM da mostrare
- `staticStructures`: strutture portale da mostrare

**Caratteristiche**:
- Marker personalizzati con 6 categorie colorate (🏥 💊 🩺 📋 🏢)
- Auto-centramento su bounds
- Animazione flyTo verso struttura selezionata (0.8s, zoom min 15)
- Popup con nome, indirizzo, link esterni
- Legenda categorie fissa

**Componenti Helper Interni**:
- `MapBoundsUpdater`: adatta viewport per mostrare tutti marker
- `MapFlyToFeature`: anima volo verso struttura selezionata

**File**: [`components/MapView.tsx`](./components/MapView.tsx)

---

### SearchResults.tsx

**Scopo**: Lista risultati ricerca con ordinamento

**Props**:
- `osmFeatures`: risultati OpenStreetMap
- `overpassStatus`: stato caricamento (`idle` | `loading` | `error`)
- `selectedFeature`: struttura OSM selezionata
- `onSelectFeature`: callback selezione
- `staticStructures`: strutture database portale
- `ordinamento`: campo ordinamento corrente
- `onOrdinamentoChange`: callback cambio ordinamento

**Caratteristiche**:
- Due liste separate: OSM (dinamici) vs Portale (verificati)
- Ordinamento: nome, tipologia, città, provincia, regione
- Stati: loading, error, vuoto, risultati
- Click struttura → mappa vola lì
- Link Google Maps per navigazione

**File**: [`components/SearchResults.tsx`](./components/SearchResults.tsx)

---

## 🪝 Hooks Personalizzati

### useMapCenter

**Scopo**: Gestisce centro mappa in base a filtri geografici

**Input**: `{ regione, provincia, citta }`

**Output**: `{ center, bbox, resetCenter }`

**Logica**:
- Se città/provincia selezionata → cerca coordinate via `regionMapper`
- Genera bounding box con offset ±0.01° (~1km)
- Altrimenti → default Roma `[41.9028, 12.4964]`

**File**: [`hooks/useMapCenter.ts`](./hooks/useMapCenter.ts)

---

### useNominatimSearch

**Scopo**: Converte CAP in coordinate geografiche

**Input**: `{ cap, hasLocalFilters }`

**Output**: `{ center, bbox, status, error, reset }`

**API**: Nominatim (OpenStreetMap geocoding)

**Logica**:
- Debounce 450ms per evitare troppe richieste
- Ricerca solo se CAP >= 5 cifre e nessun filtro locale attivo
- Abort controller per cancellare fetch pendenti
- Ritorna bounding box per auto-fit mappa

**File**: [`hooks/useNominatimSearch.ts`](./hooks/useNominatimSearch.ts)

---

### useOverpassSearch

**Scopo**: Ricerca strutture sanitarie su OpenStreetMap

**Input**: `{ bbox, describeAmenity }`

**Output**: `{ features, status, error, selectedFeature, selectFeature, reset }`

**API**: Overpass API (query OpenStreetMap)

**Logica**:
- Ricerca solo se presente bounding box valido
- Query categorie: amenity (hospital, pharmacy, ...), healthcare, office
- Timeout 25s, max 120 risultati
- Auto-selezione prima feature trovata
- Mappatura tag OSM → categoria italiana

**File**: [`hooks/useOverpassSearch.ts`](./hooks/useOverpassSearch.ts)

---

### useTrovaStrutturaFilters

**Scopo**: Gestisce state filtri e filtraggio strutture

**Input**: nessuno

**Output**: oggetto con state filtri, liste filtrate, handlers

**Logica**:
- State per 6 filtri: CAP, tipologia, regione, provincia, città, nome
- Calcolo dinamico province/città disponibili (cascading)
- Filtraggio strutture portale in memoria
- Ordinamento risultati (nome, tipologia, località)
- Reset filtri con singola funzione

**File**: [`hooks/useTrovaStrutturaFilters.ts`](./hooks/useTrovaStrutturaFilters.ts)

---

## ⚙️ Configurazione

Tutti i valori hardcoded sono centralizzati in file config dedicati:

### apiConfig.ts

**Contenuto**:
- `NOMINATIM_CONFIG`: URL, timeout, debounce, headers, formato
- `OVERPASS_CONFIG`: URL, fallback, timeout, retry, max results
- `API_CONFIG`: cache, logging, error toasts
- `ERROR_MESSAGES`: messaggi localizzati per errori
- Helper: `buildNominatimUrl()`, `validateCap()`, `sanitizeCap()`

**File**: [`config/apiConfig.ts`](./config/apiConfig.ts)

---

### mapConfig.ts

**Contenuto**:
- Coordinate default: `DEFAULT_CENTER`, `DEFAULT_ZOOM`, `MIN_FOCUS_ZOOM`
- Bounds: `BBOX_OFFSET`, `BOUNDS_PADDING`, `ITALY_BOUNDS`
- TileLayer: URL OpenStreetMap, attribution, zoom limits
- Marker: dimensioni, anchor, styling (border, shadow)
- Categorie: `CATEGORY_COLORS`, `CATEGORY_ICONS`, `CATEGORY_LABELS`
- Helper: `getCategoryIcon()`, `getTypeIcon()`

**File**: [`config/mapConfig.ts`](./config/mapConfig.ts)

---

### overpassQueries.ts

**Contenuto**:
- Tag arrays: `AMENITY_TAGS`, `HEALTHCARE_TAGS`, `OFFICE_TAGS`
- Query builder: `buildOverpassQuery()`, `buildOverpassUrl()`
- Descrizioni: mappatura tag OSM → italiano
- Costanti: `OVERPASS_TIMEOUT`, `OVERPASS_MAX_RESULTS`

**File**: [`config/overpassQueries.ts`](./config/overpassQueries.ts)

---

## 🌐 API Esterne

### Nominatim API (Geocoding)

**Provider**: OpenStreetMap  
**Endpoint**: `https://nominatim.openstreetmap.org/search`

**Utilizzo**: Converte CAP → coordinate geografiche

**Rate Limit**: 1 richiesta/secondo (rispettato con debounce 450ms)

**Esempio Request**:
```
GET https://nominatim.openstreetmap.org/search?postalcode=70100&country=Italy&format=json&countrycodes=it
```

**Esempio Response**:
```json
[{
  "lat": "41.1171",
  "lon": "16.8719",
  "boundingbox": ["41.0971", "41.1371", "16.8519", "16.8919"],
  "display_name": "Bari, Puglia, Italia"
}]
```

**Documentazione**: https://nominatim.org/release-docs/latest/api/Search/

---

### Overpass API (POI Search)

**Provider**: OpenStreetMap  
**Endpoint**: `https://overpass-api.de/api/interpreter`

**Utilizzo**: Cerca strutture sanitarie in un'area geografica

**Rate Limit**: Nessuno esplicito, timeout query 25s

**Esempio Query**:
```overpass
[out:json][timeout:25];
(
  node["amenity"~"hospital|clinic|pharmacy"](41.0,16.8,41.2,17.0);
  way["amenity"~"hospital|clinic|pharmacy"](41.0,16.8,41.2,17.0);
);
out center 120;
```

**Esempio Response**:
```json
{
  "elements": [{
    "type": "node",
    "id": 123456,
    "lat": 41.1171,
    "lon": 16.8719,
    "tags": {
      "name": "Ospedale Di Venere",
      "amenity": "hospital",
      "addr:street": "Via Ospedale Di Venere"
    }
  }]
}
```

**Documentazione**: https://wiki.openstreetmap.org/wiki/Overpass_API

---

## 🔄 Flusso Dati

### Scenario 1: Ricerca per CAP

```
1. Utente digita CAP "70100"
   ↓
2. useNominatimSearch: debounce 450ms → fetch Nominatim API
   ↓
3. Risposta: { lat: 41.1171, lon: 16.8719, bbox: [...] }
   ↓
4. useMapCenter: aggiorna center con coordinate ricevute
   ↓
5. MapView: mappa si adatta a bbox (fitBounds)
   ↓
6. useOverpassSearch: attivato con nuovo bbox → fetch Overpass API
   ↓
7. Risposta: [{ id: 1, name: "Ospedale...", ... }, ...]
   ↓
8. MapView: renderizza marker per ogni feature
   ↓
9. SearchResults: mostra lista risultati OSM
```

---

### Scenario 2: Filtro Regione/Provincia/Città

```
1. Utente seleziona Regione "Puglia"
   ↓
2. useTrovaStrutturaFilters: calcola province disponibili
   ↓
3. FilterPanel: popola select Province con ["Bari", "Lecce", ...]
   ↓
4. Utente seleziona Provincia "Bari"
   ↓
5. useTrovaStrutturaFilters: calcola città disponibili
   ↓
6. FilterPanel: popola select Città con ["Bari", "Modugno", ...]
   ↓
7. Utente seleziona Città "Bari"
   ↓
8. useMapCenter: cerca coordinate Bari via regionMapper
   ↓
9. MapView: mappa centra su Bari [41.1171, 16.8719]
   ↓
10. useTrovaStrutturaFilters: filtra strutture portale per località
    ↓
11. SearchResults: mostra strutture filtrate
```

---

### Scenario 3: Selezione Struttura da Lista

```
1. Utente clicca su risultato OSM "Farmacia Centrale"
   ↓
2. SearchResults: invoca onSelectFeature(feature)
   ↓
3. useOverpassSearch: aggiorna selectedFeature
   ↓
4. MapView: riceve nuovo selectedFeature via props
   ↓
5. MapFlyToFeature: attiva animazione flyTo
   ↓
6. Mappa: vola animata (0.8s) verso coordinate struttura
   ↓
7. Zoom minimo: 15 (dettaglio quartiere)
   ↓
8. SearchResults: evidenzia risultato selezionato (bg blu)
```

---

## 🛠️ Come Estendere

### Aggiungere una Nuova Tipologia

1. **Aggiorna costanti**:

```typescript
// FilterPanel.tsx
const TIPOLOGIE = [
  "Ospedale",
  "ASL",
  "Farmacia",
  "Ambulatorio",
  "CUP",
  "Laboratorio Analisi" // ← NUOVO
];
```

2. **Aggiungi configurazione icona**:

```typescript
// config/mapConfig.ts
export const CATEGORY_COLORS = {
  // ...esistenti...
  laboratorio: "linear-gradient(135deg, #f59e0b, #d97706)" // ← NUOVO
};

export const CATEGORY_ICONS = {
  // ...esistenti...
  laboratorio: "🔬" // ← NUOVO
};

export const CATEGORY_LABELS = {
  // ...esistenti...
  laboratorio: "LAB" // ← NUOVO
};
```

3. **Aggiorna mapping categoria**:

```typescript
// config/mapConfig.ts
export const getCategoryIcon = (category: string): IconData => {
  const lower = category.toLowerCase();
  
  if (lower.includes("laboratorio") || lower.includes("analisi")) {
    return {
      color: CATEGORY_COLORS.laboratorio,
      icon: CATEGORY_ICONS.laboratorio,
      text: CATEGORY_LABELS.laboratorio
    };
  }
  
  // ...resto logica...
};
```

4. **Aggiungi tag Overpass** (se applicabile):

```typescript
// config/overpassQueries.ts
export const HEALTHCARE_TAGS = [
  "hospital",
  "clinic",
  // ...esistenti...
  "laboratory" // ← NUOVO
];

export const HEALTHCARE_DESCRIPTIONS = {
  // ...esistenti...
  laboratory: "Laboratorio Analisi" // ← NUOVO
};
```

---

### Aggiungere un Nuovo Filtro

1. **Aggiungi state hook**:

```typescript
// hooks/useTrovaStrutturaFilters.ts
const [nuovoFiltro, setNuovoFiltro] = useState("");
```

2. **Aggiungi logica filtraggio**:

```typescript
// hooks/useTrovaStrutturaFilters.ts
const filtered = useMemo(() => {
  return allStructures.filter(s => {
    if (nuovoFiltro && !s.campoNuovo.includes(nuovoFiltro)) return false;
    // ...resto filtri...
    return true;
  });
}, [nuovoFiltro, /* altri deps */]);
```

3. **Aggiungi campo UI**:

```tsx
// components/FilterPanel.tsx
<div className="trova-field">
  <label htmlFor="nuovo-filtro">Nuovo Filtro</label>
  <input
    id="nuovo-filtro"
    value={nuovoFiltro}
    onChange={(e) => onNuovoFiltroChange(e.target.value)}
  />
</div>
```

4. **Passa props**:

```tsx
// TrovaStruttura.tsx
<FilterPanel
  // ...esistenti...
  nuovoFiltro={nuovoFiltro}
  onNuovoFiltroChange={setNuovoFiltro}
/>
```

---

### Modificare Stile Marker

Tutti gli stili marker sono centralizzati in `config/mapConfig.ts`:

```typescript
// config/mapConfig.ts
export const MARKER_CONFIG = {
  iconSize: [50, 50],      // Aumenta dimensioni
  iconAnchor: [25, 25],    // Aggiorna anchor
  popupAnchor: [0, -25],   // Aggiorna popup
  borderRadius: "12px",    // Angoli più arrotondati
  borderWidth: "4px",      // Bordo più spesso
  borderColor: "#ffffff",
  boxShadow: "0 6px 16px rgba(0,0,0,0.5)" // Shadow più marcata
};
```

Nessuna modifica ai componenti richiesta!

---

### Aggiungere Nuova API Fallback

```typescript
// config/overpassQueries.ts
export const OVERPASS_API_FALLBACK_URLS = [
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.openstreetmap.org.ru/api/interpreter",
  "https://overpass.nchc.org.tw/api/interpreter" // ← NUOVO
];
```

Poi aggiorna logica retry in `useOverpassSearch.ts` per provare URL successivi.

---

## 🐛 Troubleshooting

### Problema: Mappa non si carica

**Causa**: TileLayer URL non raggiungibile

**Soluzione**:
1. Verifica `config/mapConfig.ts` → `TILE_LAYER.url`
2. Controlla console browser per errori CORS
3. Prova URL alternativi:
   - `https://{s}.tile.openstreetmap.de/{z}/{x}/{y}.png`
   - `https://tile.openstreetmap.bzh/br/{z}/{x}/{y}.png`

---

### Problema: Ricerca CAP non funziona

**Causa 1**: Rate limit Nominatim superato

**Soluzione**: Aumenta debounce in `config/apiConfig.ts`:
```typescript
debounceDelay: 1000 // Da 450 → 1000ms
```

**Causa 2**: CAP non valido

**Soluzione**: Verifica funzione `validateCap()` in `apiConfig.ts`

---

### Problema: Nessun risultato OSM

**Causa**: Bounding box troppo piccolo o area senza dati

**Soluzione**:
1. Aumenta `BBOX_OFFSET` in `mapConfig.ts`:
   ```typescript
   export const BBOX_OFFSET = 0.05; // Da 0.01 → 0.05 (circa 5km)
   ```
2. Verifica query Overpass in `overpassQueries.ts`
3. Testa query su https://overpass-turbo.eu/

---

### Problema: Performance lente con molti marker

**Soluzione 1**: Limita risultati
```typescript
// config/overpassQueries.ts
export const OVERPASS_MAX_RESULTS = 50; // Da 120 → 50
```

**Soluzione 2**: Implementa clustering marker
- Usa libreria `react-leaflet-cluster`
- Raggruppa marker vicini sotto certo zoom

**Soluzione 3**: Virtualizza liste risultati
- Usa `react-window` in `SearchResults.tsx`
- Renderizza solo risultati visibili

---

### Problema: Marker selezionato non si anima

**Causa**: `selectedFeature` non cambia correttamente

**Soluzione**:
1. Verifica che `onSelectFeature` aggiorni state
2. Controlla che `selectedFeature.id` sia univoco
3. Aggiungi log in `MapFlyToFeature`:
   ```typescript
   useEffect(() => {
     console.log("Flying to:", feature);
     // ...
   }, [feature, map]);
   ```

---

## 📚 Risorse Utili

- [Leaflet Docs](https://leafletjs.com/reference.html)
- [React Leaflet](https://react-leaflet.js.org/)
- [Nominatim API](https://nominatim.org/release-docs/latest/api/Overview/)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OpenStreetMap Tagging](https://wiki.openstreetmap.org/wiki/Map_features)

---

## 📝 Note Finali

Questo sistema è modulare e manutenibile grazie a:
- ✅ Separazione concerns (components / hooks / config / utils)
- ✅ Configurazione centralizzata (facile modificare API, stili, limiti)
- ✅ TypeScript per type safety
- ✅ Documentazione JSDoc completa
- ✅ Pattern custom hooks riutilizzabili

Per domande o contributi, consulta la documentazione inline nei file sorgente.

---

**Ultimo aggiornamento**: 5 Ottobre 2025  
**Versione**: 2.0 (modularizzazione completa)
