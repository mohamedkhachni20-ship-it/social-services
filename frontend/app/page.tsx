"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, Phone, Mail, MapIcon } from "lucide-react"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

export default function HomePage() {
  const [events, setEvents] = useState([])
  const [services, setServices] = useState([])
  const router = useRouter()

  useEffect(() => {
    fetchEvents()
    fetchServices()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/beneficiaire/evenements")
      if (response.ok) {
        const data = await response.json()
        setEvents(data.slice(0, 3)) // Afficher seulement les 3 premiers
      }
    } catch (error) {
      console.error("Erreur lors du chargement des événements:", error)
    }
  }

  const fetchServices = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/beneficiaire/appareillages")
      if (response.ok) {
        const data = await response.json()
        setServices(data.slice(0, 6)) // Afficher seulement les 6 premiers
      }
    } catch (error) {
      console.error("Erreur lors du chargement des services:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-x-hidden">
      {/* Arrière-plan décoratif global */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-blue-600/20 via-indigo-600/10 to-purple-600/20 -z-10 blur-3xl pointer-events-none" />

      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden pt-24 pb-32">
        {/* Cercles de fond animés */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl animate-pulse-glow -z-10" />

        <div className="container mx-auto px-4 text-center relative z-10 animate-fade-in-up">
          <Badge className="mb-6 px-4 py-1.5 text-sm font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 border-none transition-colors duration-300">
            Plateforme Officielle
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-[family-name:var(--font-outfit)] tracking-tight text-gray-900 dark:text-white">
            Services <span className="gradient-text">Sociaux</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            Nous vous accompagnons dans l'accès aux appareillages médicaux et services sociaux de manière simple et transparente.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-lg h-14 px-8 rounded-full gradient-bg hover:opacity-90 shadow-lg glow-shadow transition-all duration-300 hover:scale-105"
              onClick={() => router.push("/auth/login")}
            >
              Commencer maintenant
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-300"
              onClick={() => {
                const element = document.getElementById("services")
                if (element) element.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Découvrir nos services
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 relative">
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900/50 -skew-y-3 -z-10 origin-top-left" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white">Nos Services</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Découvrez notre gamme complète d'appareillages médicaux disponibles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any, index) => (
              <Card key={service.id} className="glass-card card-hover border-0 overflow-hidden group animate-fade-in-up" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
                <div className="w-full h-56 relative overflow-hidden bg-gray-100">
                  {service.image ? (
                    <img
                      src={`http://localhost:8080/api/files/appareillage-images/${service.image.split("/").pop()}`}
                      alt={service.type}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-400">
                      <MapIcon className="w-12 h-12" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardHeader className="relative -mt-6 bg-white dark:bg-slate-900 rounded-t-2xl pt-6 pb-2">
                  <CardTitle className="text-xl font-bold font-[family-name:var(--font-outfit)]">{service.type}</CardTitle>
                </CardHeader>
                <CardContent className="bg-white dark:bg-slate-900">
                  <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2">{service.description}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-800">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                      Dispo: {service.quantite}
                    </Badge>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{service.fournisseur}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white">Événements à venir</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Participez à nos événements et activités communautaires
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event: any, index) => (
              <Card key={event.id} className="glass-card card-hover border-l-4 border-l-primary overflow-hidden animate-fade-in-up" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
                <div className="w-full h-48 relative">
                  {event.image ? (
                    <img
                      src={`http://localhost:8080/api/files/evenement-images/${event.image.split("/").pop()}`}
                      alt={event.titre}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full gradient-bg flex items-center justify-center text-white/50">
                      <Calendar className="w-12 h-12" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-center shadow-lg">
                    <div className="text-sm font-bold text-primary uppercase">
                      {new Date(event.dateDebut).toLocaleDateString('fr-FR', { month: 'short' })}
                    </div>
                    <div className="text-xl font-bold text-gray-900">
                      {new Date(event.dateDebut).getDate()}
                    </div>
                  </div>
                </div>
                <CardHeader className="pt-6">
                  <CardTitle className="text-xl font-bold font-[family-name:var(--font-outfit)]">{event.titre}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2">{event.description}</p>
                  <div className="space-y-3 bg-gray-50 dark:bg-slate-800/50 p-4 rounded-xl">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3 text-blue-600 dark:text-blue-400">
                        <Calendar className="w-4 h-4" />
                      </div>
                      Du {new Date(event.dateDebut).toLocaleDateString()} au{" "}
                      {new Date(event.dateFin).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mr-3 text-purple-600 dark:text-purple-400">
                        <Users className="w-4 h-4" />
                      </div>
                      {event.nbrBeneficiaires} bénéficiaires
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-50 dark:bg-slate-900/80 -z-10" />
        <div className="absolute -top-[200px] -right-[200px] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-200/40 to-purple-200/40 blur-3xl -z-10" />

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 text-primary border-primary">Notre Mission</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[family-name:var(--font-outfit)]">À propos de nous</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-16 leading-relaxed">
              Notre mission est de faciliter l'accès aux appareillages médicaux pour tous les bénéficiaires. Nous
              travaillons en étroite collaboration avec les professionnels de santé pour garantir des services de
              qualité et un accompagnement personnalisé.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-white shadow-xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Users className="w-10 h-10 text-blue-600 relative z-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-[family-name:var(--font-outfit)]">Accompagnement</h3>
                <p className="text-gray-600 dark:text-gray-400">Support personnalisé pour chaque bénéficiaire</p>
              </div>

              <div className="text-center group">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-white shadow-xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Calendar className="w-10 h-10 text-green-600 relative z-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-[family-name:var(--font-outfit)]">Disponibilité</h3>
                <p className="text-gray-600 dark:text-gray-400">Services accessibles 24h/24 et 7j/7</p>
              </div>

              <div className="text-center group">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-white shadow-xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <MapPin className="w-10 h-10 text-purple-600 relative z-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-[family-name:var(--font-outfit)]">Proximité</h3>
                <p className="text-gray-600 dark:text-gray-400">Présence sur tout le territoire national</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white">Contactez-nous</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Notre équipe est à votre disposition pour répondre à vos questions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <Card className="md:col-span-3 glass-card border-0 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
                <CardHeader>
                  <CardTitle className="text-2xl font-[family-name:var(--font-outfit)]">Nos Coordonnées</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 p-8">
                  <div className="flex items-start space-x-6 group">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-300">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2 uppercase tracking-wider">Téléphone & Fax</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-600 dark:text-gray-400">
                        <span>+212 5XX XX XX XX</span>
                        <span>+212 5XX XX XX XX</span>
                        <span>+212 5XX XX XX XX</span>
                        <span className="font-medium">Fax: +212 5XX XX XX XX</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6 group">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
                      <Mail className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1 uppercase tracking-wider">E-mail</p>
                      <a href="mailto:contact@example.com" className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors">contact@example.com</a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6 group">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-purple-100 transition-all duration-300">
                      <MapPin className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1 uppercase tracking-wider">Adresse</p>
                      <span className="text-gray-600 dark:text-gray-400 leading-relaxed">Délégation Provinciale de La Santé,<br />Khenifra, Maroc</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 glass-card border-0 shadow-xl overflow-hidden gradient-bg text-white">
                <CardHeader>
                  <CardTitle className="text-2xl font-[family-name:var(--font-outfit)] text-white">Horaires</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 mt-4">
                  <div className="flex justify-between items-center pb-4 border-b border-white/20">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="font-medium">Lundi - Vendredi</span>
                    </div>
                    <span className="font-bold">8h00 - 17h00</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/20">
                    <span className="font-medium text-white/80">Samedi</span>
                    <span className="font-bold text-white/90">9h00 - 13h00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-white/60">Dimanche</span>
                    <span className="font-bold text-white/60">Fermé</span>
                  </div>

                  <div className="mt-8 pt-8 text-center">
                    <Button variant="secondary" className="w-full bg-white text-primary hover:bg-gray-50 font-bold h-12 rounded-xl" onClick={() => window.location.href = "mailto:contact@example.com"}>
                      Nous écrire
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
