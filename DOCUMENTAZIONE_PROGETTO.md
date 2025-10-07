# Senior Support - Documentazione Progetto

## 📋 Panoramica

**Senior Support** è un'applicazione web React pensata per assistere gli utenti anziani nella navigazione dei servizi sanitari e amministrativi italiani. L'interfaccia è progettata con particolare attenzione all'accessibilità e alla semplicità d'uso.

## 🏗️ Architettura del Progetto

### Tecnologie Utilizzate

- **React 19.1.1** - Framework UI principale
- **TypeScript** - Type safety e migliore developer experience
- **React Router 7.9.3** - Gestione routing e navigazione
- **Vite 7.1.7** - Build tool e dev server
- **Bulma 1.0.4** - Framework CSS per layout responsive
- **Leaflet** - Libreria per mappe interattive OpenStreetMap
- **localStorage API** - Persistenza dati lato client

### Struttura delle Cartelle

```
src/
├── components/           # Componenti React
│   ├── layout/          # Layout globali (Navbar, Footer, Layout)
│   ├── login/           # Form di login/registrazione
│   ├── pagine/          # Pagine principali
│   └── sottopagine/     # Sottopagine e funzionalità specifiche
│       ├── guide/       # Guide interattive passo-passo
│       └── CSS/         # Stili specifici per sottopagine
├── data/                # Dati statici e configurazioni
│   ├── regioni/         # Dati geografici per ogni regione italiana
│   └── strutture.ts     # Database strutture sanitarie
├── hooks/               # Custom React hooks
└── assets/              # Risorse statiche (immagini)
```

## 🔑 Componenti Principali

### 1. Sistema di Autenticazione (AuthContext.tsx)

**Scopo**: Gestione centralizzata dello stato di autenticazione dell'utente.

**Funzionalità**:
- Login/Logout utente
- Persistenza sessione tramite localStorage
- Context API per accesso globale allo stato auth
- Hook `useAuth()` per utilizzo nei componenti

**Flusso**:
```typescript
AuthProvider (root)
  ↓
useAuth() hook nei componenti figli
  ↓
{isAuthenticated, user, login, logout, getUserProfile}
```

### 2. ViewModel Pattern (LoginViewModel.ts, NavbarViewModel.ts)

**Scopo**: Separazione logica di business dalla UI, seguendo pattern MVVM.

**LoginViewModel** gestisce:
- Validazione form (email, password, conferma password)
- Chiamate simulate al backend (login/register)
- Gestione errori specifici per campo
- Cambio modalità login ↔ registrazione

**NavbarViewModel** gestisce:
- Toggle dimensione font (accessibilità)
- Apertura/chiusura modale Aiutami
- Apertura/chiusura modale Login
- Persistenza preferenze font in localStorage

### 3. Sistema di Notifiche (useNotification.ts)

**Scopo**: Toast notifications per feedback utente.

**API**:
```typescript
const { success, error, warning, info, notifications, removeNotification } = useNotification();

success("Operazione completata!");
error("Si è verificato un errore");
warning("Attenzione!");
info("Informazione utile");
```

**Caratteristiche**:
- 4 tipi di notifica con colori diversi
- Auto-dismiss dopo timeout
- ID univoco per ogni notifica
- Rimozione manuale tramite removeNotification()

### 4. Guide Interattive (guide/*.tsx)

**Scopo**: Guide passo-passo per procedure burocratiche/sanitarie.

**6 Guide disponibili**:
1. GuidaPrenotazioni - Prenotare visite ed esami
2. GuidaSpid - Ottenere SPID
3. GuidaDispositivi - Richiedere dispositivi medici
4. GuidaTesseraSanitaria - Rinnovare tessera sanitaria
5. GuidaRinnovoPatente - Rinnovare patente
6. GuidaCartaIdentita - Rinnovare carta d'identità

**Funzionalità comuni**:
- **Progress tracking**: Ogni fase può essere segnata come completata
- **Persistenza**: Progresso salvato in localStorage (chiave specifica per guida)
- **Expand/collapse**: Click su titolo per espandere/comprimere contenuto
- **Progress bar fissa**: Rimane visibile durante scroll (JavaScript scroll listener)
- **Navigazione TrovaStruttura**: Link rapidi a strutture rilevanti (CUP, Farmacie, ASL, ecc.)

