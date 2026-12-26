"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, ArrowRight, FileText } from "lucide-react"
import ClientNavbar from "../components/ClientNavbar"

export default function DemandeAppareilPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [user, setUser] = useState<any>(null)
  const [appareillages, setAppareillages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  // Données du formulaire étape 1
  const [personalData, setPersonalData] = useState({
    email: "",
    sexe: "",
    adresse: "",
    dateNaissance: "",
    typeBeneficiaire: "",
    couvertureMedicale: "",
    typeHandicape: "",
  })

  // Fichiers étape 1
  const [files, setFiles] = useState({
    copieCin: null as File | null,
    copieAmo: null as File | null,
    copieCouvertureMedicale: null as File | null,
    copieCertificatHandicape: null as File | null,
  })

  // Données du formulaire étape 2
  const [appareilData, setAppareilData] = useState({
    appareillageId: "",
    quantite: 1,
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    fetchAppareillages()
  }, [router])

  const fetchAppareillages = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/beneficiaire/appareillages")
      if (response.ok) {
        const data = await response.json()
        setAppareillages(data)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des appareillages:", error)
    }
  }

  const handlePersonalDataChange = (field: string, value: string) => {
    setPersonalData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleFileChange = (field: string, file: File | null) => {
    setFiles((prev) => ({
      ...prev,
      [field]: file,
    }))
  }

  const handleAppareilDataChange = (field: string, value: string | number) => {
    setAppareilData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const validateStep1 = () => {
    const requiredFields = [
      "email",
      "sexe",
      "adresse",
      "dateNaissance",
      "typeBeneficiaire",
      "couvertureMedicale",
      "typeHandicape",
    ]
    const requiredFiles = ["copieCin", "copieAmo", "copieCouvertureMedicale", "copieCertificatHandicape"]

    for (const field of requiredFields) {
      if (!personalData[field as keyof typeof personalData]) {
        setError(`Le champ ${field} est obligatoire`)
        return false
      }
    }

    for (const file of requiredFiles) {
      if (!files[file as keyof typeof files]) {
        setError(`Le fichier ${file} est obligatoire`)
        return false
      }
    }

    return true
  }

  const validateStep2 = () => {
    if (!appareilData.appareillageId) {
      setError("Veuillez sélectionner un appareillage")
      return false
    }
    if (appareilData.quantite < 1) {
      setError("La quantité doit être au moins 1")
      return false
    }
    return true
  }

  const nextStep = () => {
    setError("")
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2)
    }
  }

  const prevStep = () => {
    setError("")
    setCurrentStep(1)
  }

  const uploadFile = async (file: File, type: string): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("type", type)

    const response = await fetch("http://localhost:8080/api/files/upload", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Erreur lors de l'upload du fichier ${type}`)
    }

    const result = await response.json()
    return result.filePath
  }

