import { useState } from "react";
import { useAntitruffa } from "./ViewModel/useAntitruffa";
import "./CSS/Dizionari.css";

export default function DizionarioAntitruffa() {
  const [text, setText] = useState("");
  const vm = useAntitruffa();

  const result = vm.analyze(text);

  return (
    <div className="section dict-app">
      <div className="container">
        <h1 className="title">Dizionario antitruffa</h1>
        <p className="subtitle is-6">Incolla un messaggio per verificare segnali di possibile truffa.</p>

        <div className="box">
          <textarea
            className="textarea"
            placeholder="Incolla qui il testo del messaggio..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
          />
          <div style={{ marginTop: 8 }} className="buttons">
            <button className="button is-primary" onClick={() => { /* analyze is live */ }}>
              Analizza
            </button>
            <button
              className="button is-light"
              onClick={() => {
                setText("");
              }}
            >
              Pulisci
            </button>
          </div>
        </div>

        {/* Empty input -> mostra esempi */}
        {!text ? (
          <div className="box">
            <h4 className="title is-5">Esempi di messaggi truffa</h4>
            {vm.examples.map((ex, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <strong>{ex.title}</strong>
                <div className="is-size-7" style={{ whiteSpace: "pre-wrap" }}>{ex.message}</div>
                <div className="is-size-7 has-text-grey">{ex.note}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="box">
              <h4 className="title is-5">Testo evidenziato</h4>
              <div style={{ lineHeight: 1.6 }}>
                {result.tokens.map((t, idx) =>
                  t.suspicious ? (
                    <span key={idx} className="tag is-warning" style={{ marginRight: 4 }} title={t.reason}>
                      {t.text}
                    </span>
                  ) : (
                    <span key={idx} style={{ marginRight: 4 }}>{t.text}</span>
                  )
                )}
              </div>
            </div>

            <div className="box">
              <h4 className="title is-5">Motivi sospetto / spiegazioni</h4>
              {result.findings.length === 0 ? (
                <div className="is-size-7">Nessun elemento sospetto rilevato (attenzione: non è una garanzia).</div>
              ) : (
                result.findings.map((f, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <strong>{f.label}</strong>
                    <div className="is-size-7">{f.explanation}</div>
                    <div className="is-size-7 has-text-weight-semibold">Consiglio: {f.advice}</div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
