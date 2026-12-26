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
import { Calendar, Plus, Edit, Trash2, Users, Search, Filter } from "lucide-react"
import AdminNavbar from "../components/AdminNavbar"

export default function GestionEvenementsPage() {
  const [evenements, setEvenements] = useState([])
  const [filteredEvenements, setFilteredEvenements] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingEvenement, setEditingEvenement] = useState<any>(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    dateDebut: "",
    dateFin: "",
    nbrBeneficiaires: "",
  })
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userType = localStorage.getItem("userType")

    if (!userData || userType !== "ADMIN") {
      router.push("/auth/login")
      return
    }

    fetchEvenements()
  }, [router])

  useEffect(() => {
    filterEvenements()
  }, [evenements, searchTerm])

  const fetchEvenements = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/evenements")
      if (response.ok) {
        const data = await response.json()
        setEvenements(data)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des événements:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterEvenements = () => {
    let filtered = evenements

    if (searchTerm) {
      filtered = filtered.filter(
        (evenement: any) =>
          evenement.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          evenement.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredEvenements(filtered)
  }

  const resetForm = () => {
    setFormData({
      titre: "",
      description: "",
      dateDebut: "",
      dateFin: "",
      nbrBeneficiaires: "",
    })
    setImageFile(null)
    setEditingEvenement(null)
    setError("")
    setSuccess("")
  }

  const openDialog = (evenement?: any) => {
    if (evenement) {
      setEditingEvenement(evenement)
      setFormData({
        titre: evenement.titre,
        description: evenement.description,
        dateDebut: evenement.dateDebut,
        dateFin: evenement.dateFin,
        nbrBeneficiaires: evenement.nbrBeneficiaires.toString(),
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

      const evenementData = {
        ...formData,
        nbrBeneficiaires: Number.parseInt(formData.nbrBeneficiaires),
      }

      formDataToSend.append("evenement", JSON.stringify(evenementData))

      if (imageFile) {
        formDataToSend.append("image", imageFile)
      }

      let response
      if (editingEvenement) {
        // Mise à jour
        if (imageFile) {
          response = await fetch(`http://localhost:8080/api/admin/evenements/${editingEvenement.id}/with-image`, {
            method: "PUT",
            body: formDataToSend,
          })
        } else {
          response = await fetch(`http://localhost:8080/api/admin/evenements/${editingEvenement.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(evenementData),
          })
        }
      } else {
        // Création
        response = await fetch("http://localhost:8080/api/admin/evenements-with-image", {
          method: "POST",
          body: formDataToSend,
        })
      }

      if (response.ok) {
        setSuccess(editingEvenement ? "Événement mis à jour avec succès!" : "Événement créé avec succès!")
        closeDialog()
        fetchEvenements()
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
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) {
      return
    }

    try {
      const response = await fetch(`http://localhost:8080/api/admin/evenements/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setSuccess("Événement supprimé avec succès!")
        fetchEvenements()
      } else {
        setError("Erreur lors de la suppression")
      }
    } catch (error) {
      setError("Erreur de connexion au serveur")
    }
  }

  const getEventStatus = (dateDebut: string, dateFin: string) => {
    const now = new Date()
    const debut = new Date(dateDebut)
    const fin = new Date(dateFin)

    if (now < debut) {
      return (
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
          À venir
        </Badge>
      )
    } else if (now >= debut && now <= fin) {
      return (
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          En cours
        </Badge>
      )
    } else {
      return (
        <Badge variant="secondary" className="bg-gray-100 text-gray-800">
          Terminé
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
                Gestion des événements
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Créez et gérez les événements de votre plateforme</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => openDialog()} className="flex items-center gradient-bg border-0 hover:opacity-90 shadow-lg glow-shadow btn-shimmer whitespace-nowrap">
                  <Plus className="w-5 h-5 mr-2" />
                  Nouvel événement
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{editingEvenement ? "Modifier l'événement" : "Créer un nouvel événement"}</DialogTitle>
                  <DialogDescription>Remplissez les informations de l'événement</DialogDescription>
                </DialogHeader>

                {error && (
                  <Alert className="border-red-200 bg-red-50">
                    <AlertDescription className="text-red-600">{error}</AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="titre">Titre *</Label>
                    <Input
                      id="titre"
                      value={formData.titre}
                      onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                      placeholder="Titre de l'événement"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Description de l'événement"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dateDebut">Date de début *</Label>
                      <Input
                        id="dateDebut"
                        type="date"
                        value={formData.dateDebut}
                        onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="dateFin">Date de fin *</Label>
                      <Input
                        id="dateFin"
                        type="date"
                        value={formData.dateFin}
                        onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="nbrBeneficiaires">Nombre de bénéficiaires</Label>
                    <Input
                      id="nbrBeneficiaires"
                      type="number"
                      value={formData.nbrBeneficiaires}
                      onChange={(e) => setFormData({ ...formData, nbrBeneficiaires: e.target.value })}
                      placeholder="Nombre de participants attendus"
                    />
                  </div>

                  <div>
                    <Label htmlFor="image">Image de l'événement</Label>
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    {!editingEvenement && (
                      <p className="text-sm text-gray-500 mt-1">L'image est obligatoire pour un nouvel événement</p>
                    )}
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button type="button" variant="outline" onClick={closeDialog}>
                      Annuler
                    </Button>
                    <Button type="submit" disabled={loading}>
                      {loading ? "Enregistrement..." : editingEvenement ? "Mettre à jour" : "Créer"}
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
            <div className="h-1 w-full bg-gradient-to-r from-purple-400 to-pink-500" />
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg font-[family-name:var(--font-outfit)]">
                <Filter className="w-5 h-5 mr-2 text-purple-600" />
                Recherche et filtres
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative group">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-hover:text-purple-500 transition-colors" />
                    <Input
                      placeholder="Rechercher par titre ou description..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-12 bg-white/50 dark:bg-slate-800/50 focus:ring-purple-500 focus:border-purple-500 transition-all text-base rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Liste des événements */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredEvenements.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvenements.map((evenement: any, index) => (
                <Card 
                  key={evenement.id} 
                  className="glass-card card-hover border-0 overflow-hidden flex flex-col h-full animate-fade-in-up"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <CardHeader className="p-0">
                    <div className="w-full h-56 bg-gray-100 dark:bg-slate-800 relative group overflow-hidden">
                      {evenement.image ? (
                        <img
                          src={`http://localhost:8080/api/files/evenement-images/${evenement.image.split("/").pop()}`}
                          alt={evenement.titre}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <Calendar className="w-16 h-16" />
                        </div>
                      )}
                      <div className="absolute top-3 right-3 z-10">
                        {getEventStatus(evenement.dateDebut, evenement.dateFin)}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <CardTitle className="text-xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-3">
                      {evenement.titre}
                    </CardTitle>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2 flex-grow">
                      {evenement.description}
                    </p>

                    <div className="bg-purple-50/50 dark:bg-purple-900/10 rounded-xl p-4 space-y-3 mb-6">
                      <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-800/30 flex items-center justify-center mr-3 text-purple-600 dark:text-purple-400">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-xs text-purple-600 dark:text-purple-400 mb-0.5">Période</div>
                          <div>Du {new Date(evenement.dateDebut).toLocaleDateString()} au {new Date(evenement.dateFin).toLocaleDateString()}</div>
                        </div>
                      </div>
                      
                      {evenement.nbrBeneficiaires && (
                        <div className="flex items-center text-sm text-gray-700 dark:text-gray-300 pt-3 border-t border-purple-100 dark:border-purple-800/30">
                          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-800/30 flex items-center justify-center mr-3 text-blue-600 dark:text-blue-400">
                            <Users className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-semibold text-xs text-blue-600 dark:text-blue-400 mb-0.5">Participants attendus</div>
                            <div>{evenement.nbrBeneficiaires} bénéficiaires</div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end gap-3 mt-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openDialog(evenement)}
                        className="flex-1 hover:bg-purple-50 hover:text-purple-600 hover:border-purple-200 transition-colors"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Modifier
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(evenement.id)}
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
                <div className="w-20 h-20 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-6">
                  <Calendar className="w-10 h-10 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold font-[family-name:var(--font-outfit)] text-gray-700 dark:text-gray-300 mb-2">Aucun événement trouvé</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
                  {searchTerm
                    ? "Aucun événement ne correspond à votre recherche. Essayez d'autres termes."
                    : "Votre calendrier est vide. Commencez par créer votre premier événement."}
                </p>
                <Button onClick={() => openDialog()} className="gradient-bg border-0 hover:opacity-90 shadow-md">
                  <Plus className="w-5 h-5 mr-2" />
                  Créer un événement
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
