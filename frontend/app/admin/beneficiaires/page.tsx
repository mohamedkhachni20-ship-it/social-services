"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  Search,
  Filter,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Download,
  Calendar,
  Package,
  Phone,
  Mail,
  MapPin,
  User,
} from "lucide-react"
import AdminNavbar from "../components/AdminNavbar"

export default function GestionBeneficiairesPage() {
  const [demandes, setDemandes] = useState([])
  const [filteredDemandes, setFilteredDemandes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("TOUS")
  const [selectedDemande, setSelectedDemande] = useState<any>(null)
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userType = localStorage.getItem("userType")

    if (!userData || userType !== "ADMIN") {
      router.push("/auth/login")
      return
    }

    fetchDemandes()
  }, [router])

  useEffect(() => {
    filterDemandes()
  }, [demandes, searchTerm, statusFilter])

  const fetchDemandes = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/admin/demandes")
      if (response.ok) {
        const data = await response.json()
        setDemandes(data)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des demandes:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterDemandes = () => {
    let filtered = demandes

    // Filtrer par statut
    if (statusFilter !== "TOUS") {
      filtered = filtered.filter((demande: any) => demande.statut === statusFilter)
    }

    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(
        (demande: any) =>
          demande.beneficiaire?.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
          demande.beneficiaire?.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
          demande.beneficiaire?.cin.toLowerCase().includes(searchTerm.toLowerCase()) ||
          demande.appareillage?.type.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredDemandes(filtered)
  }

  const openDetailDialog = async (demande: any) => {
    setSelectedDemande(demande)
    setIsDetailDialogOpen(true)
  }

  const closeDetailDialog = () => {
    setIsDetailDialogOpen(false)
    setSelectedDemande(null)
  }

  const updateDemandeStatus = async (demandeId: number, newStatus: string) => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/demandes/${demandeId}/statut`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ statut: newStatus }),
      })

      if (response.ok) {
        setSuccess(`Demande ${newStatus.toLowerCase()} avec succès!`)
        fetchDemandes()
        closeDetailDialog()
      } else {
        const errorData = await response.json()
        setError(errorData.message || "Erreur lors de la mise à jour")
      }
    } catch (error) {
      setError("Erreur de connexion au serveur")
    }
  }

  const getStatusBadge = (statut: string) => {
    switch (statut) {
      case "EN_ATTENTE":
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            En cours
          </Badge>
        )
      case "ACCEPTEE":
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Acceptée
          </Badge>
        )
      case "REFUSEE":
        return (
          <Badge variant="secondary" className="bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Refusée
          </Badge>
        )
      default:
        return <Badge variant="secondary">{statut}</Badge>
    }
  }

  const downloadDocument = (filePath: string, fileName: string) => {
  if (!filePath) {
    alert("Document non disponible");
    return;
  }

  // Extraire uniquement le nom du fichier si le chemin est complet
  const fileUrl = `http://localhost:8080/api/files/${filePath}`;
  
  // Ouvrir dans un nouvel onglet
  window.open(fileUrl, '_blank');
};

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950">
      <div className="fixed inset-0 bg-grid-pattern opacity-5 -z-10" />
      <AdminNavbar />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="max-w-7xl mx-auto">
          {/* En-tête */}
          <div className="mb-10 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-2">
              Gestion des bénéficiaires
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Consultez et gérez les demandes des bénéficiaires</p>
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

          {/* Statistiques rapides */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <Card className="glass-card border-l-4 border-l-blue-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Total demandes</p>
                    <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] mt-1">{demandes.length}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-l-4 border-l-yellow-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">En attente</p>
                    <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-yellow-600 mt-1">
                      {demandes.filter((d: any) => d.statut === "EN_ATTENTE").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-l-4 border-l-green-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Acceptées</p>
                    <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-green-600 mt-1">
                      {demandes.filter((d: any) => d.statut === "ACCEPTEE").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-l-4 border-l-red-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Refusées</p>
                    <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-red-600 mt-1">
                      {demandes.filter((d: any) => d.statut === "REFUSEE").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <XCircle className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filtres */}
          <Card className="mb-8 glass-card border-0 shadow-lg animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="h-1 w-full bg-gradient-to-r from-blue-400 to-indigo-500" />
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg font-[family-name:var(--font-outfit)]">
                <Filter className="w-5 h-5 mr-2 text-primary" />
                Recherche et filtres
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative group">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-hover:text-primary transition-colors" />
                    <Input
                      placeholder="Rechercher par nom, prénom, CIN ou type d'appareillage..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-12 bg-white/50 dark:bg-slate-800/50 focus:ring-primary focus:border-primary transition-all text-base rounded-xl"
                    />
                  </div>
                </div>
                <div className="w-full md:w-56">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="h-12 bg-white/50 dark:bg-slate-800/50 rounded-xl">
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TOUS">Tous les statuts</SelectItem>
                      <SelectItem value="EN_ATTENTE">En attente</SelectItem>
                      <SelectItem value="ACCEPTEE">Acceptées</SelectItem>
                      <SelectItem value="REFUSEE">Refusées</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Liste des demandes */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredDemandes.length > 0 ? (
            <div className="space-y-4">
              {filteredDemandes.map((demande: any, index) => (
                <Card 
                  key={demande.id} 
                  className="glass-card card-hover border-0 overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between">
                      <div className="flex-1 p-6">
                        <div className="flex items-start space-x-5">
                          <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
                            <User className="w-7 h-7 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-1">
                              {demande.beneficiaire?.prenom} {demande.beneficiaire?.nom}
                            </h3>
                            <p className="text-gray-500 text-sm font-medium mb-3">CIN: {demande.beneficiaire?.cin}</p>
                            
                            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                              <div className="flex items-center bg-gray-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                                <Package className="w-4 h-4 mr-2 text-indigo-500" />
                                <span className="font-medium">{demande.appareillage?.type}</span>
                              </div>
                              <div className="flex items-center bg-gray-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                                <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                                {new Date(demande.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center bg-gray-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                                <span className="font-semibold mr-1">Qté:</span> {demande.quantite}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50/80 dark:bg-slate-900/50 p-6 lg:w-64 flex flex-row lg:flex-col items-center lg:items-end justify-between border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-gray-800">
                        {getStatusBadge(demande.statut)}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openDetailDialog(demande)}
                          className="flex items-center hover:bg-blue-50 hover:text-blue-600 transition-colors mt-0 lg:mt-4"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Voir détails
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="glass-card border-0 shadow-sm">
              <CardContent className="p-16 text-center flex flex-col items-center">
                <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-12 h-12 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-gray-700 dark:text-gray-300 mb-2">Aucune demande trouvée</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-md">
                  {searchTerm || statusFilter !== "TOUS"
                    ? "Aucune demande ne correspond à vos critères de recherche. Essayez de modifier vos filtres."
                    : "Aucune demande n'a été soumise pour le moment."}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Dialog de détails */}
          <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Détails de la demande</DialogTitle>
                <DialogDescription>
                  Consultez les informations complètes du bénéficiaire et de sa demande
                </DialogDescription>
              </DialogHeader>

              {selectedDemande && (
                <div className="space-y-6">
                  {/* Informations du bénéficiaire */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <User className="w-5 h-5 mr-2" />
                        Informations du bénéficiaire
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Nom complet</label>
                          <p className="text-lg font-semibold">
                            {selectedDemande.beneficiaire?.prenom} {selectedDemande.beneficiaire?.nom}
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">CIN</label>
                          <p className="text-lg">{selectedDemande.beneficiaire?.cin}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Téléphone</label>
                          <p className="text-lg flex items-center">
                            <Phone className="w-4 h-4 mr-2 text-gray-400" />
                            {selectedDemande.beneficiaire?.telephone}
                          </p>
                        </div>
                        {selectedDemande.beneficiaire?.email && (
                          <div>
                            <label className="text-sm font-medium text-gray-500">Email</label>
                            <p className="text-lg flex items-center">
                              <Mail className="w-4 h-4 mr-2 text-gray-400" />
                              {selectedDemande.beneficiaire?.email}
                            </p>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.adresse && (
                          <div className="md:col-span-2">
                            <label className="text-sm font-medium text-gray-500">Adresse</label>
                            <p className="text-lg flex items-center">
                              <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                              {selectedDemande.beneficiaire?.adresse}
                            </p>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.dateNaissance && (
                          <div>
                            <label className="text-sm font-medium text-gray-500">Date de naissance</label>
                            <p className="text-lg">
                              {new Date(selectedDemande.beneficiaire?.dateNaissance).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.sexe && (
                          <div>
                            <label className="text-sm font-medium text-gray-500">Sexe</label>
                            <p className="text-lg">
                              {selectedDemande.beneficiaire?.sexe === "M" ? "Masculin" : "Féminin"}
                            </p>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.typeHandicape && (
                          <div>
                            <label className="text-sm font-medium text-gray-500">Type d'handicap</label>
                            <p className="text-lg">{selectedDemande.beneficiaire?.typeHandicape}</p>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.couvertureMedicale && (
                          <div>
                            <label className="text-sm font-medium text-gray-500">Couverture médicale</label>
                            <p className="text-lg">{selectedDemande.beneficiaire?.couvertureMedicale}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Informations de la demande */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Package className="w-5 h-5 mr-2" />
                        Détails de la demande
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Appareillage demandé</label>
                          <p className="text-lg font-semibold">{selectedDemande.appareillage?.type}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Quantité</label>
                          <p className="text-lg">{selectedDemande.quantite}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Date de demande</label>
                          <p className="text-lg">{new Date(selectedDemande.date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Statut actuel</label>
                          <div className="mt-1">{getStatusBadge(selectedDemande.statut)}</div>
                        </div>
                        {selectedDemande.appareillage?.description && (
                          <div className="md:col-span-2">
                            <label className="text-sm font-medium text-gray-500">Description de l'appareillage</label>
                            <p className="text-lg">{selectedDemande.appareillage?.description}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Documents */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <FileText className="w-5 h-5 mr-2" />
                        Documents fournis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedDemande.beneficiaire?.copieCin && (
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <span>Copie CIN</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => downloadDocument(selectedDemande.beneficiaire?.copieCin, "copie_cin.pdf")}
                              className="flex items-center"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Télécharger
                            </Button>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.copieAmo && (
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <span>Copie AMO</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => downloadDocument(selectedDemande.beneficiaire?.copieAmo, "copie_amo.pdf")}
                              className="flex items-center"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Télécharger
                            </Button>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.copieCouvertureMedicale && (
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <span>Couverture médicale</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                downloadDocument(
                                  selectedDemande.beneficiaire?.copieCouvertureMedicale,
                                  "couverture_medicale.pdf",
                                )
                              }
                              className="flex items-center"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Télécharger
                            </Button>
                          </div>
                        )}
                        {selectedDemande.beneficiaire?.copieCertificatHandicape && (
                          <div className="flex items-center justify-between p-3 border rounded-lg">
                            <span>Certificat d'handicap</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                downloadDocument(
                                  selectedDemande.beneficiaire?.copieCertificatHandicape,
                                  "certificat_handicap.pdf",
                                )
                              }
                              className="flex items-center"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Télécharger
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Actions */}
                  {selectedDemande.statut === "EN_ATTENTE" && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Actions</CardTitle>
                        <CardDescription>Accepter ou refuser cette demande</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex space-x-4">
                          <Button
                            onClick={() => updateDemandeStatus(selectedDemande.id, "ACCEPTEE")}
                            className="flex items-center bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accepter la demande
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => updateDemandeStatus(selectedDemande.id, "REFUSEE")}
                            className="flex items-center text-red-600 border-red-200 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Refuser la demande
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  )
}
