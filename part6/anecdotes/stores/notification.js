import { create } from 'zustand'

const useNotificationStore = create(set => ({
  notification: { visible: false, message: null },

  actions: {
    change: ({ visible, message }) => {
      set(() => ({ visible, message }))
    }
  }
}))

export const useNotification = () =>
  useNotificationStore(state => state.notification)
export const useNotificationActions = () =>
  useNotificationStore(state => state.actions)
