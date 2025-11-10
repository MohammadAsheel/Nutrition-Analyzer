"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { User, Mail, LogOut, Edit2, CheckCircle } from "lucide-react"

interface AuthUser {
  name: string
  email: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    name: "",
    email: "",
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is authenticated
    const authUser = localStorage.getItem("authUser")
    if (!authUser) {
      router.push("/login")
      return
    }

    const userData = JSON.parse(authUser)
    setUser(userData)
    setEditData(userData)
    setLoading(false)
  }, [router])

  const handleSaveChanges = () => {
    localStorage.setItem("authUser", JSON.stringify(editData))
    setUser(editData)
    setIsEditing(false)
  }

  const handleLogout = () => {
    localStorage.removeItem("authUser")
    router.push("/login")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    })
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-blue-50 dark:to-slate-950">
        <div className="text-muted-foreground">Loading...</div>
      </main>
    )
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-blue-50 dark:to-slate-950 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
          <p className="text-muted-foreground mt-2">Manage your account settings</p>
        </div>

        {/* Profile Card */}
        <Card className="border border-border shadow-lg mb-6">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>{user.name}</CardTitle>
                  <CardDescription>{user.email}</CardDescription>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)} className="gap-2">
                {isEditing ? "Cancel" : <Edit2 className="h-4 w-4" />}
                {isEditing ? "Cancel" : "Edit"}
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {isEditing ? (
              <>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Full Name
                    </label>
                    <Input id="name" name="name" type="text" value={editData.name} onChange={handleChange} />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email Address
                    </label>
                    <Input id="email" name="email" type="email" value={editData.email} onChange={handleChange} />
                  </div>
                </div>

                <Button onClick={handleSaveChanges} className="w-full bg-primary hover:bg-primary/90 gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Save Changes
                </Button>
              </>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="font-medium text-foreground">{user.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Email Address</p>
                    <p className="font-medium text-foreground">{user.email}</p>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-sm text-muted-foreground mb-2">Account Status</p>
                  <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-200 px-3 py-1.5 rounded-full text-sm font-medium">
                    <CheckCircle className="h-4 w-4" />
                    Active
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card className="border border-border shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/" className="block">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                ← Back to Home
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="w-full justify-start gap-2 text-red-600 dark:text-red-400 hover:text-red-700 bg-transparent"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </CardContent>
        </Card>

        {/* Account Info */}
        <Card className="border border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>✓ Email verified and active</p>
            <p>✓ Two-factor authentication available</p>
            <p>✓ Account security is your responsibility</p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
