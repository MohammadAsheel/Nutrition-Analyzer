"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface AuthContextType {
  user: { email: string } | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  signup: (email: string, password: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("nutritrace_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (err) {
        localStorage.removeItem("nutritrace_user")
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setError(null)
    if (!email || !password) {
      throw new Error("Email and password are required")
    }
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters")
    }
    // Mock authentication - accept any valid email/password combo
    const userData = { email }
    localStorage.setItem("nutritrace_user", JSON.stringify(userData))
    setUser(userData)
  }

  const signup = async (email: string, password: string) => {
    setError(null)
    if (!email || !password) {
      throw new Error("Email and password are required")
    }
    if (!email.includes("@")) {
      throw new Error("Please enter a valid email")
    }
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters")
    }
    // Mock signup - store user in localStorage
    const userData = { email }
    localStorage.setItem("nutritrace_user", JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem("nutritrace_user")
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, error, login, logout, signup }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
