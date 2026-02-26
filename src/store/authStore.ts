import { create } from "zustand"

interface AuthState {
  token: string | null
  user: any | null
  setAuth: (token: string, user: any) => void
  logout: () => void
  loadAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,

  setAuth: (token, user) => {
    localStorage.setItem("token", token)
    set({ token, user })
  },

  logout: () => {
    localStorage.removeItem("token")
    set({ token: null, user: null })
  },

  loadAuth: () => {
    const token = localStorage.getItem("token")
    if (token) {
      set({ token })
    }
  }
}))