const submitDemande = async () => {
  if (!validateStep2()) return;

  setLoading(true);
  setError("");

  try {
    // Créer un FormData pour envoyer tous les fichiers et données
    const formData = new FormData();
    
    // Ajouter les fichiers
    if (files.copieCin) formData.append("copieCin", files.copieCin);
    if (files.copieAmo) formData.append("copieAmo", files.copieAmo);
    if (files.copieCouvertureMedicale) formData.append("copieCouvertureMedicale", files.copieCouvertureMedicale);
    if (files.copieCertificatHandicape) formData.append("copieCertificatHandicape", files.copieCertificatHandicape);
    
    // Ajouter les autres données
    formData.append("email", personalData.email);
    formData.append("sexe", personalData.sexe);
    formData.append("adresse", personalData.adresse);
    formData.append("dateNaissance", personalData.dateNaissance);
    formData.append("typeBeneficiaire", personalData.typeBeneficiaire);
    formData.append("couvertureMedicale", personalData.couvertureMedicale);
    formData.append("typeHandicape", personalData.typeHandicape);
    formData.append("appareillageId", appareilData.appareillageId.toString());
    formData.append("quantite", appareilData.quantite.toString());

    // Soumettre la demande
    const response = await fetch(`http://localhost:8080/api/beneficiaire/${user.id}/demandes-with-files`, {
      method: "POST",
      body: formData, // Pas besoin de Content-Type, le navigateur le fera automatiquement
    });

    const result = await response.json();

    if (result.success) {
      setSuccess("Votre demande a été soumise avec succès!");
      setTimeout(() => {
        router.push("/client/suivi-demandes");
      }, 2000);
    } else {
      setError(result.message || "Erreur lors de la soumission de la demande");
    }
  } catch (error) {
    setError("Erreur lors de la soumission de la demande");
    console.error("Erreur:", error);
  } finally {
    setLoading(false);
  }
};

  if (!user) {
    return <div>Chargement...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-slate-950">
      <div className="fixed inset-0 bg-grid-pattern opacity-5 -z-10" />
      <ClientNavbar />

      <div className="container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">
          {/* En-tête */}
          <div className="mb-10 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-outfit)] text-gray-900 dark:text-white mb-2">
              Demande d'appareillage médical
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Remplissez ce formulaire pour faire une demande d'appareillage médical</p>
          </div>

          {/* Indicateur d'étapes */}
          <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-bold shadow-md transition-all duration-300 ${
                  currentStep >= 1 ? "gradient-bg text-white" : "bg-white dark:bg-slate-800 text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-700"
                }`}
              >
                1
              </div>
              <div className={`flex-1 h-1.5 mx-4 rounded-full transition-all duration-500 ${currentStep >= 2 ? "bg-gradient-to-r from-blue-500 to-indigo-500" : "bg-gray-200 dark:bg-gray-800"}`}></div>
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-bold shadow-md transition-all duration-300 ${
                  currentStep >= 2 ? "gradient-bg text-white" : "bg-white dark:bg-slate-800 text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-gray-700"
                }`}
              >
                2
              </div>
            </div>
            <div className="flex justify-between mt-3 px-1 font-[family-name:var(--font-outfit)]">
              <span className={`text-sm font-semibold ${currentStep >= 1 ? "text-blue-600 dark:text-blue-400" : "text-gray-500"}`}>Informations personnelles</span>
              <span className={`text-sm font-semibold ${currentStep >= 2 ? "text-indigo-600 dark:text-indigo-400" : "text-gray-500"}`}>Choix de l'appareillage</span>
            </div>
          </div>

          {/* Messages */}
          {error && (
            <Alert className="mb-6 border-red-200 bg-red-50">
              <AlertDescription className="text-red-600">{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <AlertDescription className="text-green-600">{success}</AlertDescription>
            </Alert>
          )}

          {/* Étape 1: Informations personnelles */}
          {currentStep === 1 && (
            <Card className="glass-card border-0 shadow-xl overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="h-1 w-full bg-gradient-to-r from-blue-400 to-indigo-500" />
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-[family-name:var(--font-outfit)]">Informations personnelles et documents</CardTitle>
                <CardDescription>
                  Veuillez remplir vos informations personnelles et télécharger les documents requis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-medium">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={personalData.email}
                      onChange={(e) => handlePersonalDataChange("email", e.target.value)}
                      placeholder="contact@example.com"
                      className="h-11 bg-white/50 dark:bg-slate-800/50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="sexe">Sexe *</Label>
                    <Select
                      value={personalData.sexe}
                      onValueChange={(value) => handlePersonalDataChange("sexe", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez votre sexe" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Masculin</SelectItem>
                        <SelectItem value="F">Féminin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="dateNaissance">Date de naissance *</Label>
                    <Input
                      id="dateNaissance"
                      type="date"
                      value={personalData.dateNaissance}
                      onChange={(e) => handlePersonalDataChange("dateNaissance", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="typeBeneficiaire">Type de bénéficiaire *</Label>
                    <Select
                      value={personalData.typeBeneficiaire}
                      onValueChange={(value) => handlePersonalDataChange("typeBeneficiaire", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez le type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AYANT_DROIT">Ayant Droit</SelectItem>
                        <SelectItem value="ASSURE_AMO">Assuré AMO</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="adresse">Adresse *</Label>
                    <Input
                      id="adresse"
                      value={personalData.adresse}
                      onChange={(e) => handlePersonalDataChange("adresse", e.target.value)}
                      placeholder="Votre adresse complète"
                    />
                  </div>

                  <div>
                    <Label htmlFor="typeHandicape">Type d'handicap *</Label>
                    <Select
                      value={personalData.typeHandicape}
                      onValueChange={(value) => handlePersonalDataChange("typeHandicape", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez le type d'handicap" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MOTEUR">Moteur</SelectItem>
                        <SelectItem value="VISUEL">Visuel</SelectItem>
                        <SelectItem value="AUDITIF">Auditif</SelectItem>

                        <SelectItem value="MULTIPLE">Multiple</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="couvertureMedicale">Couverture médicale *</Label>
                    <Select
                      value={personalData.couvertureMedicale}
                      onValueChange={(value) => handlePersonalDataChange("couvertureMedicale", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez votre couverture" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CNSS">CNSS</SelectItem>
                        <SelectItem value="CNOPS">CNOPS</SelectItem>
                        <SelectItem value="AMO">AMO</SelectItem>
                        <SelectItem value="MUTUELLE">Mutuelle</SelectItem>
                        <SelectItem value="AUCUNE">Aucune</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Section des documents */}
                <div className="border-t border-gray-100 dark:border-gray-800 pt-8">
                  <h3 className="text-lg font-[family-name:var(--font-outfit)] font-bold mb-5 flex items-center text-gray-800 dark:text-gray-200">
                    <FileText className="w-5 h-5 mr-2 text-indigo-500" />
                    Documents requis
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-gray-50/80 dark:bg-slate-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                      <Label htmlFor="copieCin" className="font-medium text-gray-700 dark:text-gray-300">Copie CIN *</Label>
                      <div className="mt-2">
                        <Input
                          id="copieCin"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange("copieCin", e.target.files?.[0] || null)}
                          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200 dark:file:bg-blue-900/50 dark:file:text-blue-400 bg-white dark:bg-slate-900 border-gray-200 dark:border-gray-700 h-auto py-1.5"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="copieAmo">Copie AMO *</Label>
                      <div className="mt-1">
                        <Input
                          id="copieAmo"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange("copieAmo", e.target.files?.[0] || null)}
                          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="copieCouvertureMedicale">Copie couverture médicale *</Label>
                      <div className="mt-1">
                        <Input
                          id="copieCouvertureMedicale"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange("copieCouvertureMedicale", e.target.files?.[0] || null)}
                          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="copieCertificatHandicape">Certificat d'handicap *</Label>
                      <div className="mt-1">
                        <Input
                          id="copieCertificatHandicape"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange("copieCertificatHandicape", e.target.files?.[0] || null)}
                          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={nextStep} className="flex items-center gradient-bg border-0 hover:opacity-90 shadow-lg px-8 h-11 btn-shimmer">
                    Suivant
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Étape 2: Choix de l'appareillage */}
          {currentStep === 2 && (
            <Card className="glass-card border-0 shadow-xl overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="h-1 w-full bg-gradient-to-r from-blue-400 to-indigo-500" />
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-[family-name:var(--font-outfit)]">Choix de l'appareillage</CardTitle>
                <CardDescription>Sélectionnez l'appareillage médical dont vous avez besoin</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="appareillage">Appareillage *</Label>
                  <Select
                    value={appareilData.appareillageId}
                    onValueChange={(value) => handleAppareilDataChange("appareillageId", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un appareillage" />
                    </SelectTrigger>
                    <SelectContent>
                      {appareillages.map((appareil: any) => (
                        <SelectItem key={appareil.id} value={appareil.id.toString()}>
                          {appareil.type} - Disponible: {appareil.quantite}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantite" className="font-medium">Quantité *</Label>
                  <Input
                    id="quantite"
                    type="number"
                    min="1"
                    value={appareilData.quantite}
                    onChange={(e) => handleAppareilDataChange("quantite", Number.parseInt(e.target.value) || 1)}
                    placeholder="Nombre d'appareils demandés"
                    className="h-11 bg-white/50 dark:bg-slate-800/50 max-w-[200px]"
                  />
                </div>

                {/* Aperçu de l'appareillage sélectionné */}
                {appareilData.appareillageId && (
                  <div className="border border-blue-100 dark:border-blue-900/30 rounded-xl p-5 bg-blue-50/50 dark:bg-blue-900/10 mt-6">
                    <h4 className="font-[family-name:var(--font-outfit)] font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
                      <Package className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
                      Aperçu de votre sélection
                    </h4>
                    {(() => {
                      const selectedAppareil: any = appareillages.find(
                        (a: any) => a.id.toString() === appareilData.appareillageId,
                      )
                      return selectedAppareil ? (
                        <div className="flex items-start space-x-4">
                          {selectedAppareil.image && (
                            <img
                              src={`http://localhost:8080/api/files/appareillage-images/${selectedAppareil.image.split("/").pop()}`}
                              alt={selectedAppareil.type}
                              className="w-20 h-20 object-cover rounded"
                            />
                          )}
                          <div>
                            <h5 className="font-medium">{selectedAppareil.type}</h5>
                            <p className="text-sm text-gray-600">{selectedAppareil.description}</p>
                            <p className="text-sm text-gray-500 mt-1">Fournisseur: {selectedAppareil.fournisseur}</p>
                            <p className="text-sm text-gray-500">Quantité demandée: {appareilData.quantite}</p>
                          </div>
                        </div>
                      ) : null
                    })()}
                  </div>
                )}

                <div className="flex justify-between pt-6 border-t border-gray-100 dark:border-gray-800">
                  <Button variant="outline" onClick={prevStep} className="flex items-center h-11 px-6 hover:bg-gray-100 dark:hover:bg-slate-800">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Précédent
                  </Button>
                  <Button onClick={submitDemande} disabled={loading} className="flex items-center gradient-bg border-0 hover:opacity-90 shadow-lg px-8 h-11 btn-shimmer">
                    {loading ? "Envoi en cours..." : "Soumettre la demande"}
                    <FileText className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
