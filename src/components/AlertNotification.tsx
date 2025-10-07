import { useEffect } from 'react';
import './AlertNotification.css';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface AlertNotificationProps {
    message: string;
    type: NotificationType;
    duration?: number;
    onClose: () => void;
}

export default function AlertNotification({ message, type, duration = 4000, onClose }: AlertNotificationProps) {
    // Auto-chiusura dopo duration ms
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const getTypeClass = () => {
        switch (type) {
            case 'success':
                return 'is-success';
            case 'error':
                return 'is-danger';
            case 'warning':
                return 'is-warning';
            case 'info':
                return 'is-info';
            default:
                return 'is-info';
        }
    };

    return (
        <div className={`notification alert-notification ${getTypeClass()}`}>
            <button className="delete" onClick={onClose}></button>
            {message}
        </div>
    );
}
