import { create } from 'zustand'
import persistentUserService from '../services/persistentUser'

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

const useBlogStore = create(set => ({
  blogs: [],
  actions: {
    setBlogs: blogs => set({ blogs })
  }
}))

export const useBlogs = () => useBlogStore(state => state.blogs)

export const useSetBlogs = () => useBlogStore(state => state.actions.setBlogs)

const loggedUserJSON = persistentUserService.getUser()
const initialUser = loggedUserJSON ? JSON.parse(loggedUserJSON) : null

const useUserStore = create(set => ({
  user: initialUser,
  actions: {
    setUser: user => set({ user })
  }
}))

export const useUser = () => useUserStore(state => state.user)

export const useSetUser = () => useUserStore(state => state.actions.setUser)

const useUsersStore = create(set => ({
  users: [],
  actions: {
    setUsers: users => set({ users })
  }
}))

export const useUsers = () => useUsersStore(state => state.users)

export const useSetUsers = () => useUsersStore(state => state.actions.setUsers)
