import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Tipo che rappresenta un utente autenticato nel sistema
 * @property id - Identificatore univoco dell'utente
 * @property name - Nome completo dell'utente
 * @property email - Indirizzo email (opzionale)
 */
export type AuthUser = {
  id: string;
  name: string;
  email?: string;
};


type AuthContextValue = {
  isAuthenticated: boolean;
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  getUserProfile: () => AuthUser | null;
};

// Creazione del contesto React per la gestione dell'autenticazione
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Chiave utilizzata per salvare i dati utente in localStorage
const STORAGE_KEY = "auth_user";

/**
 * Provider del contesto di autenticazione.
 * Gestisce lo stato dell'utente e la persistenza in localStorage.
 * Fornisce funzioni per login, logout e recupero del profilo utente.
 * 
 * @param children - Componenti figli che avranno accesso al contesto
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  /**
   * Effect che si esegue al mount del componente.
   * Recupera i dati dell'utente da localStorage se presenti.
   */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const userData = JSON.parse(raw);
        setUser(userData);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    }
  }, []);

  /**
   * Funzione per effettuare il login.
   * Salva l'utente nello stato e in localStorage per la persistenza.
   * 
   * @param u - Oggetto utente con id, name ed email
   */
  const login = useCallback((u: AuthUser) => {
    setUser(u);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    } catch (error) {
      // ignore
    }
  }, []);

  /**
   * Funzione per effettuare il logout.
   * Rimuove l'utente dallo stato e da localStorage.
   */
  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  /**
   * Funzione per recuperare il profilo utente corrente.
   * @returns L'oggetto utente se autenticato, null altrimenti
   */
  const getUserProfile = useCallback(() => user, [user]);

  // Memoizzazione del valore del contesto per ottimizzare le performance
  const value = useMemo<AuthContextValue>(
    () => ({ isAuthenticated: !!user, user, login, logout, getUserProfile }),
    [user, login, logout, getUserProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook personalizzato per accedere al contesto di autenticazione.
 * Deve essere utilizzato all'interno di un AuthProvider.
 * 
 * @throws Error se utilizzato fuori da un AuthProvider
 * @returns Oggetto con stato e funzioni di autenticazione
 */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}


