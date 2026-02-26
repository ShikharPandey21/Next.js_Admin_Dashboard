"use client"

import { useAuthStore } from "@/store/authStore"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function ProtectedRoute({ children }: any) {
  const { token } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!token && typeof window !== "undefined") {
      router.push("/login")
    }
  }, [token, router])

  if (!token) return null

  return children
}