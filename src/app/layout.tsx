import { CssBaseline } from "@mui/material"
import { ReactNode } from "react"
import Navbar from '@/components/Navbar'
import AuthInitializer from "@/components/AuthInitializer"

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CssBaseline />
        <AuthInitializer />
        <Navbar />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
        {children}
        </div>
      </body>
    </html>
  )
}