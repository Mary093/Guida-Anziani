import { useMemo } from "react";

type Token = { text: string; suspicious: boolean; reason?: string }; //reason che spiega il motivo del sospetto.
//Ritrovamento = etichetta breve; una spiegazione dettagliata; consiglio all'utente
type Finding = { label: string; explanation: string; advice: string };

export function useAntitruffa() {
  //Definisce la mappa centrale che associa parole o frasi chiave  oggetti Finding che descrivono il rischio,la spiegazione e il consiglio.
  // useMemo garantisce che questa mappa sia creata una sola volta
  const suspiciousDict = useMemo(() => new Map<string, { label: string; explanation: string; advice: string }>([
    ["pagamento urgente", { label: "Richiesta urgente di pagamento", explanation: "Messaggio che richiede denaro con urgenza.", advice: "Non pagare. Verifica l'ente chiamando il numero ufficiale sul sito." }],
    ["bonifico", { label: "Richiesta bonifico", explanation: "Richiesta di bonifico su numero/iban alternativo.", advice: "Non effettuare bonifici senza verifica ufficiale." }],
    ["clicca", { label: "Chiamata all'azione (link)", explanation: "Invito a cliccare un link.", advice: "Non cliccare link sospetti: verifica URL passando il mouse o chiamando l'ente." }],
    ["urgent", { label: "Urgenza in lingua straniera", explanation: "Urgenza che mira a far reagire senza pensare.", advice: "Prenditi tempo, verifica da canali ufficiali." }],
    ["ritiro pacco", { label: "Falso corriere", explanation: "Messaggio relativo a un pacco in consegna che richiede dati o pagamento.", advice: "Controlla corriere ufficiale e non fornire dati personali." }],
    ["codice", { label: "Codice monouso / OTP", explanation: "Richiesta di codice di verifica (OTP) o PIN.", advice: "Non comunicare codici ricevuti via SMS a nessuno." }],
    ["rimborso", { label: "Promessa di rimborso", explanation: "Promessa di rimborso a seguito di azione o dati.", advice: "Diffida: verifica sul sito ufficiale." }],
    ["iban", { label: "Richiesta IBAN", explanation: "Richiesta di invio coordinate bancarie.", advice: "Non inviare dati bancari via chat." }],
    ["caratteri sbagliati", { label: "Errori eccessivi di ortografia", explanation: "Errori ortografici frequenti nei messaggi di truffa.", advice: "La scarsa qualità del testo può essere un indizio." }],
    ["telefono", { label: "Richiesta numero di telefono", explanation: "Richiesta di contatto immediato tramite numero privato.", advice: "Verifica l'origine prima di telefonare." }],
  ]), []);

  //Regex per identificare URL (che iniziano con http:// o https://). I flag g (globale) e i (case-insensitive) sono attivi.
  const urlRegex = useMemo(() => /https?:\/\/[^\s]+/gi, []);
  //Regex per identificare indirizzi email.
  const emailRegex = useMemo(() => /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, []);
  //Regex per identificare numeri di telefono in vari formati.
  const phoneRegex = useMemo(() => /(?:\+?\d{2,3}[-.\s]?)?(?:\d{2,4}[-.\s]?){2,4}\d{2,4}/g, []);

  //divide il testo in singole parole e punteggiatura, preparando il testo per l'analisi.
  function tokenize(text: string) {
    return text.split(/(\s+|[,.!?;:()]+)/).filter(Boolean);
  }

  //Definisce la funzione di analisi che prende il testo in input.
  function analyze(text: string) {
    //Tokenizza il testo e crea un array di oggetti Token inizializzando sospetti falsi
    const tokens = tokenize(text).map<Token>((t) => ({ text: t, suspicious: false }));
    //Inizializza l'array che raccoglierà i risultati dei controlli (i motivi di sospetto).
    const findings: Finding[] = [];
    //Crea una copia del testo in minuscolo
    const lower = text.toLowerCase();

    // Inizia il controllo: scorre la mappa suspiciousDict.
    for (const [key, info] of suspiciousDict.entries()) {
      //Se il testo in minuscolo contiene la parola chiave, il relativo Finding viene aggiunto all'array findings.
      if (lower.includes(key)) {
        findings.push({ label: info.label, explanation: info.explanation, advice: info.advice });
      }
    }

    // Inizia il controllo: Cerca URL nel testo utilizzando urlRegex.
    const urls = text.match(urlRegex) ?? [];
    //Se vengono trovati uno o più URL, aggiunge un Finding di tipo "Link sospetto" all'array.
    if (urls.length > 0) {
      findings.push({
        label: "Link sospetto",
        explanation: `Il messaggio contiene ${urls.length} link. I link possono rimandare a siti fasulli.`,
        advice: "Non cliccare: copia e incolla il link in un ambiente isolato o verifica il dominio ufficiale.",
      });
    }

    const emails = (text.match(emailRegex) ?? []);
    if (emails.length > 0) {
      findings.push({
        label: "Indirizzo email nel testo",
        explanation: `Il messaggio contiene indirizzi email (${emails.join(", ")}).`,
        advice: "Verifica che l'email provenga da un dominio ufficiale (es. @azienda.it).",
      });
    }

    //Cerca numeri di telefono (filtrando quelli con meno di 6 cifre) e aggiunge un Finding se ne trova.
    const phones = (text.match(phoneRegex) ?? []).filter(p => p.length >= 6);
    if (phones.length > 0) {
      findings.push({
        label: "Numero di telefono",
        explanation: `Il messaggio contiene numeri di telefono (${phones.join(", ")}).`,
        advice: "Attenzione a numeri non ufficiali: cerca il numero dell'ente sul sito ufficiale.",
      });
    }


    // Inizia il ciclo per marcare i singoli token che devono essere evidenziati nell'interfaccia utente.
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i].text;
      const tl = t.toLowerCase();
      
      //Controlla se il token corrente contiene una parola chiave sospetta e lo marca come suspicious, assegnando la spiegazione come reason
      for (const key of suspiciousDict.keys()) {
        if (tl.includes(key)) {
          tokens[i].suspicious = true;
          tokens[i].reason = suspiciousDict.get(key)!.explanation;
        }
      }
      if (t.match(urlRegex) || t.match(emailRegex) || t.match(phoneRegex)) {
        tokens[i].suspicious = true;
        tokens[i].reason = "Contiene URL/email/numero di telefono: verifica prima di cliccare/rispondere.";
      }
    }

    // Deduplica l'array dei findings. Crea una Mappa usando la label come chiave, 
    // garantendo che ogni etichetta (motivo di sospetto) appaia una sola volta, e poi riconverte i valori della Mappa in un array.
    const uniqueFindings = Array.from(new Map(findings.map(f => [f.label, f])).values());

    //Restituisce l'array di token analizzati (con i flag di sospetto) e l'array dei motivi di sospetto univoci
    return { tokens, findings: uniqueFindings };
  }

  const examples = [
    {
      title: "Falso corriere",
      message:
        "Gentile utente, il tuo pacco non è stato consegnato. Clicca https://consegna-ritiro.example per scegliere il giorno. Per il ritiro paga 4.99€ con bonifico a IBAN 12345678.",
      note: "Chiede pagamento + link sospetto. I corrieri ufficiali non richiedono pagamenti tramite link non ufficiali.",
    },
    {
      title: "SMS OTP",
      message:
        "Hai ricevuto un codice OTP 123456. Non condividerlo con nessuno. Se non hai iniziato l'operazione, contatta supporto.",
      note: "Se ti chiedono di fornire l'OTP in chat è quasi sicuramente una truffa.",
    },
    {
      title: "Falso rimborso",
      message:
        "Ricevuto rimborso 150€. Per incassarlo clicca il link e inserisci i tuoi dati bancari.",
      note: "Promesse di rimborso che richiedono dati bancari sono sospette.",
    },
  ];

  return { analyze, examples };
}