**Logica Progress Tracking**:
```typescript
// Stati
const [completedPhases, setCompletedPhases] = useState<string[]>([]);
const [expandedPhases, setExpandedPhases] = useState<string[]>([]);
const [isProgressFixed, setIsProgressFixed] = useState(false);

// Calcolo percentuale
const progress = (completedPhases.length / phases.length) * 100;

// Persistenza
useEffect(() => {
  localStorage.setItem('guida-xxx-progress', JSON.stringify(completedPhases));
}, [completedPhases]);

// Scroll listener per progress bar fissa
useEffect(() => {
  const handleScroll = () => {
    setIsProgressFixed(window.scrollY > 150);
  };
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 5. TrovaStruttura (TrovaStruttura.tsx)

**Scopo**: Ricerca e visualizzazione strutture sanitarie su mappa interattiva.

**Funzionalità**:
- Ricerca per: CAP, regione, provincia, città, tipologia, nome
- Mappa interattiva Leaflet con marker cliccabili
- Integrazione API Nominatim (geocoding)
- Integrazione API Overpass (POI da OpenStreetMap)
- Filtri multipli combinabili
- Ordinamento per nome o distanza
- Dettagli struttura: nome, indirizzo, telefono, sito web
- Dashboard statistiche regionali

**Flusso di ricerca**:
1. Utente imposta filtri → Click "Cerca"
2. Chiamata Nominatim per coordinate zona
3. Con bbox ottenuto → Chiamata Overpass per POI nell'area
4. Risultati mostrati in lista + marker su mappa
5. Click su marker/lista → flyTo + popup dettagli

**API utilizzate**:
```typescript
// Nominatim - Geocoding
const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;

// Overpass - POI Query
const overpassQuery = `
  [out:json][timeout:25];
  (
    node["amenity"="hospital"](${bbox});
    node["amenity"="pharmacy"](${bbox});
    node["amenity"="doctors"](${bbox});
  );
  out body;
`;
```

## 📊 Gestione Dati

### Dati Locali (data/)

**strutture.ts**: Database locale strutture sanitarie
```typescript
export const struttureSanitarie: StrutturaSanitaria[] = [
  {
    id: 1,
    nome: "Ospedale San Giovanni",
    indirizzo: "Via Roma 123, Bari",
    tipologia: "Ospedale",
    regione: "Puglia",
    provincia: "Bari",
    telefono: "080 1234567",
    sito: "https://example.com"
  }
];

export const REGIONI = ["Puglia", "Lazio", "Lombardia", ...];
export const TIPOLOGIE = ["Ospedale", "Farmacia", "ASL", ...];
```

**regioni/**: Dati geografici per ogni regione
- Province disponibili
- Città per provincia
- Coordinate città (lat/lon)

### Persistenza localStorage

**Chiavi utilizzate**:
- `auth_user` - Dati utente autenticato
- `fontLarge` - Preferenza dimensione font
- `guida-prenotazioni-progress` - Progresso guida prenotazioni
- `guida-spid-progress` - Progresso guida SPID
- `guida-dispositivi-progress` - Progresso guida dispositivi
- `guida-tessera-sanitaria-progress` - Progresso tessera sanitaria
- `guida-patente-progress` - Progresso rinnovo patente
- `guida-carta-identita-progress` - Progresso carta identità

## 🎨 Styling e Accessibilità

### CSS Architecture

**Framework**: Bulma CSS per layout base + custom CSS per componenti specifici

**Variabili CSS**:
```css
:root {
  --primary: #408de5;
  --text-color: #2c3e50;
  --surface: #f8fafc;
  --border: #e2e8f0;
  --base-font-size: 16px;
}

