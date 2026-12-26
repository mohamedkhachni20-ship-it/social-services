import type React from "react"
import type { Metadata } from "next"
import { Inter, Outfit } from "next/font/google"
import "./globals.css"
import ErrorBoundary from "./components/ErrorBoundary"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" })

export const metadata: Metadata = {
  title: "Services Sociaux - Plateforme de gestion des appareillages médicaux",
  description: "Plateforme dédiée à la gestion et à la demande d'appareillages médicaux pour les bénéficiaires",
  keywords: "services sociaux, appareillages médicaux, handicap, bénéficiaires, aide sociale",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${outfit.variable}`}>
      <body className={`${inter.className} min-h-screen bg-grid-pattern selection:bg-primary/30`}>
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
    </html>
  )
}
