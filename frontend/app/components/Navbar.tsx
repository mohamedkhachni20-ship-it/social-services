"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <nav className="glass-nav fixed top-0 w-full z-50 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
              <img src="/logo.png" alt="Services Sociaux Logo" className="w-full h-full object-contain p-1 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="text-2xl font-bold font-[family-name:var(--font-outfit)] bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">Services Sociaux</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['home', 'services', 'events', 'about', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="relative text-gray-600 dark:text-gray-300 hover:text-primary font-medium text-sm uppercase tracking-wider transition-colors py-2 group"
              >
                {section === 'home' ? 'Accueil' : section === 'events' ? 'Événements' : section === 'about' ? 'À propos' : section}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            <Button
              onClick={() => router.push("/auth/login")}
              className="rounded-full px-6 gradient-bg shadow-md glow-shadow hover:scale-105 transition-all duration-300 btn-shimmer"
            >
              Se connecter
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-primary transition-colors p-2 rounded-lg bg-gray-50 dark:bg-slate-800">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 dark:border-gray-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg absolute left-0 w-full px-4 shadow-xl animate-fade-in-up origin-top">
            <div className="flex flex-col space-y-2">
              {['home', 'services', 'events', 'about', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-gray-600 dark:text-gray-300 hover:text-primary hover:bg-gray-50 dark:hover:bg-slate-800 text-left px-4 py-3 rounded-lg transition-colors font-medium"
                >
                  {section === 'home' ? 'Accueil' : section === 'events' ? 'Événements' : section === 'about' ? 'À propos' : section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
              <div className="pt-4 pb-2 px-2">
                <Button onClick={() => router.push("/auth/login")} className="w-full gradient-bg rounded-xl h-12 shadow-md">
                  Se connecter
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
