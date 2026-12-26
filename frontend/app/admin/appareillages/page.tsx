"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Package, Plus, Edit, Trash2, Search, Filter } from "lucide-react"
import AdminNavbar from "../components/AdminNavbar"

export default function GestionAppareillagePage() {
  const [appareillages, setAppareillages] = useState([])
  const [filteredAppareillages, setFilteredAppareillages] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAppareillage, setEditingAppareillage] = useState<any>(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  const [formData, setFormData] = useState({
    type: "",
    description: "",
    quantite: "",
    fournisseur: "",
  })
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userType = localStorage.getItem("userType")

    if (!userData || userType !== "ADMIN") {
      router.push("/auth/login")
      return
    }

    fetchAppareillages()
  }, [router])

  useEffect(() => {
    filterAppareillages()
  }, [appareillages, searchTerm])

  const fetchAppareillages = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/appareillages")
      if (response.ok) {
        const data = await response.json()
        setAppareillages(data)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des appareillages:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterAppareillages = () => {
    let filtered = appareillages

    if (searchTerm) {
      filtered = filtered.filter(
        (appareillage: any) =>
          appareillage.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
          appareillage.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          appareillage.fournisseur.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredAppareillages(filtered)
  }

  const resetForm = () => {
    setFormData({
      type: "",
      description: "",
      quantite: "",
      fournisseur: "",
    })
    setImageFile(null)
    setEditingAppareillage(null)
    setError("")
    setSuccess("")
  }

  const openDialog = (appareillage?: any) => {
    if (appareillage) {
      setEditingAppareillage(appareillage)
      setFormData({
        type: appareillage.type,
        description: appareillage.description,
        quantite: appareillage.quantite.toString(),
        fournisseur: appareillage.fournisseur,
      })
    } else {
      resetForm()
    }
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    resetForm()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const formDataToSend = new FormData()

      const appareillageData = {
        ...formData,
        quantite: Number.parseInt(formData.quantite),
      }

      formDataToSend.append("appareillage", JSON.stringify(appareillageData))

      if (imageFile) {
        formDataToSend.append("image", imageFile)
      }

      let response
      if (editingAppareillage) {
        // Mise à jour
        if (imageFile) {
          response = await fetch(`http://localhost:8080/api/admin/appareillages/${editingAppareillage.id}/with-image`, {
            method: "PUT",
            body: formDataToSend,
          })
        } else {
          response = await fetch(`http://localhost:8080/api/admin/appareillages/${editingAppareillage.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(appareillageData),
          })
        }
      } else {
        // Création
        response = await fetch("http://localhost:8080/api/admin/appareillages-with-image", {
          method: "POST",
          body: formDataToSend,
        })
      }

      if (response.ok) {
        setSuccess(editingAppareillage ? "Appareillage mis à jour avec succès!" : "Appareillage créé avec succès!")
        closeDialog()
        fetchAppareillages()
      } else {
        const errorData = await response.json()
        setError(errorData.message || "Erreur lors de l'opération")
      }
    } catch (error) {
      setError("Erreur de connexion au serveur")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet appareillage ?")) {
      return
    }

    try {
      const response = await fetch(`http://localhost:8080/api/admin/appareillages/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setSuccess("Appareillage supprimé avec succès!")
        fetchAppareillages()
      } else {
        setError("Erreur lors de la suppression")
      }
    } catch (error) {
      setError("Erreur de connexion au serveur")
    }
  }

  const getStockBadge = (quantite: number) => {
    if (quantite === 0) {
      return (
        <Badge variant="secondary" className="bg-red-100 text-red-800">
          Rupture de stock
        </Badge>
      )
    } else if (quantite <= 5) {
      return (
        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
          Stock faible
        </Badge>
      )
    } else {
      return (
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          En stock
        </Badge>
      )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950">
      <div className="fixed inset-0 bg-grid-pattern opacity-5 -z-10" />
      <AdminNavbar />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="max-w-7xl mx-auto">
          {/* En-tête */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 animate-fade-in-up">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-2">
                Gestion des appareillages
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Gérez votre inventaire d'appareillages médicaux</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => openDialog()} className="flex items-center gradient-bg border-0 hover:opacity-90 shadow-lg glow-shadow btn-shimmer whitespace-nowrap">
                  <Plus className="w-5 h-5 mr-2" />
                  Nouvel appareillage
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>
                    {editingAppareillage ? "Modifier l'appareillage" : "Créer un nouvel appareillage"}
                  </DialogTitle>
                  <DialogDescription>Remplissez les informations de l'appareillage médical</DialogDescription>
                </DialogHeader>

                {error && (
                  <Alert className="border-red-200 bg-red-50">
                    <AlertDescription className="text-red-600">{error}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="type">Type d'appareillage *</Label>
                    <Input
                      id="type"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      placeholder="Ex: Fauteuil roulant, Prothèse..."
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Description détaillée de l'appareillage"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="quantite">Quantité *</Label>
                      <Input
                        id="quantite"
                        type="number"
                        min="0"
                        value={formData.quantite}
                        onChange={(e) => setFormData({ ...formData, quantite: e.target.value })}
                        placeholder="Quantité disponible"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="fournisseur">Fournisseur</Label>
                      <Input
                        id="fournisseur"
                        value={formData.fournisseur}
                        onChange={(e) => setFormData({ ...formData, fournisseur: e.target.value })}
                        placeholder="Nom du fournisseur"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="image">Image de l'appareillage</Label>
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    {!editingAppareillage && (
                      <p className="text-sm text-gray-500 mt-1">L'image est obligatoire pour un nouvel appareillage</p>
                    )}
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button type="button" variant="outline" onClick={closeDialog}>
                      Annuler
                    </Button>
                    <Button type="submit" disabled={loading}>
                      {loading ? "Enregistrement..." : editingAppareillage ? "Mettre à jour" : "Créer"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Messages */}
          {success && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <AlertDescription className="text-green-600">{success}</AlertDescription>
            </Alert>
          )}

          {/* Filtres */}
          <Card className="mb-10 glass-card border-0 shadow-lg animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="h-1 w-full bg-gradient-to-r from-blue-400 to-indigo-500" />
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg font-[family-name:var(--font-outfit)]">
                <Filter className="w-5 h-5 mr-2 text-primary" />
                Recherche et filtres
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative group">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-hover:text-primary transition-colors" />
                    <Input
                      placeholder="Rechercher par type, description ou fournisseur..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-12 bg-white/50 dark:bg-slate-800/50 focus:ring-primary focus:border-primary transition-all text-base rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Liste des appareillages */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredAppareillages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAppareillages.map((appareillage: any, index) => (
                <Card 
                  key={appareillage.id} 
                  className="glass-card card-hover border-0 overflow-hidden flex flex-col h-full animate-fade-in-up"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <CardHeader className="p-0">
                    <div className="w-full h-56 bg-gray-100 dark:bg-slate-800 relative group overflow-hidden">
                      {appareillage.image ? (
                        <img
                          src={`http://localhost:8080/api/files/appareillage-images/${appareillage.image.split("/").pop()}`}
                          alt={appareillage.type}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <Package className="w-16 h-16" />
                        </div>
                      )}
                      <div className="absolute top-3 right-3 z-10">
                        {getStockBadge(appareillage.quantite)}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <CardTitle className="text-xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-3">
                      {appareillage.type}
                    </CardTitle>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2 flex-grow">
                      {appareillage.description}
                    </p>

                    <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-3 mb-6">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 dark:text-gray-400 font-medium">En stock</span>
                        <span className="font-bold text-gray-900 dark:text-white text-base">{appareillage.quantite} <span className="text-xs text-gray-500 font-normal">unités</span></span>
                      </div>
                      {appareillage.fournisseur && (
                        <div className="flex justify-between items-center text-sm pt-3 border-t border-gray-100 dark:border-gray-700">
                          <span className="text-gray-500 dark:text-gray-400 font-medium">Fournisseur</span>
                          <span className="font-semibold text-gray-800 dark:text-gray-200">{appareillage.fournisseur}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end gap-3 mt-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openDialog(appareillage)}
                        className="flex-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Modifier
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(appareillage.id)}
                        className="flex-1 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Supprimer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="glass-card border-0 shadow-sm">
              <CardContent className="p-12 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                  <Package className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold font-[family-name:var(--font-outfit)] text-gray-700 dark:text-gray-300 mb-2">Aucun appareillage trouvé</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
                  {searchTerm
                    ? "Aucun appareillage ne correspond à votre recherche. Essayez d'autres termes."
                    : "Votre inventaire est vide. Commencez par ajouter votre premier appareillage."}
                </p>
                <Button onClick={() => openDialog()} className="gradient-bg border-0 hover:opacity-90 shadow-md">
                  <Plus className="w-5 h-5 mr-2" />
                  Ajouter un appareillage
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
