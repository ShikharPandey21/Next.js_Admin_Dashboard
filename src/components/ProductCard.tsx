"use client"

import { Card, CardMedia, CardContent, CardActions, Typography, Button } from "@mui/material"
import { memo } from "react"
import { useRouter } from "next/navigation"

interface ProductCardProps {
  product: any
}

function ProductCardComponent({ product }: ProductCardProps) {
  const router = useRouter()

  return (
    <Card
      sx={{ cursor: "pointer", height: "100%" }}
      onClick={() => router.push(`/products/${product.id}`)}
    >
      <CardMedia
        component="img"
        height="200"
        image={product.thumbnail}
        alt={product.title}
      />

      <CardContent>
        <Typography variant="h6">
          {product.title}
        </Typography>

        <Typography>
          ₹ {product.price}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {product.category}
        </Typography>

        <Typography variant="body2">
          Rating: {product.rating}
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small">View Details</Button>
      </CardActions>
    </Card>
  )
}

export default memo(ProductCardComponent)