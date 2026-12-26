"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff } from "lucide-react"
import { Loader2 } from "lucide-react"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    cin: "",
    motDePasse: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (data.success) {
        // Stocker les informations utilisateur
        localStorage.setItem("user", JSON.stringify(data.user))
        localStorage.setItem("userType", data.type)

        // Rediriger selon le type d'utilisateur
        if (data.type === "ADMIN") {
          router.push("/admin/dashboard")
        } else {
          router.push("/client/dashboard")
        }
      } else {
        setError(data.message || "Erreur de connexion")
      }
    } catch (error) {
      setError("Erreur de connexion au serveur")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center p-4 relative overflow-hidden">
      {/* Arrière-plan animé */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 -z-20" />
      <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-[100px] animate-blob -z-10" />
      <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-[100px] animate-blob animation-delay-2000 -z-10" />
      <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[40%] bg-indigo-400/20 dark:bg-indigo-600/20 rounded-full blur-[100px] animate-blob animation-delay-4000 -z-10" />

      <div className="w-full max-w-md mx-auto relative z-10 animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-3 group">
            <div className="w-16 h-16 bg-white rounded-2xl p-1 shadow-lg group-hover:scale-110 transition-transform duration-300 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              <img src="/logo.png" alt="Services Sociaux Logo" className="w-full h-full object-contain relative z-10" />
            </div>
          </Link>
        </div>

        <Card className="glass-card border-0 shadow-2xl overflow-hidden">
          <div className="h-2 w-full gradient-bg" />
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-bold font-[family-name:var(--font-outfit)]">Bienvenue</CardTitle>
            <CardDescription className="text-gray-500 text-base mt-2">Connectez-vous à votre compte pour accéder à nos services</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert className="mb-4 border-red-200 bg-red-50">
                <AlertDescription className="text-red-600">{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="cin" className="text-gray-700 dark:text-gray-300 font-medium">CIN (Carte d'identité nationale)</Label>
                <Input
                  id="cin"
                  name="cin"
                  type="text"
                  value={formData.cin}
                  onChange={handleChange}
                  placeholder="Entrez votre CIN"
                  required
                  className="h-12 bg-white/50 dark:bg-slate-800/50 focus:ring-primary focus:border-primary transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motDePasse" className="text-gray-700 dark:text-gray-300 font-medium">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="motDePasse"
                    name="motDePasse"
                    type={showPassword ? "text" : "password"}
                    value={formData.motDePasse}
                    onChange={handleChange}
                    placeholder="Entrez votre mot de passe"
                    required
                    className="h-12 pr-10 bg-white/50 dark:bg-slate-800/50 focus:ring-primary focus:border-primary transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full h-12 text-base font-semibold gradient-bg border-0 hover:opacity-90 shadow-lg glow-shadow btn-shimmer mt-2" disabled={loading}>
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                {loading ? "Connexion..." : "Se connecter"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Vous n'avez pas de compte ?{" "}
                <Link href="/auth/register" className="text-blue-600 hover:underline font-medium">
                  Créer un compte
                </Link>
              </p>
            </div>

            <div className="mt-4 text-center">
              <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
                ← Retour à l'accueil
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
