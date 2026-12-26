export const getUser = () => {
  if (typeof window !== "undefined") {
    const userData = localStorage.getItem("user")
    return userData ? JSON.parse(userData) : null
  }
  return null
}

export const getUserType = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("userType")
  }
  return null
}

export const isAuthenticated = () => {
  return getUser() !== null
}

export const isAdmin = () => {
  return getUserType() === "ADMIN"
}

export const isBeneficiaire = () => {
  return getUserType() === "BENEFICIAIRE"
}

export const logout = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
    localStorage.removeItem("userType")
  }
}

export const redirectBasedOnRole = (router: any) => {
  const userType = getUserType()

  if (userType === "ADMIN") {
    router.push("/admin/dashboard")
  } else if (userType === "BENEFICIAIRE") {
    router.push("/client/dashboard")
  } else {
    router.push("/auth/login")
  }
}
