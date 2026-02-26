"use client"

import { CacheProvider } from "@emotion/react"
import createCache from "@emotion/cache"
import { useState } from "react"
import { ThemeProvider } from "@mui/material/styles"
import theme from "@/theme"

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const [cache] = useState(() =>
    createCache({ key: "mui", prepend: true })
  )

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </CacheProvider>
  )
}