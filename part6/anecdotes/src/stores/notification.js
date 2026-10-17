import { create } from 'zustand'

const notificationTimeout = 5000
const useNotificationStore = create(set => ({
  notification: { visible: false, message: null },

  actions: {
    show: message => {
      set(() => ({ notification: { visible: true, message } }))
      setTimeout(
        () => set(() => ({ notification: { visible: false, message: null } })),
        notificationTimeout
      )
    }
  }
}))

export const useNotification = () =>
  useNotificationStore(state => state.notification)
export const useNotificationActions = () =>
  useNotificationStore(state => state.actions)
