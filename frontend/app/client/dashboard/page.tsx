"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Package, FileText, Users, Clock, CheckCircle, XCircle } from "lucide-react"
import ClientNavbar from "../components/ClientNavbar"

export default function ClientDashboard() {
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    totalDemandes: 0,
    demandesEnCours: 0,
    demandesAcceptees: 0,
    demandesRefusees: 0,
  })
  const [recentDemandes, setRecentDemandes] = useState([])
  const [events, setEvents] = useState([])
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    fetchDashboardData(parsedUser.id)
  }, [router])

  const fetchDashboardData = async (userId: number) => {
    try {
      // Récupérer les demandes de l'utilisateur
      const demandesResponse = await fetch(`http://localhost:8080/api/beneficiaire/${userId}/demandes`)
      if (demandesResponse.ok) {
        const demandes = await demandesResponse.json()
        setRecentDemandes(demandes.slice(0, 5)) // Les 5 dernières demandes

        // Calculer les statistiques
        const stats = {
          totalDemandes: demandes.length,
          demandesEnCours: demandes.filter((d: any) => d.statut === "EN_ATTENTE").length,
          demandesAcceptees: demandes.filter((d: any) => d.statut === "ACCEPTEE").length,
          demandesRefusees: demandes.filter((d: any) => d.statut === "REFUSEE").length,
        }
        setStats(stats)
      }

      // Récupérer les événements
      const eventsResponse = await fetch("http://localhost:8080/api/beneficiaire/evenements")
      if (eventsResponse.ok) {
        const eventsData = await eventsResponse.json()
        setEvents(eventsData.slice(0, 3)) // Les 3 prochains événements
      }
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error)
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

  if (!user) {
    return <div>Chargement...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950">
      <div className="fixed inset-0 bg-grid-pattern opacity-5 -z-10" />
      <ClientNavbar />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* En-tête de bienvenue */}
        <div className="mb-10 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-2">
            Bienvenue, <span className="gradient-text">{user.prenom} {user.nom}</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">Voici un aperçu de vos demandes et des services disponibles</p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card className="glass-card border-l-4 border-l-blue-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Total des demandes</p>
                  <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] mt-1">{stats.totalDemandes}</p>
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
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">En cours</p>
                  <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-yellow-600 mt-1">{stats.demandesEnCours}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-l-4 border-l-green-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Acceptées</p>
                  <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-green-600 mt-1">{stats.demandesAcceptees}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-l-4 border-l-red-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Refusées</p>
                  <p className="text-3xl font-bold font-[family-name:var(--font-outfit)] text-red-600 mt-1">{stats.demandesRefusees}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-600 dark:text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Demandes récentes */}
          <Card className="glass-card border-0 shadow-lg animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="h-1 w-full bg-gradient-to-r from-blue-400 to-indigo-500" />
            <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
              <CardTitle className="flex items-center font-[family-name:var(--font-outfit)] text-xl">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center mr-3">
                  <Package className="w-4 h-4 text-primary" />
                </div>
                Mes demandes récentes
              </CardTitle>
              <CardDescription>Vos dernières demandes d'appareillages soumises</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              {recentDemandes.length > 0 ? (
                <div className="space-y-4">
                  {recentDemandes.map((demande: any, index) => (
                    <div key={demande.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-slate-800/30 rounded-xl hover:shadow-md transition-shadow">
                      <div className="mb-3 sm:mb-0">
                        <p className="font-bold text-gray-900 dark:text-white font-[family-name:var(--font-outfit)]">{demande.appareillage?.type}</p>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <span className="font-medium mr-2">Qté: {demande.quantite}</span>
                          <span className="w-1 h-1 rounded-full bg-gray-300 mr-2"></span>
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(demande.date).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="self-start sm:self-center">
                        {getStatusBadge(demande.statut)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3">
                    <Package className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium">Aucune demande pour le moment</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Événements à venir */}
          <Card className="glass-card border-0 shadow-lg animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="h-1 w-full bg-gradient-to-r from-purple-400 to-pink-500" />
            <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
              <CardTitle className="flex items-center font-[family-name:var(--font-outfit)] text-xl">
                <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center mr-3">
                  <Calendar className="w-4 h-4 text-purple-600" />
                </div>
                Événements à venir
              </CardTitle>
              <CardDescription>Prochains événements et activités de la plateforme</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              {events.length > 0 ? (
                <div className="space-y-4">
                  {events.map((event: any) => (
                    <div key={event.id} className="p-4 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-slate-800/30 rounded-xl hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-gray-900 dark:text-white font-[family-name:var(--font-outfit)] text-lg mb-1">{event.titre}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{event.description}</p>
                      
                      <div className="flex flex-wrap gap-3">
                        <div className="flex items-center bg-purple-50 dark:bg-purple-900/20 px-2.5 py-1.5 rounded-lg text-xs font-medium text-purple-700 dark:text-purple-300">
                          <Calendar className="w-3.5 h-3.5 mr-1.5" />
                          Du {new Date(event.dateDebut).toLocaleDateString()} au {new Date(event.dateFin).toLocaleDateString()}
                        </div>
                        <div className="flex items-center bg-blue-50 dark:bg-blue-900/20 px-2.5 py-1.5 rounded-lg text-xs font-medium text-blue-700 dark:text-blue-300">
                          <Users className="w-3.5 h-3.5 mr-1.5" />
                          {event.nbrBeneficiaires} bénéficiaires
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3">
                    <Calendar className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium">Aucun événement programmé</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
