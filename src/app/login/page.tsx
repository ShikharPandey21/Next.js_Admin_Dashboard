"use client"


import { useState } from "react"
import { TextField, Button, Container, Typography, Box } from "@mui/material"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/authStore"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()
  const setAuth = useAuthStore((state) => state.setAuth)

  const handleLogin = async () => {
  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
        expiresInMins: 60,
      }),
    })

    if (!res.ok) {
      throw new Error("Login failed")
    }

    const data = await res.json()

    setAuth(data.accessToken, data)
    router.push("/dashboard")
  } catch (error) {
    console.error(error)
    alert("Invalid credentials")
  }
}

  return (
    <Container maxWidth="sm">
      <Box mt={10} display="flex" flexDirection="column" gap={3}>
        <Typography variant="h4">Admin Login</Typography>

        <TextField
          label="Username"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button variant="contained" onClick={handleLogin}>
          Login
        </Button>
      </Box>
    </Container>
  )
}