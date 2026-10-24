import { create } from 'zustand'

const useToastStore = create(set => ({
  toast: { message: null, type: null },
  actions: {
    setNotification: (message, type) => {
      set({ toast: { message, type } })
      setTimeout(() => set({ toast: { message: null, type: null } }), 5000)
    }
  }
}))

export const useToast = () => useToastStore(state => state.toast)

export const useShowNotification = () =>
  useToastStore(state => state.actions.setNotification)
