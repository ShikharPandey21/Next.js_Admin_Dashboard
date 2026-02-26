"use client"

import ProtectedRoute from "@/components/ProtectedRoute"

import { Typography, Container, Box, Button } from "@mui/material"
import { useAuthStore } from "@/store/authStore"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Dashboard() {
  const { token, logout } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!token) {
      router.push("/login")
    }
  }, [token, router])

  return (
    <ProtectedRoute>
    <Container>
      <Box mt={10}>
        <Typography variant="h4">Dashboard</Typography>
        <Typography mt={2}>You are logged in.</Typography>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => {
            logout()
            router.push("/login")
          }}
        >
          Logout
        </Button>
      </Box>
    </Container>
    </ProtectedRoute>
  )
}