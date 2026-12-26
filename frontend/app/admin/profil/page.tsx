"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { User, Phone, CreditCard, LogOut, Edit, Save, X } from "lucide-react"
import AdminNavbar from "../components/AdminNavbar"

export default function AdminProfilPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    cin: "",
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userType = localStorage.getItem("userType")

    if (!userData || userType !== "ADMIN") {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    setFormData({
      nom: parsedUser.nom,
      prenom: parsedUser.prenom,
      telephone: parsedUser.telephone,
      cin: parsedUser.cin,
    })
    setLoading(false)
  }, [router])

  const handleEdit = () => {
    setEditing(true)
    setError("")
    setSuccess("")
  }

  const handleCancel = () => {
    setEditing(false)
    setFormData({
      nom: user.nom,
      prenom: user.prenom,
      telephone: user.telephone,
      cin: user.cin,
    })
    setError("")
  }

  const handleSave = async () => {
    setLoading(true)
    setError("")

    try {
      const response = await fetch(`http://localhost:8080/api/admin/${user.id}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const updatedUser = await response.json()
        setUser(updatedUser)
        localStorage.setItem("user", JSON.stringify(updatedUser))
        setSuccess("Profil mis à jour avec succès!")
        setEditing(false)
      } else {
        const errorData = await response.json()
        setError(errorData.message || "Erreur lors de la mise à jour")
      }
    } catch (error) {
      setError("Erreur de connexion au serveur")
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("userType")
    router.push("/")
  }

  if (loading && !user) {
    return <div>Chargement...</div>
  }

  if (!user) {
    return <div>Utilisateur non trouvé</div>
  }

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950">
      <div className="fixed inset-0 bg-grid-pattern opacity-5 -z-10" />
      <AdminNavbar />

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="max-w-4xl mx-auto">
          {/* En-tête */}
          <div className="mb-10 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-2">
              Mon profil administrateur
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Consultez et modifiez vos informations personnelles</p>
          </div>

          {/* Messages */}
          {success && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <AlertDescription className="text-green-600">{success}</AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert className="mb-6 border-red-200 bg-red-50">
              <AlertDescription className="text-red-600">{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Informations principales */}
            <div className="lg:col-span-2">
              <Card className="glass-card border-0 shadow-xl overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="h-2 w-full gradient-bg" />
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center">
                        <User className="w-5 h-5 mr-2" />
                        Informations personnelles
                      </CardTitle>
                      <CardDescription>Vos informations d'identification</CardDescription>
                    </div>
                    {!editing && (
                      <Button variant="outline" onClick={handleEdit} className="flex items-center hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        <Edit className="w-4 h-4 mr-2" />
                        Modifier
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                  {editing ? (
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="nom" className="font-medium">Nom</Label>
                          <Input
                            id="nom"
                            value={formData.nom}
                            onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                            placeholder="Votre nom"
                            className="h-11 bg-white/50 dark:bg-slate-800/50"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="prenom" className="font-medium">Prénom</Label>
                          <Input
                            id="prenom"
                            value={formData.prenom}
                            onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                            placeholder="Votre prénom"
                            className="h-11 bg-white/50 dark:bg-slate-800/50"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cin" className="font-medium">CIN</Label>
                          <Input
                            id="cin"
                            value={formData.cin}
                            onChange={(e) => setFormData({ ...formData, cin: e.target.value })}
                            placeholder="Votre CIN"
                            className="h-11 bg-white/50 dark:bg-slate-800/50"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="telephone" className="font-medium">Téléphone</Label>
                          <Input
                            id="telephone"
                            value={formData.telephone}
                            onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                            placeholder="Votre téléphone"
                            className="h-11 bg-white/50 dark:bg-slate-800/50"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end space-x-3 pt-4">
                        <Button variant="outline" onClick={handleCancel} className="flex items-center">
                          <X className="w-4 h-4 mr-2" />
                          Annuler
                        </Button>
                        <Button onClick={handleSave} disabled={loading} className="flex items-center gradient-bg border-0 hover:opacity-90 shadow-md">
                          <Save className="w-4 h-4 mr-2" />
                          {loading ? "Enregistrement..." : "Enregistrer les modifications"}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-4">
                      <div className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl">
                        <label className="text-sm font-medium text-gray-500 mb-1 block">Nom</label>
                        <p className="text-xl font-bold font-[family-name:var(--font-outfit)]">{user.nom}</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl">
                        <label className="text-sm font-medium text-gray-500 mb-1 block">Prénom</label>
                        <p className="text-xl font-bold font-[family-name:var(--font-outfit)]">{user.prenom}</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl">
                        <label className="text-sm font-medium text-gray-500 mb-1 block">CIN</label>
                        <p className="text-lg font-semibold flex items-center">
                          <CreditCard className="w-5 h-5 mr-2 text-primary" />
                          {user.cin}
                        </p>
                      </div>
                      <div className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl">
                        <label className="text-sm font-medium text-gray-500 mb-1 block">Téléphone</label>
                        <p className="text-lg font-semibold flex items-center">
                          <Phone className="w-5 h-5 mr-2 text-primary" />
                          {user.telephone}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Actions et informations */}
            <div className="space-y-6">
              <Card className="glass-card border-0 shadow-md animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="text-lg font-[family-name:var(--font-outfit)]">Actions rapides</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 pt-4">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 transition-colors"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Se déconnecter
                  </Button>
                </CardContent>
              </Card>

              {/* Informations système */}
              <Card className="glass-card border-0 shadow-md animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="text-lg font-[family-name:var(--font-outfit)]">Système</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
                      <span className="text-gray-500">Rôle:</span>
                      <span className="font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">Administrateur</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
                      <span className="text-gray-500">Statut:</span>
                      <span className="font-semibold flex items-center text-green-600">
                        <span className="w-2 h-2 rounded-full bg-green-500 mr-1.5 animate-pulse"></span>
                        En ligne
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Raccourcis */}
              <Card className="glass-card border-0 shadow-md animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="text-lg font-[family-name:var(--font-outfit)]">Navigation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 pt-4">
                  <Button
                    variant="ghost"
                    className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    onClick={() => router.push("/admin/dashboard")}
                  >
                    Tableau de bord
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    onClick={() => router.push("/admin/beneficiaires")}
                  >
                    Demandes en attente
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    onClick={() => router.push("/admin/evenements")}
                  >
                    Événements
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    onClick={() => router.push("/admin/appareillages")}
                  >
                    Appareillages
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
