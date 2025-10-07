import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { saveAs } from "file-saver";
import { STATIC_MODULES } from "./staticModules"; 

//struttura del modulo e della bozza
export type ModuleMeta = {
  id: string;
  title: string;  
  description?: string;
  templateUrl?: string;  // URL template PDF
  fields?: Record<string, string>;  // campi modulo
};

//struttura della bozza salvata di un modulo
export type Draft = {
  id: string;
  moduleId: string;
  createdAt: string;
  data: Record<string, string>;  // dati modulo compilati
  title?: string;
};

// Hook principale che implementa il modello dei moduli
//accetta opzioni come getUserProfile e apiBaseUrl
export function useModuliViewModel(options?: {
  getUserProfile?: () => { id: string; name: string; email?: string } | null;
  apiBaseUrl?: string;
}) {
  //Decomposizione delle opzioni e recupero del profilo utente e dello stato di autenticazione (isLogged).
  const { getUserProfile, apiBaseUrl } = options || {};
  // Recupera dati utente
  const user = getUserProfile ? getUserProfile() : null;  //La variabile user contiene ora tutti i dati anagrafici disponibili.
  const isLogged = !!user;
  // Stato React per moduli, caricamento, errori, modulo selezionato, dati form, bozze
  const [modules, setModules] = useState<ModuleMeta[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<ModuleMeta | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [drafts, setDrafts] = useState<Draft[]>([]);

  // Chiave per memorizzare bozze nel localStorage per utente autenticato
  const draftsStorageKey = useMemo(() => (user ? `moduli_drafts_${user.id}` : null), [user]);

  // Funzione per caricare i moduli da API o da dati statici
  const fetchModules = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (apiBaseUrl) {
        // Caricamento moduli da API REST
        const res = await axios.get<ModuleMeta[]>(`${apiBaseUrl}/modules`);
        setModules(res.data);
      } else {
        // Fallback: uso moduli statici importati
        setModules(STATIC_MODULES as ModuleMeta[]);
      }
    } catch (e: unknown) {
      console.error(e);
      setError("Impossibile caricare i moduli.");
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl]);

  // Carica i moduli all'avvio del componente
  useEffect(() => {
    fetchModules();
  }, [fetchModules]);

  // Carica bozze dal localStorage per utente autenticato
  useEffect(() => {
    try {
      if (!draftsStorageKey) {
        setDrafts([]); // nessun utente -> nessuna bozza
        return;
      }
      const raw = localStorage.getItem(draftsStorageKey);
      if (raw) setDrafts(JSON.parse(raw));
      else setDrafts([]);
    } catch (e) {
      console.warn("Impossibile leggere bozze locali", e);
      setDrafts([]);
    }
  }, [draftsStorageKey]);

  // Funzione per salvare bozze nel localStorage
  const persistDrafts = useCallback(
    (nextDrafts: Draft[]) => {
      setDrafts(nextDrafts);
      try {
        if (!draftsStorageKey) {
          console.warn("Persistenza bozze: utente non autenticato, persistenza ignorata.");
          return;
        }
        localStorage.setItem(draftsStorageKey, JSON.stringify(nextDrafts));
      } catch (e) {
        console.warn("Impossibile salvare bozze locali", e);
      }
    },
    [draftsStorageKey]
  );

  // Funzione per precompilare i dati modulo con informazioni utente
  const prefillFromProfile = useCallback(
    (base: Record<string, string>, m: ModuleMeta | null) => {
      const next = { ...base };
      if (!isLogged) return next;
      try {
        const raw = localStorage.getItem("profile_local_v1");
        const prof = raw ? (JSON.parse(raw) as {
          nome?: string; cognome?: string; email?: string; telefono?: string;
          indirizzo?: string; citta?: string; cap?: string; provincia?: string;
          dataNascita?: string; codiceFiscale?: string;
        }) : null;
        const basic = getUserProfile ? getUserProfile() : null;

        // Funzione helper per impostare il valore solo se il campo è vuoto
        const setIfEmpty = (key: string, value?: string) => {
          if (key in next && (next[key] === undefined || next[key] === "")) {
            if (value) next[key] = value;
          }
        };

        if (prof) {
          // Usa i dati profilo dal localStorage
          setIfEmpty("nome", prof.nome);
          setIfEmpty("cognome", prof.cognome);
          setIfEmpty("email", prof.email);
          setIfEmpty("telefono", prof.telefono);
          setIfEmpty("cf", prof.codiceFiscale);
          setIfEmpty("codiceFiscale", prof.codiceFiscale);
          setIfEmpty("data_nascita", prof.dataNascita);
          setIfEmpty("indirizzo", prof.indirizzo);
          setIfEmpty("residenza_indirizzo", prof.indirizzo);
          setIfEmpty("residenza_comune", prof.citta);
          setIfEmpty("comune", prof.citta);
          setIfEmpty("cap", prof.cap);
          setIfEmpty("provincia", prof.provincia);

          // Esempio specifico per modulo "disdetta-abbonamento-sky"
          if (m?.id === "disdetta-abbonamento-sky") {
            setIfEmpty("intestatario_nome", prof.nome);
            setIfEmpty("intestatario_cognome", prof.cognome);
          }
        } else if (basic) {
          // Usa i dati profilo base (es. da login)
          const fullName = basic.name || "";
          const nome = fullName.split(" ")[0] ?? "";
          const cognome = fullName.split(" ").slice(1).join(" ") ?? "";
          setIfEmpty("nome", nome);
          setIfEmpty("cognome", cognome);
          setIfEmpty("email", basic.email ?? "");
        }
      } catch {
        // Se errore, ignora e torna i dati base
      }
      return next;
    },
    [getUserProfile, isLogged]
  );

  // Selezione modulo: imposta modulo selezionato e inizializza formData con campi vuoti precompilati
  const selectModule = useCallback(
    (moduleId: string) => {
      const m = modules.find((x) => x.id === moduleId) ?? null;
      setSelectedModule(m);
      // Crea oggetto iniziale con campi vuoti
      const initial: Record<string, string> = {};
      if (m?.fields) Object.keys(m.fields).forEach((k) => (initial[k] = ""));
       // Precompila con dati profilo se possibile
      const prefilled = prefillFromProfile(initial, m);
      setFormData(prefilled);
    },
    [modules, prefillFromProfile]
  );

  // Quando cambia modulo selezionato o stato autenticazione, ricarica dati precompilati senza sovrascrivere valori già scritti
  useEffect(() => {
    if (!selectedModule) return;
    setFormData((prev) => prefillFromProfile(prev, selectedModule));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLogged, selectedModule]);

   // Aggiorna campo del form
  const updateField = useCallback((key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Funzione per scaricare un Blob come file
  const downloadBlob = useCallback((blob: Blob, filename: string) => {
    saveAs(blob, filename);
  }, []);

  // Helpers per convertire nomi campi tra camelCase e snake_case (utile per PDF mapping)
  function camelToSnake(s: string) {
    return s.replace(/[A-Z]/g, (m) => "_" + m.toLowerCase());
  }
  function snakeToCamel(s: string) {
    return s.replace(/(_\w)/g, (m) => m[1].toUpperCase());
  }

  // Funzione principale per generare PDF compilato, usando pdf-lib con fallback a scrittura testuale
  const generateFilledPdf = useCallback(
    async (templateUrl: string | undefined, data: Record<string, string>) => {
        let pdfDoc: PDFDocument;
        let compilationSuccess = false;

        //Caricamento template PDF da URL o creazione PDF vuoto
        try {
            if (templateUrl) {
                const res = await fetch(templateUrl);
                if (res.ok) {
                    const arrayBuffer = await res.arrayBuffer();
                    pdfDoc = await PDFDocument.load(arrayBuffer);
                } else {
                    pdfDoc = await PDFDocument.create();
                    pdfDoc.addPage();
                }
            } else {
                pdfDoc = await PDFDocument.create();
                pdfDoc.addPage();
            }
        } catch (e) {
            console.warn("Errore caricamento o creazione template PDF, fallback a PDF vuoto:", e);
            pdfDoc = await PDFDocument.create();
            pdfDoc.addPage();
        }
    
        //Tentativo di compilazione campi AcroForm
        try {
            type PdfField = {
                getName: () => string;
                constructor: { name: string };
            } & Partial<{
                setText: (v: string) => void;
                select: (v: string) => void;
                check: () => void;
                uncheck: () => void;
            }>;
    
            type PdfForm = {
                getFields: () => PdfField[];
                updateFieldAppearances?: (font: unknown) => void;
                flatten?: () => void;
            };
    
            const maybeGetForm = (pdfDoc as unknown as { getForm?: () => PdfForm }).getForm;
            const form: PdfForm | null = typeof maybeGetForm === "function" ? maybeGetForm.call(pdfDoc) : null;
    
            if (form) {
                const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
                try {
                    form.updateFieldAppearances?.(helvetica);
                } catch {
                    /* ok se fallisce */
                }
        
                const fields = form.getFields();
                let fieldsSetCount = 0;
        
                for (const f of fields) {
                    const name: string = f.getName();
                    const value =
                        data[name] ??
                        data[name.toLowerCase()] ??
                        data[camelToSnake(name)] ??
                        data[snakeToCamel(name)] ??
                        "";
        
                    const ctor = (f.constructor && f.constructor.name) || "";
        
                    if (value) {
                        try {
                            if (ctor === "PDFTextField" || ("setText" in f && typeof f.setText === "function")) {
                                f.setText?.(value ?? "");
                                fieldsSetCount++;
                            } else if (ctor === "PDFDropdown" || ctor === "PDFOptionList" || ctor === "PDFRadioGroup") {
                                f.select?.(value ?? "");
                                fieldsSetCount++;
                            } else if (ctor === "PDFCheckBox" || ("check" in f && typeof f.check === "function")) {
                                const truthy = !!value && ["1", "true", "on", "yes"].includes(String(value).toLowerCase());
                                if (truthy) f.check?.(); else f.uncheck?.();
                                fieldsSetCount++;
                            }
                        } catch (err) {
                            console.warn(`Impossibile impostare il campo ${name}:`, err);
                        }
                    }
                }
        
                if (form.flatten) {
                    try {
                        form.flatten();
                    } catch {
                        /* ok se fallisce */
                    }
                }
                
                if (fieldsSetCount > 0) {
                    compilationSuccess = true;
                }
            }
        } catch (e) {
            console.warn("Errore durante compilazione AcroForm. Verrà eseguito il fallback testuale.", e);
        }
    
         // Fallback: se compilazione AcroForm fallita, scrivi dati come testo nel PDF
        if (!compilationSuccess) {
            try {
                const pages = pdfDoc.getPages();
                let firstPage = pages[0];
                if (!firstPage) {
                    firstPage = pdfDoc.addPage();
                }

                const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
                let y = firstPage.getHeight() - 50;
                let x = 40;

                firstPage.drawText("ATTENZIONE: Modulo Compilato in Modalità Testuale (Fallback)", { 
                    x, y, size: 14, font: fontBold, color: rgb(0.8, 0, 0) 
                });
                y -= 25;

                firstPage.drawText("Dati del Modulo Selezionato:", { 
                    x, y, size: 12, font: fontBold, color: rgb(0, 0, 0.5) 
                });
                y -= 18;

                const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
                
                let currentPage = firstPage;

                // Iteriamo sui campi e li scriviamo
                Object.entries(data).forEach(([key, value]) => {
                    if (!value) return; 

                    // Tenta di trovare la label leggibile dal campo fields del modulo corrente
                    const moduleMeta = modules.find(m => m.id === selectedModule?.id);
                    const label = moduleMeta?.fields?.[key] ?? key;
                    const text = `${label}: ${value}`;
                    
                    if (y < 40) {
                        currentPage = pdfDoc.addPage();
                        y = currentPage.getHeight() - 40;
                        x = 40;
                        currentPage.drawText("Continuazione dati:", { x, y, size: 12, font: fontBold, color: rgb(0, 0, 0.5) });
                        y -= 18;
                    }

                    currentPage.drawText(text, { 
                        x, y, size: 10, font: regularFont, lineHeight: 12 
                    });
                    y -= 14;
                });
            } catch (err) {
                console.error("Fallback di generazione PDF testuale fallito:", err);
                throw new Error("Impossibile generare il PDF. Template non valido o errore di fallback.");
            }
        }

         // Salvataggio finale e creazione Blob PDF
        const pdfBytes = await pdfDoc.save();
        const ab = new ArrayBuffer(pdfBytes.byteLength);
        new Uint8Array(ab).set(pdfBytes);
        return new Blob([ab], { type: "application/pdf" });
    },
    [selectedModule, modules] 
);

// Funzione per scaricare un esempio di modulo PDF compilato con dati demo
  const downloadExample = useCallback(
    async (mod: ModuleMeta) => {
      setLoading(true);
      setError(null);
      try {
        const exampleData: Record<string, string> = {};
        if (mod.fields) Object.keys(mod.fields).forEach((k) => (exampleData[k] = `Esempio ${mod.fields?.[k] ?? k}`));
        const blob = await generateFilledPdf(mod.templateUrl, exampleData);
        downloadBlob(blob, `${mod.id}_esempio.pdf`);
      } catch (e) {
        console.error(e);
        setError("Impossibile generare l'esempio.");
      } finally {
        setLoading(false);
      }
    },
    [generateFilledPdf, downloadBlob]
  );
// Funzione per scaricare modulo compilato da dati utente
  const downloadCompiled = useCallback(
    async (mod: ModuleMeta, data: Record<string, string>) => {
      setLoading(true);
      setError(null);
      try {
        const blob = await generateFilledPdf(mod.templateUrl, data);
        downloadBlob(blob, `${mod.id}_compilato.pdf`);
      } catch (e) {
        console.error(e);
        setError("Impossibile generare il PDF compilato.");
      } finally {
        setLoading(false);
      }
    },
    [generateFilledPdf, downloadBlob]
  );
  // Funzione per salvare bozza (draft) remota o locale
  const saveDraft = useCallback(
    async (mod: ModuleMeta, data: Record<string, string>, draftTitle?: string) => {
      if (!isLogged || !user) {
        throw new Error("Devi essere autenticato per salvare bozze. Effettua il login.");
      }

      const newDraft: Draft = {
        id: crypto.randomUUID(),
        moduleId: mod.id,
        createdAt: new Date().toISOString(),
        data,
        title: draftTitle ?? `${mod.title} (${new Date().toLocaleString()})`,
      };

      try {
        if (isLogged && apiBaseUrl) {
          await axios.post(`${apiBaseUrl}/drafts`, { userId: user.id, draft: newDraft });
        }
      } catch (e) {
        console.warn("Salvataggio remoto bozze fallito, verrà salvato localmente", e);
      }

      // Salvataggio locale (prepend bozza salvata)
      const next = [newDraft, ...drafts.filter(d => d.id !== newDraft.id)];
      persistDrafts(next);
      return newDraft;
    },
    [apiBaseUrl, drafts, isLogged, persistDrafts, user]
  );
  // Cancellazione bozza
  const deleteDraft = useCallback(
    (draftId: string) => {
      const next = drafts.filter((d) => d.id !== draftId);
      persistDrafts(next);
    },
    [drafts, persistDrafts]
  );

 // Caricamento bozze da localStorage all'inizio o cambio utente
useEffect(() => {
  if (!draftsStorageKey) {
    setDrafts([]);
    return;
  }
  try {
    const raw = localStorage.getItem(draftsStorageKey);
    if (raw) setDrafts(JSON.parse(raw));
    else setDrafts([]);
  } catch (e) {
    console.warn("Impossibile leggere bozze locali", e);
    setDrafts([]);
  }
}, [draftsStorageKey]);

  // Caricamento bozza da id
const loadDraft = useCallback(
  (draftId: string) => {
    let d = drafts.find((x) => x.id === draftId);
    if (!d) {
      // Se bozza non trovata, ricarica bozze dal localStorage e riprova
      if (draftsStorageKey) {
        try {
          const raw = localStorage.getItem(draftsStorageKey);
          const freshDrafts: Draft[] = raw ? JSON.parse(raw) : [];
          setDrafts(freshDrafts);
          d = freshDrafts.find((x) => x.id === draftId);
        } catch (e) {
          console.warn("Errore ricaricamento bozze in loadDraft", e);
        }
      }
    }
    if (d) {
      setSelectedModule(modules.find((m) => m.id === d!.moduleId) ?? null);
      setFormData(d.data);
      setError(null);
    } else {
      setError(`Bozza con ID ${draftId} non trovata.`);
    }
  },
  [drafts, modules, draftsStorageKey]
);
  // Espone API pubblica del ViewModel
  return {
    modules,
    loading,
    error,
    selectedModule,
    formData,
    isLogged,
    drafts,
    user,
    selectModule,
    updateField,
    downloadExample,
    downloadCompiled,
    saveDraft, 
    deleteDraft, 
    loadDraft, 
    fetchModules,
  };
}