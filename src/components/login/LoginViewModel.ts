import { useCallback, useState } from 'react';
import { useAuth } from '../../AuthContext';

// Tipo che definisce la modalità del form (login o registrazione)
type Mode = 'login' | 'register';

/**
 * Interfaccia per le credenziali utente
 */
interface Credentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

/**
 * Interfaccia del ViewModel per la gestione del form di login/registrazione.
 * Espone stato, errori e funzioni per gestire l'interazione utente.
 */
export interface LoginViewModel {
  mode: Mode;
  isSubmitting: boolean;

  credentials: Credentials;

  emailError: string;
  passwordError: string;
  nameError: string;
  confirmPasswordError: string;
  formError: string;

  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;

  switchToLogin: () => void;
  switchToRegister: () => void;
}

/**
 * Funzione helper per creare credenziali vuote iniziali
 */
const initialCredentials = (): Credentials => ({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
});

/**
 * Hook personalizzato che implementa la logica di business per login e registrazione.
 * Gestisce validazione, chiamate simulate al backend e gestione degli errori.
 * 
 * @param initialMode - Modalità iniziale del form ('login' o 'register')
 * @param onSuccess - Callback eseguito al successo dell'operazione
 * @param onLoginSuccess - Callback con messaggio di successo
 * @param onError - Callback per gestire gli errori
 * @returns Oggetto LoginViewModel con stato e funzioni
 */
export const useLoginViewModel = (
  initialMode: Mode = 'login',
  onSuccess?: () => void,
  onLoginSuccess?: (message: string) => void,
  onError?: (message: string) => void
): LoginViewModel => {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [credentials, setCredentials] = useState<Credentials>(initialCredentials());
  const { login } = useAuth();

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [nameError, setNameError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [formError, setFormError] = useState('');

  /**
   * Resetta tutti gli errori di validazione del form
   */
  const resetErrors = useCallback(() => {
    setEmailError('');
    setPasswordError('');
    setNameError('');
    setConfirmPasswordError('');
    setFormError('');
  }, []);

  /**
   * Cambia modalità a login, resetta le password e gli errori
   */
  const switchToLogin = useCallback(() => {
    setMode('login');
    setCredentials(prev => ({ ...prev, password: '', confirmPassword: '' }));
    resetErrors();
  }, [resetErrors]);

  /**
   * Cambia modalità a registrazione e resetta gli errori
   */
  const switchToRegister = useCallback(() => {
    setMode('register');
    resetErrors();
  }, [resetErrors]);

  /**
   * Gestisce i cambiamenti negli input del form.
   * Aggiorna le credenziali e resetta l'errore specifico del campo modificato.
   */
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));

    // reset specific error on input
    if (name === 'email') setEmailError('');
    if (name === 'password') setPasswordError('');
    if (name === 'confirmPassword') setConfirmPasswordError('');
    if (name === 'name') setNameError('');
    setFormError('');
  }, []);

  /**
   * Simula una chiamata di login al backend.
   * In produzione, sostituire con fetch/axios verso API reale.
   * 
   * @param email - Email dell'utente
   * @param password - Password dell'utente
   * @throws Error se le credenziali sono errate
   */
  const fakeLogin = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 600));
    // Simula un errore di credenziali non valide
    if (email === 'fail@login.com' || password === 'wrongpass') {
      throw new Error('Email o password errate.');
    }
    // Esempio: accetta qualsiasi altra email/password valida
    return { ok: true, token: 'fake-token' };
  };

  /**
   * Simula una chiamata di registrazione al backend.
   * Valida password e controlla email già esistenti.
   * 
   * @param _name - Nome dell'utente
   * @param email - Email dell'utente
   * @param password - Password dell'utente
   * @throws Error se la validazione fallisce
   */
  const fakeRegister = async (_name: string, email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 700));

    if (password.length < 6) {
      throw new Error('La password deve essere di almeno 6 caratteri.');
    }
    if (email.includes('taken')) {
      throw new Error('Email già registrata');
    }
    return { ok: true, userId: 'fake-user-id' };
  };

  /**
   * Gestisce il submit del form (login o registrazione).
   * Esegue validazioni client-side, chiama il backend simulato,
   * aggiorna lo stato di autenticazione e notifica il risultato.
   * 
   * Validazioni:
   * - Email valida (contiene @)
   * - Password minimo 6 caratteri
   * - Nome minimo 2 caratteri (solo registrazione)
   * - Password e conferma password corrispondenti (solo registrazione)
   */
  const handleSubmit = useCallback(async () => {
    resetErrors();

    const { name, email, password, confirmPassword } = credentials;
    let valid = true;

    // Validazioni base (lato client)
    if (!email || !email.includes('@')) {
      setEmailError("Inserisci un'email valida.");
      valid = false;
    }

    if (!password || password.length < 6) {
      setPasswordError('La password deve essere di almeno 6 caratteri.');
      valid = false;
    }

    if (mode === 'register') {
      if (!name || name.trim().length < 2) {
        setNameError('Inserisci il tuo nome (min 2 caratteri).');
        valid = false;
      }
      if (password !== confirmPassword) {
        setConfirmPasswordError('Le password non corrispondono.');
        valid = false;
      }
    }

    if (!valid) return;

    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        // Esegue login, crea oggetto utente e aggiorna contesto auth
        await fakeLogin(email, password);
        const userData = { id: 'user-1', name: credentials.name || email.split('@')[0], email };
        login(userData);
        if (onLoginSuccess) onLoginSuccess('Login effettuato con successo!');
        if (onSuccess) onSuccess();
        // pulisci form (opzionale)
        setCredentials(prev => ({ ...prev, password: '' }));
      } else {
        // Esegue registrazione e resetta il form
        await fakeRegister(name, email, password);
        if (onLoginSuccess) onLoginSuccess('Registrazione completata con successo!');
        // dopo registrazione potresti automaticamente loggare/redirectare
        setCredentials(initialCredentials());
        setMode('login'); // opzionale: torniamo alla schermata di login
      }
    } catch (err: unknown) {
      // gestisci errori di rete / backend (mostra feedback chiaro)
      const message = err instanceof Error ? err.message : 'Si è verificato un errore.';
      if (onError) onError(message);
      setFormError(message);
    } finally {
      setIsSubmitting(false);
    }
  }, [credentials, mode, resetErrors, login, onSuccess]);

  return {
    mode,
    isSubmitting,
    credentials,

    emailError,
    passwordError,
    nameError,
    confirmPasswordError,
    formError,

    handleChange,
    handleSubmit,

    switchToLogin,
    switchToRegister,
  };
};