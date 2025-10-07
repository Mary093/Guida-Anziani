import "./Footer.css";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer site-footer">
      <div className="container">
        <div className="columns is-multiline">
          <div className="column is-3">
            <h5 className="title is-5">Contatti</h5>
            <p>Via Roma, 123 - 00100 Roma</p>
            <p>Tel: 06 12345678</p>
            <p>PEC: seniorsupport@pec.it</p>
            <p>Email: info@seniorsupport.it</p>
          </div>

          <div className="column is-3">
            <h5 className="title is-5">Legale</h5>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Trattamento dei Dati</a></li>
              <li><a href="#">Termini di Servizio</a></li>
            </ul>
          </div>

          <div className="column is-3">
            <h5 className="title is-5">Trasparenza</h5>
            <ul>
              <li><a href="#">Accessibilità</a></li>
              <li><a href="#">Dati di Trasparenza</a></li>
            </ul>
          </div>

          <div className="column is-3">
            <h5 className="title is-5">Seguici</h5>
            <div className="icons">
              <a href="#" aria-label="facebook" className="icon is-medium"><FaFacebook /></a>
              <a href="#" aria-label="twitter" className="icon is-medium"><FaTwitter /></a>
              <a href="#" aria-label="instagram" className="icon is-medium"><FaInstagram /></a>
            </div>
          </div>
        </div>

        <hr />

        <div className="content has-text-centered">
          <p>© 2025 Senior Support. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
