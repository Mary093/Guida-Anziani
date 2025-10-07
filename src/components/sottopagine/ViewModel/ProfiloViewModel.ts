import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";

export type UserProfile = {
  id?: string;
  nome?: string;
  cognome?: string;
  email?: string;
  telefono?: string;
  indirizzo?: string;
  citta?: string;
  cap?: string;
  provincia?: string;
  dataNascita?: string; // ISO YYYY-MM-DD
  codiceFiscale?: string;
  avatarBase64?: string; // optional: base64 data URL
};

type Options = {
  apiBaseUrl?: string; // es. "https://api.miosito.it"
  getAuthHeader?: () => { Authorization: string } | null; // se usi token
  initialProfile?: UserProfile | null; // profilo già disponibile
};

export function useProfileViewModel(options?: Options) {
  const { apiBaseUrl, getAuthHeader, initialProfile } = options || {};
  const storageKey = useMemo(() => "profile_local_v1", []);

  const [profile, setProfile] = useState<UserProfile | null>(initialProfile ?? null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Carica profilo: preferisci API, fallback a localStorage
  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (apiBaseUrl) {
        const headers = getAuthHeader ? (getAuthHeader() || undefined) : undefined;
        const res = await axios.get<UserProfile>(
          `${apiBaseUrl}/profile`,
          headers ? { headers } : undefined
        );
        setProfile(res.data);
      } else {
        const raw = localStorage.getItem(storageKey);
        if (raw) setProfile(JSON.parse(raw));
      }
    } catch (e: unknown) {
      console.warn("Errore caricamento profilo:", e);
      // fallback locale
      const raw = localStorage.getItem(storageKey);
      if (raw) setProfile(JSON.parse(raw));
      setError("Impossibile caricare il profilo dal server; caricamento locale.");
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl, getAuthHeader, storageKey]);

  useEffect(() => {
    if (!profile) loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validate = useCallback((p: UserProfile) => {
    const errs: Record<string, string> = {};
    if (!p.nome || p.nome.trim().length < 2) errs.nome = "Inserisci il nome (min 2 caratteri).";
    if (!p.cognome || p.cognome.trim().length < 2) errs.cognome = "Inserisci il cognome (min 2 caratteri).";
    if (!p.email || !/^\S+@\S+\.\S+$/.test(p.email)) errs.email = "Inserisci una email valida.";
    // codice fiscale opzionale ma se presente semplicistica validazione lunghezza
    if (p.codiceFiscale && p.codiceFiscale.length < 10) errs.codiceFiscale = "Codice fiscale troppo corto.";
    return errs;
  }, []);

  const updateField = useCallback((key: keyof UserProfile, value: UserProfile[keyof UserProfile]) => {
    setProfile(prev => ({ ...(prev ?? {}), [key]: value }));
  }, []);

  const saveProfile = useCallback(async (p?: UserProfile) => {
    const toSave = p ?? profile ?? {};
    setValidationErrors({});
    setError(null);
    setSuccessMessage(null);

    const errs = validate(toSave);
    if (Object.keys(errs).length > 0) {
      setValidationErrors(errs);
      return { ok: false, errors: errs };
    }

    setSaving(true);
    try {
      if (apiBaseUrl) {
        const headers = getAuthHeader ? (getAuthHeader() || undefined) : undefined;
        await axios.put(
          `${apiBaseUrl}/profile`,
          toSave,
          headers ? { headers } : undefined
        );
        setSuccessMessage("Profilo aggiornato correttamente.");
      } else {
        // fallback locale
        localStorage.setItem(storageKey, JSON.stringify(toSave));
        setSuccessMessage("Profilo salvato in locale (demo).");
      }
      setProfile(toSave);
      return { ok: true };
    } catch (e: unknown) {
      console.error("Errore salvataggio profilo:", e);
      setError("Impossibile salvare il profilo.");
      return { ok: false, error: e };
    } finally {
      setSaving(false);
      setTimeout(() => setSuccessMessage(null), 3000);
    }
  }, [apiBaseUrl, getAuthHeader, profile, storageKey, validate]);

  const uploadAvatarFromFile = useCallback((file: File) => {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string; // base64 data url
        updateField("avatarBase64", result);
        resolve(result);
      };
      reader.onerror = (err: ProgressEvent<FileReader>) => reject(err);
      reader.readAsDataURL(file);
    });
  }, [updateField]);

  const logoutLocal = useCallback(() => {
    // utile per demo -> elimina storage locale
    localStorage.removeItem(storageKey);
    setProfile(null);
  }, [storageKey]);

  return {
    profile,
    loading,
    saving,
    error,
    successMessage,
    validationErrors,
    loadProfile,
    updateField,
    saveProfile,
    uploadAvatarFromFile,
    logoutLocal,
  };
}
