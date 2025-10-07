import AlertNotification from './AlertNotification';
import type { NotificationType } from './AlertNotification';

interface NotificationItem {
    id: number;
    message: string;
    type: NotificationType;
}

interface AlertNotificationContainerProps {
    notifications: NotificationItem[];
    onRemove: (id: number) => void;
}

export default function AlertNotificationContainer({ notifications, onRemove }: AlertNotificationContainerProps) {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            right: 0,
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '20px'
        }}>
            {notifications.map(notification => (
                <AlertNotification
                    key={notification.id}
                    message={notification.message}
                    type={notification.type}
                    onClose={() => onRemove(notification.id)}
                />
            ))}
        </div>
    );
}
