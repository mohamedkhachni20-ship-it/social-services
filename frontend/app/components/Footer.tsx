import { Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-300 py-16 overflow-hidden border-t border-slate-800">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl p-1 shadow-lg">
                <img src="/logo.png" alt="Services Sociaux Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-white">Services Sociaux</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed">
              Votre partenaire de confiance pour l'accès aux appareillages médicaux et services sociaux. Nous nous
              engageons à améliorer la qualité de vie de tous nos bénéficiaires de manière inclusive et transparente.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-[family-name:var(--font-outfit)] text-white flex items-center">
              <span className="w-8 h-1 bg-primary rounded-full mr-3"></span>
              Liens rapides
            </h3>
            <ul className="space-y-3">
              {['services', 'events', 'about', 'contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link}`} 
                    className="text-slate-400 hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-primary mr-3 transition-colors"></span>
                    {link === 'events' ? 'Événements' : link === 'about' ? 'À propos' : link.charAt(0).toUpperCase() + link.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-[family-name:var(--font-outfit)] text-white flex items-center">
              <span className="w-8 h-1 bg-primary rounded-full mr-3"></span>
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="w-5 h-5 mr-3 text-primary mt-0.5" />
                <div className="flex flex-col text-slate-400">
                  <span>+212 5XX XX XX XX</span>
                  <span>+212 5XX XX XX XX</span>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-primary" />
                <span className="text-slate-400">contact@example.com</span>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-primary mt-0.5" />
                <span className="text-slate-400 leading-relaxed">Délégation Provinciale de La Santé,<br/>Khenifra, Maroc</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} - Ministère de la Santé et de la Protection Sociale.</p>
          <p className="mt-2 md:mt-0">Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
