import Card from "../Card";
import "./Pages.css";
import bozze from "../../assets/immagini/bozze.jpg";
import promemoria from "../../assets/immagini/promemoria.jpg";
import profilo from "../../assets/immagini/profilo.jpg";

const cardsData = [
    { title: "Bozze",  image: bozze, route: "/Bozze" },
    { title: "Promemoria", image: promemoria, route: "/Promemoria" },
    { title: "Profilo", image: profilo, route: "/Profilo" },
]
  
  function IlMioSpazio() {
      return (
          <div>
             <div className="home-page">
              <div className="container">
                <h2 className="title is-4 has-text-centered">
                  Il Mio Spazio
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
  export default IlMioSpazio;