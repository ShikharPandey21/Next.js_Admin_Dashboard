"use client"

import ProtectedRoute from "@/components/ProtectedRoute"
import { useEffect, useState } from "react"
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  CircularProgress,
} from "@mui/material"
import { useParams, useRouter } from "next/navigation"

export default function SingleUserPage() {
  const { id } = useParams()
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(`https://dummyjson.com/users/${id}`)
      const data = await res.json()
      setUser(data)
      setLoading(false)
    }

    if (id) fetchUser()
  }, [id])

  if (loading) return <CircularProgress />

  return (
    <ProtectedRoute>
    <Container>
      <Box mt={6}>
        <Button onClick={() => router.push("/users")} sx={{ mb: 2 }}>
          ← Back to Users
        </Button>

        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            {user.firstName} {user.lastName}
          </Typography>

          <Typography>Email: {user.email}</Typography>
          <Typography>Phone: {user.phone}</Typography>
          <Typography>Gender: {user.gender}</Typography>
          <Typography>Username: {user.username}</Typography>
          <Typography>Birth Date: {user.birthDate}</Typography>
          <Typography>Address: {user.address?.address}</Typography>
          <Typography>Company: {user.company?.name}</Typography>
        </Paper>
      </Box>
    </Container>
    </ProtectedRoute>
  )
}