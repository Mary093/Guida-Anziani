import Card from "../Card";
import "./Pages.css";
import trovaUffucio from "../../assets/immagini/trova_ufficio.jpg";
import spid from "../../assets/immagini/spid.jpg";
import moduli from "../../assets/immagini/moduli.jpg";


const cardsData = [
    { title: "Trova uffici",  image: trovaUffucio, route: "/trova-struttura" },
    { title: "Guida SPID", image: spid, route: "/guida/spid" },
    { title: "Moduli", image: moduli, route: "/Moduli" },
]
  
  function ServiziAmministrativi() {
      return (
          <div>
             <div className="home-page">
              <div className="container">
                <h2 className="title is-4 has-text-centered">
                  Servizi Amministrativi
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
  export default ServiziAmministrativi;