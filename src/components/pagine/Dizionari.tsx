import Card from "../Card";
import "./Pages.css";
import slang from "../../assets/immagini/slang.jpg";
import scam from "../../assets/immagini/scam.jpg";

const cardsData = [
    { title: "Spiega parola (slang)",  image: slang, route: "/SpiegaParola" },
    { title: "Dizionario antitruffa (scam)", image: scam, route: "/DizionarioAntitruffa" },
]
  
  function Dizionari() {
      return (
          <div>
             <div className="home-page">
              <div className="container">
                <h2 className="title is-4 has-text-centered">
                  Dizionari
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
  export default Dizionari;