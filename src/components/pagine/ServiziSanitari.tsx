import Card from "../Card";
import "./Pages.css";
import prenotaVisita from "../../assets/immagini/prenota_visita.jpg";
import richiedereDispositivi from "../../assets/immagini/dispositivi_medici.jpg";
import trovaStruttura from "../../assets/immagini/trova_struttura.jpg";

const cardsData = [
    { title: "Prenota visita o esame",  image: prenotaVisita, route: "/guida/prenotazioni" },
    { title: "Richiedi dispositivi medici", image: richiedereDispositivi, route: "/guida/dispositivi" },
    { title: "Trova sportello", image: trovaStruttura, route: "/trova-struttura" },
]
  
  function ServiziSanitari() {
      return (
          <div>
             <div className="home-page">
              <div className="container">
                <h2 className="title is-4 has-text-centered">
                  Servizi Sanitari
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
  export default ServiziSanitari;