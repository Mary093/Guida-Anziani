import { useState } from "react";
import { useGlossario } from "./ViewModel/useGlossario";
import "./CSS/Dizionari.css";


export default function SpiegaParola() {
  //Utilizza useState per creare una variabile di stato chiamata q (query) e la sua funzione di aggiornamento setQ. 
  // Lo stato è inizializzato con una stringa vuota "". q conterrà il termine che l'utente sta cercando.
  const [q, setQ] = useState(""); 
  const vm = useGlossario();

  //Esegue la ricerca nel glossario. Chiama la funzione lookup (ottenuta da useGlossario) passando la query corrente q (lo stato dell'utente)
  //Il risultato della ricerca viene memorizzato nella variabile res
  const res = vm.lookup(q);

  return (
    <div className="section dict-app">
      <div className="container">
        <h1 className="title">Spiega parole</h1>
        <p className="subtitle is-6">Inserisci una parola o abbreviazione per ottenere una definizione semplice ed esempi.</p>

        <div className="box">
          <div className="field has-addons">
            <div className="control is-expanded">
              <input className="input" placeholder="Es. OTP, phishing, bollo..." value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div className="control">
              <button className="button is-primary" onClick={() => { /* lookup is live */ }}>
                Cerca
              </button>
            </div>
          </div>
        </div>

        <div className="box">
          {/* Rendering condizionale: 1. Query vuota (!q) */}
          {!q ? (
            // Classe originale "is-size-8" mantenuta.
            <div className="is-size-8">Inserisci una parola per vederne la definizione. Esempi: "phishing", "OTP", "IBAN".</div>
          // 2. Corrispondenza trovata (res.found)
          ) : res.found ? (
            <>
              <h3 className="title is-5">{res.term}</h3>
              <div className="is-size-6">{res.definition}</div>
              {/* Mostra esempi solo se presenti */}
              {res.examples?.length ? (
                <>
                  <h4 className="subtitle is-6" style={{ marginTop: 8 }}>Esempi</h4>
                  <ul>
                    {res.examples.map((ex, i) => <li key={i} className="is-size-7">{ex}</li>)}
                  </ul>
                </>
              ) : null}
            </>
          // 3. Parola non trovata (else)
          ) : (
            <>
              <div className="notification is-warning">Parola non trovata.</div>
              <div className="is-size-7">Suggerimenti: prova varianti o cerca termini correlati:</div>
              {/* Mostra i suggerimenti della ricerca fuzzy/fallback */}
              <ul>
                {res.suggestions.map((s, i) => <li key={i} className="is-size-7">{s}</li>)}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}