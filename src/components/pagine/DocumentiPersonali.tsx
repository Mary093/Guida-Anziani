import Card from "../Card";
import "./Pages.css";
import tesseraSanitaria from "../../assets/immagini/tessera_sanitaria.jpg";
import patente from "../../assets/immagini/patente.jpg";
import cartaIdentita from "../../assets/immagini/carta_identità.jpg";

const cardsData = [
    { title: "Richiedere Tessera Sanitaria",  image: tesseraSanitaria, route: "/guida/tessera-sanitaria" },
    { title: "Rinnovo Patente", image: patente, route: "/guida/rinnovo-patente" },
    { title: "Richiedere Carta Identità", image: cartaIdentita, route: "/guida/carta-identita" },
]
  
  function DocumentiPersonali() {
      return (
          <div>
             <div className="home-page">
              <div className="container">
                <h2 className="title is-4 has-text-centered">
                  Documenti Personali
                </h2>
              </div>
            </div>
            <div className="cards-row">
        {cardsData.map((card) => (
          <Card 
            key={card.title} 
            title={card.title} 
            image={card.image} 
            route={card.route} 
          />
        ))}
            </div>
          </div>
        );
      }
  export default DocumentiPersonali;