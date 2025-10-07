import { useMemo } from "react";

type LookupResult = {
  found: boolean;
  term?: string;
  definition?: string;
  examples?: string[];
  suggestions: string[]; //suggerimenti di ricerca
};

export function useGlossario() {
  //Definisce la mappa dict (il dizionario) e la memorizza con useMemo. 
  // La mappa associa termini chiave (es. "phishing") a oggetti contenenti la loro definition e gli examples (opzionali).
  const dict = useMemo(() => new Map<string, { definition: string; examples?: string[] }>([
    ["phishing", { definition: "Tentativo di ottenere informazioni sensibili fingendosi un'entità fidata (es. banca) via email o messaggio.", examples: ["Email che chiede: 'clicca il link per aggiornare le credenziali'"] }],
    ["otp", { definition: "One-Time Password: codice monouso inviato via SMS/email per verificare un'operazione.", examples: ["Codice OTP: 123456"] }],
    ["iban", { definition: "International Bank Account Number: codice identificativo di un conto bancario.", examples: ["IT60 X054 2811 1010 0000 0123 456"] }],
    ["scam", { definition: "Termine inglese generico per truffa.", examples: ["'Scam' indica frode o raggiro online."] }],
    ["pharming", { definition: "Attacco che reindirizza il traffico verso siti falsi anche senza cliccare link.", examples: ["Sito che sembra uguale al sito della banca ma ha dominio diverso."] }],
    ["social engineering", { definition: "Tecniche che manipolano le persone per ottenere informazioni sensibili.", examples: ["Fingere di essere un collega per ottenere password."] }],
    ["malware", { definition: "Software dannoso (malicious software) progettato per danneggiare, disabilitare o ottenere accesso non autorizzato a un sistema informatico.", examples: ["Virus", "Trojan", "Ransomware"] }],
    ["spoofing", { definition: "Tecnica in cui un aggressore maschera la propria identità fingendosi un'altra persona o entità (es. modificando l'indirizzo email del mittente).", examples: ["Ricevere un'email che sembra provenire dal tuo capo."]}],
    ["ransomware", { definition: "Tipo di malware che blocca l'accesso ai dati o al sistema informatico, chiedendo un riscatto (ransom) per il ripristino.", examples: ["Tutti i tuoi file sono stati crittografati! Paga in Bitcoin per sbloccarli."]}],
  ]), []);

  //Definisce la funzione lookup che accetta la query di ricerca q (opzionale) e restituisce un oggetto LookupResult
  function lookup(q?: string): LookupResult {
    if (!q || !q.trim()) return { found: false, suggestions: Array.from(dict.keys()).slice(0, 6) };
    const key = q.trim().toLowerCase();
    //Controllo Corrispondenza Esatta: Verifica se il dizionario contiene il termine normalizzato
    if (dict.has(key)) {
      //Se l'esatta corrispondenza viene trovata,
      const v = dict.get(key)!;
      return { found: true, term: key, definition: v.definition, examples: v.examples ?? [], suggestions: [] };
    }
    // Inizia la logica per trovare suggerimenti se non c'è corrispondenza esatta
    const suggestions = Array.from(dict.keys()).filter(k => k.includes(key) || key.includes(k)).slice(0, 6);
    // Se la ricerca di sottostringhe non produce risultati.
    if (suggestions.length === 0) {
      //Cerca termini che iniziano con la prima lettera della query 
      const starts = Array.from(dict.keys()).filter(k => k.startsWith(key[0])).slice(0, 6);
      //Restituisce i suggerimenti trovati con il fallback startsWith. 
      // Se anche questo fallback è vuoto, ritorna ai primi 6 termini del dizionario.
      return { found: false, suggestions: starts.length ? starts : Array.from(dict.keys()).slice(0, 6) };
    }
    //Se la logica di sottostringa ha trovato suggerimenti, li restituisce con found: false.
    return { found: false, suggestions };
  }

  return { lookup };
}
