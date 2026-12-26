"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, CheckCircle, XCircle, Search, Filter, Calendar, Package } from "lucide-react"
import ClientNavbar from "../components/ClientNavbar"

export default function SuiviDemandesPage() {
  const [user, setUser] = useState<any>(null)
  const [demandes, setDemandes] = useState([])
  const [filteredDemandes, setFilteredDemandes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("TOUS")
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    fetchDemandes(parsedUser.id)
  }, [router])

  useEffect(() => {
    filterDemandes()
  }, [demandes, searchTerm, statusFilter])

  const fetchDemandes = async (userId: number) => {
    try {
      const response = await fetch(`http://localhost:8080/api/beneficiaire/${userId}/demandes`)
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
          demande.appareillage?.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
          demande.appareillage?.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setFilteredDemandes(filtered)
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

  const getStatusMessage = (statut: string) => {
    switch (statut) {
      case "EN_ATTENTE":
        return "Votre demande est en cours d'examen par notre équipe."
      case "ACCEPTEE":
        return "Félicitations ! Votre demande a été acceptée. Vous serez contacté prochainement."
      case "REFUSEE":
        return "Votre demande a été refusée. Contactez-nous pour plus d'informations."
      default:
        return ""
    }
  }

  if (!user) {
    return <div>Chargement...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ClientNavbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* En-tête */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Suivi de mes demandes</h1>
            <p className="text-gray-600">Consultez l'état de vos demandes d'appareillages médicaux</p>
          </div>

          {/* Filtres et recherche */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filtres et recherche
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Rechercher par type d'appareillage..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="w-full md:w-48">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TOUS">Tous les statuts</SelectItem>
                      <SelectItem value="EN_ATTENTE">En cours</SelectItem>
                      <SelectItem value="ACCEPTEE">Acceptées</SelectItem>
                      <SelectItem value="REFUSEE">Refusées</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistiques rapides */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="text-2xl font-bold">{demandes.length}</p>
                  </div>
                  <Package className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">En cours</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {demandes.filter((d: any) => d.statut === "EN_ATTENTE").length}
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Acceptées</p>
                    <p className="text-2xl font-bold text-green-600">
                      {demandes.filter((d: any) => d.statut === "ACCEPTEE").length}
                    </p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Refusées</p>
                    <p className="text-2xl font-bold text-red-600">
                      {demandes.filter((d: any) => d.statut === "REFUSEE").length}
                    </p>
                  </div>
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Liste des demandes */}
          {loading ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p>Chargement des demandes...</p>
              </CardContent>
            </Card>
          ) : filteredDemandes.length > 0 ? (
            <div className="space-y-4">
              {filteredDemandes.map((demande: any) => (
                <Card key={demande.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start space-x-4">
                          {demande.appareillage?.image && (
                            <img
                              src={`http://localhost:8080/api/files/appareillage-images/${demande.appareillage.image.split("/").pop()}`}
                              alt={demande.appareillage.type}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold mb-1">{demande.appareillage?.type}</h3>
                            <p className="text-gray-600 text-sm mb-2">{demande.appareillage?.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {new Date(demande.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center">
                                <Package className="w-4 h-4 mr-1" />
                                Quantité: {demande.quantite}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col items-end space-y-2">
                        {getStatusBadge(demande.statut)}
                        <p className="text-sm text-gray-600 text-right max-w-xs">{getStatusMessage(demande.statut)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucune demande trouvée</h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm || statusFilter !== "TOUS"
                    ? "Aucune demande ne correspond à vos critères de recherche."
                    : "Vous n'avez pas encore fait de demande d'appareillage."}
                </p>
                <Button onClick={() => router.push("/client/demande-appareil")}>Faire une nouvelle demande</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
