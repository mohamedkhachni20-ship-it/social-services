"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, Package, FileText, TrendingUp, Clock, CheckCircle, XCircle } from "lucide-react"
import AdminNavbar from "../components/AdminNavbar"

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    totalBeneficiaires: 0,
    totalEvenements: 0,
    totalAppareils: 0,
    totalDemandes: 0,
    demandesEnCours: 0,
    demandesAcceptees: 0,
    demandesRefusees: 0,
  })
  const [recentDemandes, setRecentDemandes] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const userType = localStorage.getItem("userType")

    if (!userData || userType !== "ADMIN") {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    fetchDashboardData()
  }, [router])

  const fetchDashboardData = async () => {
    try {
      // Récupérer les statistiques
      const [demandesRes, evenementsRes, appareilsRes] = await Promise.all([
        fetch("http://localhost:8080/api/admin/demandes"),
        fetch("http://localhost:8080/api/admin/evenements"),
        fetch("http://localhost:8080/api/admin/appareillages"),
      ])

      if (demandesRes.ok && evenementsRes.ok && appareilsRes.ok) {
        const demandes = await demandesRes.json()
        const evenements = await evenementsRes.json()
        const appareils = await appareilsRes.json()

        // Calculer les statistiques
        const beneficiaires = new Set(demandes.map((d: any) => d.beneficiaire?.id)).size

        setStats({
          totalBeneficiaires: beneficiaires,
          totalEvenements: evenements.length,
          totalAppareils: appareils.length,
          totalDemandes: demandes.length,
          demandesEnCours: demandes.filter((d: any) => d.statut === "EN_ATTENTE").length,
          demandesAcceptees: demandes.filter((d: any) => d.statut === "ACCEPTEE").length,
          demandesRefusees: demandes.filter((d: any) => d.statut === "REFUSEE").length,
        })

        // Récupérer les demandes récentes
        setRecentDemandes(demandes.slice(0, 5))
      }
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (statut: string) => {
    switch (statut) {
      case "EN_ATTENTE":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            En cours
          </span>
        )
      case "ACCEPTEE":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Acceptée
          </span>
        )
      case "REFUSEE":
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Refusée
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {statut}
          </span>
        )
    }
  }

  if (!user) {
    return <div>Chargement...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950">
      <div className="fixed inset-0 bg-grid-pattern opacity-5 -z-10" />
      <AdminNavbar />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* En-tête de bienvenue */}
        <div className="mb-10 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-2">
            Tableau de bord administrateur
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Bienvenue <span className="font-semibold text-primary">{user.prenom} {user.nom}</span>. Voici un aperçu de l'activité sur la plateforme.
          </p>
        </div>

        {/* Statistiques principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card className="glass-card border-l-4 border-l-blue-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-gray-600 dark:text-gray-300">Bénéficiaires</CardTitle>
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-[family-name:var(--font-outfit)]">{stats.totalBeneficiaires}</div>
              <p className="text-xs text-gray-500 mt-1">Utilisateurs inscrits</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-l-4 border-l-purple-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-gray-600 dark:text-gray-300">Événements</CardTitle>
              <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-[family-name:var(--font-outfit)]">{stats.totalEvenements}</div>
              <p className="text-xs text-gray-500 mt-1">Total des événements</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-l-4 border-l-indigo-500 card-hover animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-gray-600 dark:text-gray-300">Appareillages</CardTitle>
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                <Package className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-[family-name:var(--font-outfit)]">{stats.totalAppareils}</div>
              <p className="text-xs text-gray-500 mt-1">Types disponibles</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-l-4 border-l-primary card-hover animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-gray-600 dark:text-gray-300">Demandes</CardTitle>
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-[family-name:var(--font-outfit)]">{stats.totalDemandes}</div>
              <p className="text-xs text-gray-500 mt-1">Total des demandes</p>
            </CardContent>
          </Card>
        </div>

        {/* Statistiques des demandes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="glass-card card-hover animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-gray-600">Demandes en cours</CardTitle>
              <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center">
                <Clock className="h-4 w-4 text-yellow-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{stats.demandesEnCours}</div>
              <p className="text-xs text-gray-500 mt-1">En attente de traitement</p>
            </CardContent>
          </Card>

          <Card className="glass-card card-hover animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-gray-600">Demandes acceptées</CardTitle>
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.demandesAcceptees}</div>
              <p className="text-xs text-gray-500 mt-1">Demandes approuvées</p>
            </CardContent>
          </Card>

          <Card className="glass-card card-hover animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-semibold text-gray-600">Demandes refusées</CardTitle>
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                <XCircle className="h-4 w-4 text-red-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{stats.demandesRefusees}</div>
              <p className="text-xs text-gray-500 mt-1">Demandes rejetées</p>
            </CardContent>
          </Card>
        </div>

        {/* Demandes récentes */}
        <Card className="glass-card border-0 shadow-xl overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="h-1 w-full gradient-bg" />
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center text-xl font-[family-name:var(--font-outfit)]">
              <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mr-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              Demandes récentes
            </CardTitle>
            <CardDescription className="text-base ml-13">Les 5 dernières demandes soumises par les bénéficiaires</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : recentDemandes.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {recentDemandes.map((demande: any, index) => (
                  <div 
                    key={demande.id} 
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 hover:bg-gray-50/80 dark:hover:bg-slate-800/50 transition-colors animate-fade-in-up"
                    style={{ animationDelay: `${0.9 + index * 0.1}s` }}
                  >
                    <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                      <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-500 font-bold font-[family-name:var(--font-outfit)]">
                        {demande.beneficiaire?.prenom?.[0]}{demande.beneficiaire?.nom?.[0]}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                          {demande.beneficiaire?.prenom} {demande.beneficiaire?.nom}
                        </h4>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mt-1">
                          <Package className="w-4 h-4 mr-1.5" />
                          <span>{demande.appareillage?.type}</span>
                          <span className="mx-2">•</span>
                          <span className="font-medium text-gray-900 dark:text-gray-300">Qté: {demande.quantite}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1 flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(demande.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center sm:ml-4">
                      {getStatusBadge(demande.statut)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 flex flex-col items-center">
                <FileText className="w-12 h-12 text-gray-300 mb-3" />
                <p>Aucune demande récente</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
