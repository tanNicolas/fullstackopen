import { create } from 'zustand'

const useNotificationStore = create(set => ({
  notification: { visible: false, message: null },

  actions: {
    show: message => {
      set(() => ({ notification: { visible: true, message } }))
      setTimeout(
        () => set(() => ({ notification: { visible: false, message: null } })),
        3000
      )
    }
  }
}))

export const useNotification = () =>
  useNotificationStore(state => state.notification)
export const useNotificationActions = () =>
  useNotificationStore(state => state.actions)
