"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, X, Home, Calendar, Package, Users, User, LogOut } from "lucide-react"

export default function AdminNavbar() {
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
    <nav className="glass-nav sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/admin/dashboard" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-white rounded-xl p-1 shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
              <img src="/logo.png" alt="Services Sociaux Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-xl font-bold font-[family-name:var(--font-outfit)] bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">Admin Portal</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/admin/dashboard"
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive("/admin/dashboard") 
                  ? "bg-blue-50 text-blue-700 font-semibold shadow-sm dark:bg-blue-900/30 dark:text-blue-300" 
                  : "text-gray-600 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-slate-800"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Accueil</span>
            </Link>

            <Link
              href="/admin/evenements"
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive("/admin/evenements") 
                  ? "bg-blue-50 text-blue-700 font-semibold shadow-sm dark:bg-blue-900/30 dark:text-blue-300" 
                  : "text-gray-600 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-slate-800"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Événements</span>
            </Link>

            <Link
              href="/admin/appareillages"
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive("/admin/appareillages") 
                  ? "bg-blue-50 text-blue-700 font-semibold shadow-sm dark:bg-blue-900/30 dark:text-blue-300" 
                  : "text-gray-600 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-slate-800"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Appareillages</span>
            </Link>

            <Link
              href="/admin/beneficiaires"
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive("/admin/beneficiaires") 
                  ? "bg-blue-50 text-blue-700 font-semibold shadow-sm dark:bg-blue-900/30 dark:text-blue-300" 
                  : "text-gray-600 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-slate-800"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Bénéficiaires</span>
            </Link>

            {/* Menu Profil */}
            <div className="pl-4 ml-4 border-l border-gray-200 dark:border-gray-700">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-full pl-2 pr-4 py-1 h-auto">
                    <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white shadow-sm">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-sm">{user?.prenom}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 glass-card border-0 mt-2">
                  <DropdownMenuItem asChild className="cursor-pointer py-2 focus:bg-gray-50 dark:focus:bg-slate-800">
                    <Link href="/admin/profil" className="flex items-center">
                      <User className="w-4 h-4 mr-3 text-gray-500" />
                      Mon profil
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer py-2 text-red-600 focus:bg-red-50 dark:focus:bg-red-900/20 focus:text-red-700">
                    <LogOut className="w-4 h-4 mr-3" />
                    Déconnexion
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
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                href="/admin/dashboard"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                <Home className="w-4 h-4" />
                <span>Accueil</span>
              </Link>

              <Link
                href="/admin/evenements"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                <Calendar className="w-4 h-4" />
                <span>Gestion des événements</span>
              </Link>

              <Link
                href="/admin/appareillages"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                <Package className="w-4 h-4" />
                <span>Gestion des appareillages</span>
              </Link>

              <Link
                href="/admin/beneficiaires"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                <Users className="w-4 h-4" />
                <span>Gestion des bénéficiaires</span>
              </Link>

              <Link
                href="/admin/profil"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                <User className="w-4 h-4" />
                <span>Mon profil</span>
              </Link>

              <button onClick={handleLogout} className="flex items-center space-x-2 text-red-600 text-left">
                <LogOut className="w-4 h-4" />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
