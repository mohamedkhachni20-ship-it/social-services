"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Phone, CreditCard, LogOut, Edit } from "lucide-react"
import ClientNavbar from "../components/ClientNavbar"

export default function ProfilPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("userType")
    router.push("/")
  }

  if (loading) {
    return <div>Chargement...</div>
  }

  if (!user) {
    return <div>Utilisateur non trouvé</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ClientNavbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* En-tête */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mon profil</h1>
            <p className="text-gray-600">Consultez et gérez vos informations personnelles</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Informations principales */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Informations personnelles
                  </CardTitle>
                  <CardDescription>Vos informations d'identification</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Nom</label>
                      <p className="text-lg font-semibold">{user.nom}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Prénom</label>
                      <p className="text-lg font-semibold">{user.prenom}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">CIN</label>
                      <p className="text-lg font-semibold flex items-center">
                        <CreditCard className="w-4 h-4 mr-2 text-gray-400" />
                        {user.cin}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Téléphone</label>
                      <p className="text-lg font-semibold flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-gray-400" />
                        {user.telephone}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Informations supplémentaires */}
              {user.email && (
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Informations complémentaires</CardTitle>
                    <CardDescription>Informations renseignées lors de vos demandes</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {user.email && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">Email</label>
                          <p className="text-lg">{user.email}</p>
                        </div>
                      )}
                      {user.adresse && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">Adresse</label>
                          <p className="text-lg">{user.adresse}</p>
                        </div>
                      )}
                      {user.dateNaissance && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">Date de naissance</label>
                          <p className="text-lg">{new Date(user.dateNaissance).toLocaleDateString()}</p>
                        </div>
                      )}
                      {user.sexe && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">Sexe</label>
                          <p className="text-lg">{user.sexe === "M" ? "Masculin" : "Féminin"}</p>
                        </div>
                      )}
                      {user.typeHandicape && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">Type d'handicap</label>
                          <p className="text-lg">{user.typeHandicape}</p>
                        </div>
                      )}
                      {user.couvertureMedicale && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">Couverture médicale</label>
                          <p className="text-lg">{user.couvertureMedicale}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Actions</CardTitle>
                  <CardDescription>Gérez votre compte</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => router.push("/client/demande-appareil")}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Nouvelle demande
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Se déconnecter
                  </Button>
                </CardContent>
              </Card>

              {/* Informations de contact */}
              <Card>
                <CardHeader>
                  <CardTitle>Besoin d'aide ?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Contactez notre équipe pour toute question concernant vos demandes ou votre compte.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2 text-blue-600" />
                      <span>+212 5XX-XXXXXX</span>
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2 text-blue-600" />
                      <span>contact@example.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
