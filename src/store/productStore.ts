import { create } from "zustand"

interface ProductState {
  products: any[]
  total: number
  loading: boolean
  categories: string[]
  fetchCategories: () => Promise<void>
  fetchProducts: (limit: number, skip: number) => Promise<void>
  searchProducts: (query: string) => Promise<void>
  filterByCategory: (category: string) => Promise<void>
  error: string |null
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  total: 0,
  loading: false,
  categories : [],
  error: null,

  fetchCategories: async () => {
    const res = await fetch("https://dummyjson.com/products/categories")
    const data = await res.json()
    set({ categories: data })
  },

  fetchProducts: async (limit, skip) => {
    try{
    set({ loading: true, error:null })
    const res = await fetch(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    )
    if (!res.ok) throw new Error("Failed to fetch products")
    const data = await res.json()
    set({ products: data.products, total: data.total, loading: false })
  }catch (err:any){
    set({ loading: false, error: err.message })
  }
  },

  searchProducts: async (query) => {
    set({ loading: true })
    const res = await fetch(
      `https://dummyjson.com/products/search?q=${query}`
    )
    const data = await res.json()
    set({ products: data.products, total: data.total, loading: false })
  },

  filterByCategory: async (category) => {
    set({ loading: true })
    const res = await fetch(
      `https://dummyjson.com/products/category/${category}`
    )
    const data = await res.json()
    set({ products: data.products, total: data.total, loading: false })
  },
}))