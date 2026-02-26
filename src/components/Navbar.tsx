"use client"

import { AppBar, Toolbar, Button, Box } from "@mui/material"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/authStore"
import { useEffect, useState } from "react"

export default function Navbar() {

  const logout = useAuthStore((state) => state.logout)
  const router = useRouter()
  const token = useAuthStore((state) => state.token)
  const loadAuth = useAuthStore((state) => state.loadAuth)

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    loadAuth()
    setMounted(true)
  }, [loadAuth])

  if (!mounted) return null
  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          <Button color="inherit" onClick={() => router.push("/dashboard")}>
            Dashboard
          </Button>
          <Button color="inherit" onClick={() => router.push("/users")}>
            Users
          </Button>
          <Button color="inherit" onClick={() => router.push("/products")}>
            Products
          </Button>
          <Button color="inherit" onClick={() => {logout() ; router.push("/login")}}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}