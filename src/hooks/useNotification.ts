import { useState, useCallback } from 'react';
import type { NotificationType } from '../components/AlertNotification';

/**
 * Interfaccia per lo stato di una singola notifica
 */
interface NotificationState {
    id: number;
    message: string;
    type: NotificationType;
}

// Contatore globale per generare ID univoci per le notifiche
let notificationId = 0;

/**
 * Hook personalizzato per gestire le notifiche toast nell'applicazione.
 * Fornisce funzioni helper per mostrare notifiche di diversi tipi (success, error, warning, info).
 * Le notifiche vengono automaticamente rimosse dopo un timeout.
 * 
 * @returns Oggetto con array notifications e funzioni per gestirle
 * 
 * @example
 * const { success, error, notifications } = useNotification();
 * 
 * // Mostra notifica di successo
 * success('Operazione completata!');
 * 
 * // Mostra notifica di errore
 * error('Si è verificato un errore');
 */
export function useNotification() {
    const [notifications, setNotifications] = useState<NotificationState[]>([]);

    /**
     * Mostra una notifica generica con tipo personalizzabile
     * @param message - Testo da visualizzare nella notifica
     * @param type - Tipo di notifica (success, error, warning, info)
     */
    const showNotification = useCallback((message: string, type: NotificationType = 'info') => {
        const id = notificationId++;
        setNotifications(prev => [...prev, { id, message, type }]);
    }, []);

    /**
     * Mostra una notifica di successo (verde)
     */
    const success = useCallback((message: string) => showNotification(message, 'success'), [showNotification]);

    /**
     * Mostra una notifica di errore (rossa)
     */
    const error = useCallback((message: string) => showNotification(message, 'error'), [showNotification]);

    /**
     * Mostra una notifica di avviso (arancione)
     */
    const warning = useCallback((message: string) => showNotification(message, 'warning'), [showNotification]);

    /**
     * Mostra una notifica informativa (blu)
     */
    const info = useCallback((message: string) => showNotification(message, 'info'), [showNotification]);

    /**
     * Rimuove una notifica specifica dall'array
     * @param id - ID univoco della notifica da rimuovere
     */
    const removeNotification = useCallback((id: number) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    return {
        notifications,
        showNotification,
        success,
        error,
        warning,
        info,
        removeNotification,
    };
}
