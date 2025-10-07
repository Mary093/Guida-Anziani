# 🎨 Styles - Moduli CSS TrovaStruttura

Questa cartella contiene tutti i moduli CSS tematici per il componente TrovaStruttura.
L'organizzazione modulare facilita la manutenzione e la comprensione degli stili.

## 📁 Struttura Moduli

```
styles/
├── variables.css       (77 righe)  - Variabili CSS e colori
├── layout.css          (69 righe)  - Layout generale e grid
├── filters.css         (80 righe)  - Pannello filtri e form
├── results.css         (117 righe) - Lista risultati e cards
├── map.css             (175 righe) - Mappa Leaflet, markers, popup
├── osm.css             (152 righe) - Lista OpenStreetMap
├── easter-egg.css      (118 righe) - Modal Easter Egg
└── responsive.css      (45 righe)  - Media queries
```

**Totale**: ~941 righe CSS organizzate in 8 moduli tematici

---

## 🎯 Convenzioni

### **Naming Classes**
- Tutte le classi iniziano con prefisso `.trova-*`
- Nome descrittivo BEM-style (Block Element Modifier)
- Esempi: `.trova-container`, `.trova-osm-item`, `.trova-card-actions`

### **CSS Variables**
- Definite in `_variables.css`
- Prefisso `--trova-*` per variabili locali
- Usa variabili globali `--surface`, `--border`, `--primary` dal tema app

### **Commenti**
```css
/* ============================================
   NOME SEZIONE
   ============================================ */
```

---

## 📘 Guida Moduli

### **variables.css**
Variabili CSS custom properties per:
- Colori (testo, link, stati, categorie)
- Gradienti per markers
- Spacing (xs, sm, md, lg, xl)
- Border radius (sm, md, lg, full)
- Shadows (sm, md, lg)
- Transitions (fast, normal, slow)
- Z-index layers

**Uso**:
```css
.mio-elemento {
  color: var(--trova-text-primary);
  margin: var(--spacing-md);
  border-radius: var(--radius-lg);
}
```

---

### **layout.css**
Layout generale e struttura container:
- `.trova-container` - Container principale (max 1400px)
- `.trova-main-layout` - Grid 2 colonne
- `.trova-map-section` - Sezione mappa
- `.trova-results-section` - Sezione risultati
- `.trova-title`, `.trova-subtitle` - Tipografia

**Responsabile**:
- Struttura pagina
- Grid layout
- Spacing generale

---

### **filters.css**
Pannello filtri di ricerca:
- `.trova-filters` - Container filtri
- `.trova-field` - Campo form singolo
- `.trova-actions` - Bottoni azione
- `.trova-sort-field` - Select ordinamento

**Responsabile**:
- Form inputs/selects
- Labels e validazione
- Azioni filtri

---

### **results.css**
Lista risultati e cards strutture:
- `.trova-results` - Lista risultati
- `.trova-card` - Card struttura singola
- `.trova-tag`, `.trova-chip` - Tags e badges
- `.trova-servizi` - Lista servizi

**Responsabile**:
- Cards strutture database
- Tags e badges
- Stati messaggi (success, error)

---

### **map.css**
Mappa Leaflet, markers, popup:
- `.trova-map` - Container mappa
- `.marker-*` - Markers personalizzati (ospedale, farmacia, etc.)
- `.trova-popup` - Popup info struttura
- `.trova-legend` - Legenda categorie

**Responsabile**:
- Stili mappa Leaflet
- Markers colorati
- Popup info
- Legenda icone

---

### **osm.css**
Lista risultati OpenStreetMap:
- `.trova-osm` - Sezione OSM
- `.trova-osm-list` - Lista risultati OSM
- `.trova-osm-item` - Singolo risultato
- `.trova-osm-badge` - Badge "Ricerca dinamica"

**Responsabile**:
- Lista OpenStreetMap
- Stati (loading, error, idle)
- Interazioni (hover, active, focus)

---

### **easter-egg.css**
Modal Easter Egg "Elenco Comuni":
- `.easter-egg-button` - Button nascosto
- `.easter-egg-modal-overlay` - Overlay modal
- `.easter-egg-modal-content` - Contenuto modal
- `.easter-egg-close-button` - Pulsante chiudi

**Responsabile**:
- Modal Easter Egg
- Animations (fadeIn, slideUp)
- Button nascosto

---

### **responsive.css**
Media queries per responsive design:
- `@media (min-width: 640px)` - Tablet portrait
- `@media (min-width: 840px)` - Tablet landscape
- `@media (max-width: 1024px)` - Mobile & tablet

**Responsabile**:
- Layout responsive
- Grid breakpoints
- Altezza mappa mobile

---

## 🛠️ Manutenzione

### **Aggiungere Nuovi Stili**

1. **Identifica il modulo appropriato**
   ```
   Filtro? → filters.css
   Mappa? → map.css
   Layout? → layout.css
   ```

2. **Aggiungi stili nel file corrispondente**
   ```css
   /* In filters.css */
   .trova-nuovo-filtro {
     /* ... */
   }
   ```

3. **Usa variabili CSS esistenti**
   ```css
   .mio-elemento {
     color: var(--trova-text-primary);  /* ✅ */
     color: #000000;                     /* ❌ Evita hardcoded */
   }
   ```

### **Creare Nuovo Modulo**

1. Crea file `nome-modulo.css` in `styles/`
2. Aggiungi header documentazione
3. Importa in `TrovaStruttura.css`:
   ```css
   @import './styles/nome-modulo.css';
   ```

---

## 📊 Statistiche

| Metrica | Valore |
|---------|--------|
| **Moduli CSS** | 8 |
| **Righe totali** | ~941 |
| **Variabili CSS** | 35+ |
| **Classi** | 100+ |
| **Media queries** | 3 |
| **Animations** | 2 (fadeIn, slideUp) |

---

## ✅ Best Practices

✅ **DO:**
- Usa variabili CSS da `variables.css`
- Prefissa tutte le classi con `.trova-*`
- Aggiungi commenti per sezioni complesse
- Testa responsive su tutti i breakpoint
- Usa transitions per animazioni fluide

❌ **DON'T:**
- Non hardcodare colori (usa variabili)
- Non aggiungere stili inline (usa CSS)
- Non creare classi generiche senza prefisso
- Non duplicare stili tra moduli
- Non usare `!important` (eccetto override globali)

---

## 🎨 Palette Colori

```css
/* Categorie Strutture */
Ospedale:    #dc2626 (rosso)
Farmacia:    #059669 (verde)
ASL:         #2563eb (blu)
Ambulatorio: #7c3aed (viola)
CUP:         #ea580c (arancione)
OSM:         #6b7280 (grigio)

/* Stati */
Success: #28a745 (verde)
Error:   #b91c1c (rosso)
Warning: #fbbf24 (giallo)
```

---

## 📚 Riferimenti

- [CSS Variables MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [BEM Naming](https://getbem.com/naming/)
- [Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)

---

**Versione**: 2.0.0 (Modularizzato)  
**Ultima modifica**: 5 ottobre 2025  
**Autore**: Senior Support Team
