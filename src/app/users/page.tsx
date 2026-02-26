"use client"
import ProtectedRoute from "@/components/ProtectedRoute"
import {User} from "@/types/user"

import {
  Container,
  Typography,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Pagination,
  CircularProgress,
  Box,
} from "@mui/material"

import { useEffect, useState, useCallback } from "react"
import { useUserStore } from "@/store/userStore"
import { useRouter } from "next/navigation"

export default function UsersPage() {
  const { users, total, loading, fetchUsers, searchUsers } = useUserStore()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const router = useRouter()

  const limit = 10

  useEffect(() => {
    const skip = (page - 1) * limit
    fetchUsers(limit, skip)
  }, [page, fetchUsers])

  const handleSearch = useCallback(() => {
    if (search.trim() === "") {
      fetchUsers(limit, 0)
    } else {
      searchUsers(search)
    }
  }, [search, fetchUsers, searchUsers])

  return (
    <ProtectedRoute>
    <Container>
      <Box mt={6}>
        <Typography variant="h4" gutterBottom>
          Users
        </Typography>

        <TextField
          label="Search Users"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          sx={{ mb: 3 }}
        />

        {loading ? (
  <Box display="flex" justifyContent="center" mt={4} alignItems="center" minHeight="200px">
    <CircularProgress />
  </Box>
) : users.length === 0 ? (
  <Typography align="center" mt={4}>
    No users found.
  </Typography>
) : (
          <>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Gender</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Company</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {users.map((user: User) => (
                    <TableRow
                      key={user.id}
                      hover
                      sx={{ cursor: "pointer" }}
                      onClick={() => router.push(`/users/${user.id}`)}
                    >
                      <TableCell>
                        {user.firstName} {user.lastName}
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.gender}</TableCell>
                      <TableCell>{user.phone}</TableCell>
                      <TableCell>{user.company?.name}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box mt={3} display="flex" justifyContent="center">
              <Pagination
                count={Math.ceil(total / limit)}
                page={page}
                onChange={(_, value) => setPage(value)}
              />
            </Box>
          </>
        )}
      </Box>
    </Container>
    </ProtectedRoute>
  )
}