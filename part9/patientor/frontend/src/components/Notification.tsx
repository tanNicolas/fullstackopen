import type { NotificationType } from '../types';
import { Alert } from '@mui/material';

interface NotificationProps {
  notification: NotificationType;
}

const Notification = ({ notification }: NotificationProps) => {
  if (!notification) return null;
  if (notification.type === 'error') {
    return (
      <Alert severity="error" sx={{ mb: 2, whiteSpace: 'pre-line' }}>
        {notification.message}
      </Alert>
    );
  }
};

export default Notification;
