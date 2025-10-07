import "./Pages.css";
import Card from "../Card";
import sistemaSanitario from "../../assets/immagini/sistema_sanitario.jpg";
import sistemaAmministrtivo from "../../assets/immagini/sistema_amministrativo.jpg";
import documentiPersonali from "../../assets/immagini/documenti_personali.jpg";
import dizionari from "../../assets/immagini/dizionari.jpg";
import utente from "../../assets/immagini/utente.jpg";
import { useAuth } from "../../AuthContext";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

interface RouteItem {
  title: string;
  route: string;
  image?: string;
}

const baseCardsData: RouteItem[] = [
  {
    title: "Servizi Sanitari",
    image: sistemaSanitario,
    route: "/ServiziSanitari",
  },
  {
    title: "Servizi Amministrativi",
    image: sistemaAmministrtivo,
    route: "/ServiziAmministrativi",
  },
  {
    title: "Documenti Personali",
    image: documentiPersonali,
    route: "/DocumentiPersonali",
  },
  { title: "Dizionari", image: dizionari, route: "/Dizionari" },
];

const subpageRoutes = [
  { title: "Profilo Utente", route: "/Profilo" },
  { title: "Moduli e Richieste", route: "/Moduli" },
  { title: "Dizionario Anti-Truffa", route: "/DizionarioAntitruffa" },
  { title: "Spiega Parola", route: "/SpiegaParola" },
  { title: "Bozze Documenti", route: "/Bozze" },
  { title: "Promemoria e Scadenze", route: "/Promemoria" },
];

function Home() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Debug: log dello stato di autenticazione nella Home
  console.log("🔍 DEBUG Home - isAuthenticated:", isAuthenticated);

  // Stati ricerca: termine inserito + suggerimenti filtrati
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<typeof baseCardsData | []>([]);

  // Array completo delle card per il rendering
  const cardsData = isAuthenticated
    ? [
        ...baseCardsData,
        { title: "Il mio spazio", image: utente, route: "/IlMioSpazio" },
      ]
    : baseCardsData;

    // Array di TUTTE le rotte ricercabili (principali + sottopagine)
  const allSearchRoutes = isAuthenticated
  ? [...cardsData, ...subpageRoutes]
  : [...baseCardsData, ...subpageRoutes];

 // FUNZIONE CHE GESTISCE LA DIGITAZIONE E L'AUTOCOMPLETAMENTO
 const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const value = event.target.value;
  setSearchTerm(value);
  
  if (value.length > 1) {
      const normalizedValue = value.toLowerCase();
      
      // Filtra le rotte dove il titolo include il termine cercato
      const filteredSuggestions = allSearchRoutes
          .filter(item => item.title.toLowerCase().includes(normalizedValue))
          .slice(0, 5); // Limita a 5 suggerimenti
          
      setSuggestions(filteredSuggestions);
  } else {
      setSuggestions([]); // Nascondi i suggerimenti se il testo è troppo corto
  }
};


// FUNZIONE handleSearch AGGIORNATA
const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
event.preventDefault();
const normalizedSearchTerm = searchTerm.trim().toLowerCase();

if (!normalizedSearchTerm) {
  alert("Inserisci un termine di ricerca valido.");
  return;
}

// Prima, verifica se c'è una corrispondenza esatta o quasi tra il termine e i suggerimenti
const matchedRoute = allSearchRoutes.find(item => 
    item.title.toLowerCase() === normalizedSearchTerm || 
    item.title.toLowerCase().includes(normalizedSearchTerm)
);

if (matchedRoute) {
    // Trovata corrispondenza: reindirizza alla rotta specifica
    navigate(matchedRoute.route);
} else {
    // Nessuna corrispondenza: reindirizza alla pagina di ricerca generica
    navigate(`/ricerca?q=${encodeURIComponent(searchTerm)}`);
}
setSuggestions([]); // Pulisci i suggerimenti dopo la ricerca
};

// FUNZIONE PER NAVIGARE AL CLICK DEL SUGGERIMENTO
const handleSuggestionClick = (route: string) => {
  navigate(route);
  setSearchTerm('');
  setSuggestions([]);
};

  return (
    <div className="home-content-wrapper">
      
      {/* Sezione Intestazione e Missione */}
      <div className="home-header-info">
        <div className="container">
          <h1 className="main-title">
            Siamo qui per aiutarti, scegli il servizio di tuo interesse
          </h1>
          <p className="intro-mission">
            Il tuo punto di riferimento per l'orientamento e l'accesso facilitato a servizi sanitari, amministrativi e informazioni essenziali in Italia. La nostra missione è semplificare la burocrazia per tutti.
          </p>
        </div>
      </div>

      {/* Barra di Ricerca */}
      <div className="search-bar-section container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="autocomplete-container">
            <input
              type="text"
              name="search-term"
              placeholder="Cerca un servizio, una guida o un documento specifico..."
              className="search-input"
              value={searchTerm}
              onChange={handleInputChange} // Gestione dell'input per l'autocompletamento
            />
            
            {/* Lista dei Suggerimenti */}
            {suggestions.length > 0 && (
                <ul className="suggestions-list">
                    {suggestions.map((item) => (
                        <li 
                            key={item.route} 
                            onClick={() => handleSuggestionClick(item.route)}
                            className="suggestion-item"
                        >
                            {item.title}
                            <span className="suggestion-route">{item.route}</span>
                        </li>
                    ))}
                </ul>
            )}
          </div>
          <button type="submit" className="search-button">Cerca</button>
        </form>
      </div>

      <div className="home-page">
        <div className="container">
          <h2 className="title is-4 has-text-centered sub-title-cards">
            Esplora le nostre categorie
          </h2>
        </div>
      </div>

      <div className="cards-row">
        {cardsData.map((card) => (
          <Card
            key={card.title}
            title={card.title}
            image={card.image as string}
            route={card.route}
          />
        ))}
      </div>

      <div className="why-us-section container">
        <h3 className="why-us-title">Come funziona il sito?</h3>
        <p className="why-us-text">
          Il nostro portale è progettato per essere il tuo assistente digitale:
          <br/>
          1. Scegli la categoria:** Usa le card sopra per navigare tra macro-aree come Sanità, Amministrazione o Documenti.
          <br/>
          2.Ricerca Rapida: Usa la barra di ricerca per trovare immediatamente guide o documenti specifici (es. "richiesta permesso di soggiorno").
          <br/>
          3. Accesso Personale: Se sei registrato, in "Il mio spazio" troverai contenuti salvati e servizi personalizzati.
          <br/>
          Ti guidiamo passo dopo passo attraverso procedure complesse, rendendo le informazioni accessibili a tutti.
        </p>
      </div>
    </div> 
  );
}

export default Home;