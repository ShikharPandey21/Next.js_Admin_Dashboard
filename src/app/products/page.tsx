"use client"

import ProductCard from "@/components/ProductCard"
import ProtectedRoute from "@/components/ProtectedRoute"
import {Product} from "@/types/product"




import {
  Container,
  Typography,
  TextField,
  Grid,
  Pagination,
  CircularProgress,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material"

import { useEffect, useState, useCallback } from "react"
import { useProductStore } from "@/store/productStore"

export default function ProductsPage() {
  const {
    products,
    total,
    loading,
    error,
    categories,
    fetchProducts,
    searchProducts,
    filterByCategory,
    fetchCategories,
  } = useProductStore()

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")

  useEffect(() => {
    console.log("products", products, "total", total, "loading", loading)
  }, [products, total, loading])

  const limit = 10

  useEffect(() => {
  fetchCategories()
}, [fetchCategories])

  useEffect(() => {
    const skip = (page - 1) * limit
    fetchProducts(limit, skip)
  }, [page, fetchProducts])

  const handleSearch = useCallback(() => {
    if (search.trim() === "") {
      fetchProducts(limit, 0)
    } else {
      searchProducts(search)
    }
  }, [search, fetchProducts, searchProducts])

  const handleCategoryChange = useCallback(
    (value: string) => {
      setCategory(value)
      if (value === "") {
        fetchProducts(limit, 0)
      } else {
        filterByCategory(value)
      }
    },
    [fetchProducts, filterByCategory]
  )

  return (
    <ProtectedRoute>
    <Container>
      <Box mt={6}>
        <Typography variant="h4" gutterBottom>
          Products
        </Typography>

        <TextField
          label="Search Products"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          sx={{ mb: 3 }}
        />

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {categories.map((cat : any) => (
              <MenuItem key={cat.slug} value={cat.slug}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {error && (
          <Typography color="error" align="center" mt={3}>
            {error}
          </Typography>
        )}

        {loading ? (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
            <CircularProgress />
        </Box>
            ) : products.length === 0 ? (
            <Typography align="center" mt={4}>
            No products found.
            </Typography>
        ) : (
    <>
        <Grid container spacing={3}>
        {products.map((product: Product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
              <ProductCard product={product} />
            </Grid>
            ))}
        </Grid>

            <Box mt={4} display="flex" justifyContent="center">
              <Pagination
                count={Math.ceil(total / limit)}
                page={page}
                onChange={(_, value) => setPage(value)}
                disabled={loading}
              />
            </Box>
          </>
        )}
      </Box>
    </Container>
    </ProtectedRoute>
  )
}