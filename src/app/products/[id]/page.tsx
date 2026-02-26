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
  Grid,
} from "@mui/material"
import { useParams, useRouter } from "next/navigation"

export default function SingleProductPage() {
  const { id } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`https://dummyjson.com/products/${id}`)
      const data = await res.json()
      setProduct(data)
      setLoading(false)
    }

    if (id) fetchProduct()
  }, [id])

  if (loading) return <CircularProgress />

  return (
    <ProtectedRoute>
    <Container>
      <Box mt={6}>
        <Button onClick={() => router.push("/products")} sx={{ mb: 2 }}>
          ← Back to Products
        </Button>

        <Paper sx={{ p: 4 }}>
          <Grid container spacing={4}>
            {/* Image Section */}
            <Grid size={{ xs: 12, md: 6 }}>
              <img
                src={product.images[selectedImage]}
                alt={product.title}
                style={{ width: "100%", borderRadius: "8px" }}
              />

              <Box mt={2} display="flex" gap={1} flexWrap="wrap">
                {product.images.map((img: string, index: number) => (
                  <img
                    key={index}
                    src={img}
                    alt="thumb"
                    onClick={() => setSelectedImage(index)}
                    style={{
                      width: 60,
                      height: 60,
                      objectFit: "cover",
                      cursor: "pointer",
                      border:
                        selectedImage === index
                          ? "2px solid #1976d2"
                          : "1px solid gray",
                      borderRadius: 4,
                    }}
                  />
                ))}
              </Box>
            </Grid>

            {/* Details Section */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h4" gutterBottom>
                {product.title}
              </Typography>

              <Typography variant="h6" color="primary">
                ₹ {product.price}
              </Typography>

              <Typography mt={2}>
                {product.description}
              </Typography>

              <Typography mt={2}>
                Category: {product.category}
              </Typography>

              <Typography>
                Rating: {product.rating}
              </Typography>

              <Typography>
                Stock: {product.stock}
              </Typography>

              <Typography>
                Brand: {product.brand}
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Container>
    </ProtectedRoute>
  )
}