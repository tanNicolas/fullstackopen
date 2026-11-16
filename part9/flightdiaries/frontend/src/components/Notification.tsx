import type { NotificationType } from '../types';

interface NotificationProps {
  notification: NotificationType;
}

const Notification = ({ notification }: NotificationProps) => {
  if (!notification) return null;
  if (notification.type === 'error') {
    return (
      <div style={{ color: 'red', whiteSpace: 'pre-line' }}>
        {notification.message}
      </div>
    );
  }
};

export default Notification;
