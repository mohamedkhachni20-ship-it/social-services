"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getUser, getUserType } from "@/app/utils/auth"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: "ADMIN" | "BENEFICIAIRE"
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const router = useRouter()

  useEffect(() => {
    const user = getUser()
    const userType = getUserType()

    if (!user) {
      router.push("/auth/login")
      return
    }

    if (requiredRole && userType !== requiredRole) {
      // Rediriger vers la page appropriée selon le rôle
      if (userType === "ADMIN") {
        router.push("/admin/dashboard")
      } else {
        router.push("/client/dashboard")
      }
      return
    }
  }, [router, requiredRole])

  return <>{children}</>
}
