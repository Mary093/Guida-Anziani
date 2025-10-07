import { useState, useEffect, useCallback } from "react";

// Classe CSS applicata al root HTML per aumentare la dimensione del font
const ROOT_CLASS = "font-large";
// Chiave per salvare la preferenza font in localStorage
const STORAGE_KEY = "fontLarge";

/**
 * Tipo che definisce il ViewModel della Navbar.
 * Gestisce stato e funzioni per: dimensione font, modale Aiutami, modale Login.
 */
export type NavbarVm = {
  isLarge: boolean;
  toggleFont: () => void;

  aiutamiOpen: boolean;
  openAiutami: () => void;
  closeAiutami: () => void;

  loginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;
};

/**
 * La preferenza della dimensione del font viene salvata in localStorage e
 * ripristinata al ricaricamento della pagina.
 * 
 * @returns Oggetto NavbarVm con stato e funzioni per la navbar
 */
export function useNavbarViewModel(): NavbarVm {
  /**
   * Stato per la dimensione del font.
   * Inizializzato con valore da localStorage o classe CSS esistente.
   */
  const [isLarge, setIsLarge] = useState<boolean>(() => {
    try {
      if (typeof window === "undefined") return false;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) return saved === "true";
      return document.documentElement.classList.contains(ROOT_CLASS);
    } catch {
      return false;
    }
  });

  const [aiutamiOpen, setAiutamiOpen] = useState<boolean>(false);
  const [loginOpen, setLoginOpen] = useState<boolean>(false);

  /**
   * Effect che applica/rimuove la classe CSS per font grande
   * e salva la preferenza in localStorage
   */
  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (isLarge) root.classList.add(ROOT_CLASS);
    else root.classList.remove(ROOT_CLASS);

    try {
      localStorage.setItem(STORAGE_KEY, String(isLarge));
    } catch {
      // ignore
    }
  }, [isLarge]);

  /**
   * Alterna la dimensione del font tra normale e grande
   */
  const toggleFont = useCallback(() => setIsLarge(v => !v), []);

  /**
   * Apre la modale "Aiutami"
   */
  const openAiutami = useCallback(() => {
    console.log("🔍 DEBUG NavbarViewModel - openAiutami called, current state:", aiutamiOpen);
    setAiutamiOpen(true);
    console.log("🔍 DEBUG NavbarViewModel - openAiutami set to true");
  }, [aiutamiOpen]);

  /**
   * Chiude la modale "Aiutami"
   */
  const closeAiutami = useCallback(() => {
    console.log("🔍 DEBUG NavbarViewModel - closeAiutami called, current state:", aiutamiOpen);
    setAiutamiOpen(false);
    console.log("🔍 DEBUG NavbarViewModel - closeAiutami set to false");
  }, [aiutamiOpen]);

  /**
   * Apre la modale di Login
   */
  const openLogin = useCallback(() => setLoginOpen(true), []);

  /**
   * Chiude la modale di Login
   */
  const closeLogin = useCallback(() => setLoginOpen(false), []);

  return {
    isLarge,
    toggleFont,

    aiutamiOpen,
    openAiutami,
    closeAiutami,

    loginOpen,
    openLogin,
    closeLogin,
  };
}