/* Accessibilità: font grande */
.font-large {
  --base-font-size: 20px;
}
```

### Animazioni CSS

**Keyframes utilizzate**:
- `scaleFadeIn` - Fade in con scala (guide sections)
- `gentleBounce` - Bounce morbido (card entry)
- `numberGlow` - Pulse glow effect (numeri fasi)
- `slideReveal` - Slide da sinistra (progress bar)
- `shimmer` - Effetto luccichio (progress bar fill)
- `progressFill` - Animazione riempimento barra

### Accessibilità

**Funzionalità implementate**:
- Toggle dimensione font (A+/A- in navbar)
- Colori alto contrasto
- Focus states visibili
- Hover effects informativi
- Testi chiari e leggibili
- Layout responsive per mobile/tablet/desktop

## 🔄 Routing

**AppRouter.tsx** - Configurazione route con React Router:

```typescript
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="servizi-sanitari" element={<ServiziSanitari />} />
    <Route path="servizi-amministrativi" element={<ServiziAmministrativi />} />
    <Route path="documenti-personali" element={<DocumentiPersonali />} />
    <Route path="dizionari" element={<Dizionari />} />
    <Route path="il-mio-spazio" element={<IlMioSpazio />} />
    
    {/* Sottopagine */}
    <Route path="trova-struttura" element={<TrovaStruttura />} />
    <Route path="guida-prenotazioni" element={<GuidaPrenotazioni />} />
    <Route path="guida-spid" element={<GuidaSpid />} />
    {/* ... altre guide ... */}
    
    <Route path="*" element={<PageNotFound />} />
  </Route>
</Routes>
```

## 🚀 Deployment e Build

### Scripts disponibili

```json
{
  "dev": "vite",              // Dev server con HMR
  "build": "tsc && vite build", // Build production
  "preview": "vite preview",   // Preview build locale
  "lint": "eslint"            // Linting codice
}
```

### Build Output

```bash
npm run build
# Output in: dist/
# - index.html
# - assets/
#   - [hash].js  (bundle JavaScript)
#   - [hash].css (stili compilati)
```

## 📝 Best Practices Implementate

### 1. Component Design
- **Single Responsibility**: Ogni componente ha un compito specifico
- **Composition over Inheritance**: Riuso tramite composizione
- **Props drilling evitato**: Context API per stato globale

### 2. State Management
- **useState**: Per stato locale UI
- **useEffect**: Per side effects e lifecycle
- **useCallback**: Per memoizzare funzioni callback
- **useMemo**: Per calcoli pesanti (filtri, sorting)
- **Context**: Per stato globale (auth)

### 3. Performance
- Lazy loading componenti pesanti
- Memoizzazione con useMemo/useCallback
- Debounce per input search
- Virtual scrolling per liste lunghe (TODO)

### 4. Type Safety
- TypeScript strict mode
- Interfacce per props componenti
- Type guards per runtime checks
- Generics per riutilizzabilità

### 5. Error Handling
- Try-catch per chiamate async
- Error boundaries React (TODO)
- Feedback utente chiaro tramite toast
- Fallback UI per errori

## 🔮 Possibili Miglioramenti Futuri

### Funzionalità
- [ ] Autenticazione reale con backend
- [ ] Integrazione calendario sistema (Google Calendar, Outlook)
- [ ] Notifiche push per promemoria
- [ ] Modalità offline (PWA)
- [ ] Multilingua (i18n)
- [ ] Accessibilità screen reader migliorata
- [ ] Dark mode

### Performance
- [ ] Code splitting per route
- [ ] Image lazy loading
- [ ] Service Worker per caching
- [ ] Virtual scrolling liste
- [ ] Debounce/throttle su ricerche

### UX
- [ ] Tutorial interattivo first-time users
- [ ] Chatbot assistenza IA
- [ ] Feedback vocale (text-to-speech)
- [ ] Input vocale (speech-to-text)
- [ ] Modalità semplificata ultra-large

### Backend Integration
- [ ] API REST per CRUD strutture
- [ ] Database per persistenza cloud
- [ ] Autenticazione JWT
- [ ] Rate limiting API calls
- [ ] Analytics e tracking utilizzo

## 👥 Contribuire

### Setup Sviluppo

```bash
# Clone repository
git clone https://github.com/Mary093/progetto-react-anziani.git

# Installa dipendenze
npm install

# Avvia dev server
npm run dev

# Build production
npm run build
```

### Convenzioni Codice

- **Naming**: camelCase per variabili/funzioni, PascalCase per componenti
- **File**: PascalCase per componenti React (.tsx), camelCase per utils (.ts)
- **Commit**: Conventional Commits (feat:, fix:, docs:, style:, refactor:)

## 📄 Licenza

Questo progetto è sviluppato per scopi educativi e di assistenza sociale.

---

**Autore**: Mary093  
**Data**: 5 ottobre 2025  
**Versione**: 1.0.0
