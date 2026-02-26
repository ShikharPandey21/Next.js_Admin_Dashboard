import { create } from "zustand"

interface UserState {
  users: any[]
  total: number
  loading: boolean
  fetchUsers: (limit: number, skip: number) => Promise<void>
  searchUsers: (query: string) => Promise<void>
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  total: 0,
  loading: false,

  fetchUsers: async (limit, skip) => {
  const key = `users-${limit}-${skip}`
  const cached = sessionStorage.getItem(key)

  if (cached) {
    set(JSON.parse(cached))
    return
  }

  set({ loading: true })

  const res = await fetch(
    `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
  )
  const data = await res.json()

  const payload = {
    users: data.users,
    total: data.total,
    loading: false,
  }

  sessionStorage.setItem(key, JSON.stringify(payload))
  set(payload)
} ,

  searchUsers: async (query) => {
    set({ loading: true })

    const res = await fetch(
      `https://dummyjson.com/users/search?q=${query}`
    )
    const data = await res.json()

    set({
      users: data.users,
      total: data.total,
      loading: false,
    })
  },
}))