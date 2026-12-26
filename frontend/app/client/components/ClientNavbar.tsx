"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, X, Home, Package, FileText, User, LogOut } from "lucide-react"

export default function ClientNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("userType")
    router.push("/")
  }

  const isActive = (path: string) => pathname === path

  return (
    <nav className="glass-nav border-b border-white/20 dark:border-slate-800/50 sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/client/dashboard" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md group-hover:shadow-lg transition-shadow duration-300">
              <img src="/logo.png" alt="Services Sociaux Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-2xl font-bold font-[family-name:var(--font-outfit)] gradient-text hidden sm:block">
              Services Sociaux
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              href="/client/dashboard"
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-full transition-all duration-300 ${
                isActive("/client/dashboard") 
                  ? "bg-blue-50/80 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold shadow-sm" 
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-50/50 dark:hover:bg-slate-800/50 hover:text-blue-600 font-medium"
              }`}
            >
              <Home className={`w-4 h-4 ${isActive("/client/dashboard") ? "animate-pulse-slow" : ""}`} />
              <span>Accueil</span>
            </Link>

            <Link
              href="/client/demande-appareil"
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-full transition-all duration-300 ${
                isActive("/client/demande-appareil") 
                  ? "bg-blue-50/80 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold shadow-sm" 
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-50/50 dark:hover:bg-slate-800/50 hover:text-blue-600 font-medium"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Demande d'appareil</span>
            </Link>

            <Link
              href="/client/suivi-demandes"
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-full transition-all duration-300 ${
                isActive("/client/suivi-demandes") 
                  ? "bg-blue-50/80 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold shadow-sm" 
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-50/50 dark:hover:bg-slate-800/50 hover:text-blue-600 font-medium"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Suivi des demandes</span>
            </Link>

            {/* Menu Profil */}
            <div className="pl-4 ml-2 border-l border-gray-200 dark:border-gray-700">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center space-x-2 rounded-full border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-blue-900/50 dark:hover:bg-blue-900/30 transition-all shadow-sm">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                      {user?.prenom?.charAt(0) || <User className="w-3 h-3" />}
                    </div>
                    <span className="font-medium">{user?.prenom}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 glass-card border-white/20 p-2">
                  <DropdownMenuItem asChild className="rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800">
                    <Link href="/client/profil" className="flex items-center w-full py-2">
                      <User className="w-4 h-4 mr-2 text-gray-500" />
                      <span className="font-medium">Mon profil</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="rounded-lg cursor-pointer text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-900/20 mt-1">
                    <div className="flex items-center w-full py-2">
                      <LogOut className="w-4 h-4 mr-2" />
                      <span className="font-medium">Déconnexion</span>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-blue-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 dark:border-slate-800 animate-fade-in">
            <div className="flex flex-col space-y-2 bg-white/50 dark:bg-slate-900/50 rounded-2xl p-3">
              <Link
                href="/client/dashboard"
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive("/client/dashboard") ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <Home className="w-5 h-5" />
                <span>Accueil</span>
              </Link>

              <Link
                href="/client/demande-appareil"
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive("/client/demande-appareil") ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <Package className="w-5 h-5" />
                <span>Demande d'appareil</span>
              </Link>

              <Link
                href="/client/suivi-demandes"
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive("/client/suivi-demandes") ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <FileText className="w-5 h-5" />
                <span>Suivi des demandes</span>
              </Link>

              <div className="h-px bg-gray-200 dark:bg-slate-700 my-2 mx-4" />

              <Link
                href="/client/profil"
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive("/client/profil") ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-600 hover:bg-gray-50"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <User className="w-5 h-5" />
                <span>Mon profil</span>
              </Link>

              <button 
                onClick={handleLogout} 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 text-left w-full transition-colors font-medium"
              >
                <LogOut className="w-5 h-5" />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
