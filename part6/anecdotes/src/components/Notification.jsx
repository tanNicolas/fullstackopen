import { useNotification, useNotificationActions } from '../stores/notification'

const Notification = () => {
  const notification = useNotification()

  if (!notification.visible) {
    return null
  }

  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 10
  }

  return (
    <div style={style} data-testid="notification">
      {notification.message}
    </div>
  )
}

export default Notification
