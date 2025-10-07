import { Link } from 'react-router-dom';
import "./PageNotFound.css"; 

function NotFound() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container has-text-centered">
        
        <h1>
          404
        </h1>
        
        <h2>
          Pagina non trovata
        </h2>
        
        <p>
          Ci dispiace, la pagina che stai cercando potrebbe non esistere più o l'indirizzo potrebbe essere stato digitato in modo errato.
          <br />
          Ma non ti preoccupare! Siamo qui per aiutarti a tornare sulla strada giusta.
        </p>
        
        <Link 
          to="/" 
          className="button is-large is-info is-light" 
          style={{ 
              borderRadius: '8px', 
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
          }}
        >
          Vai alla Home
        </Link>
        
      </div>
    </section>
  );
}

export default NotFound;