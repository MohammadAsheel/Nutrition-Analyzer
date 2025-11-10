"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import Header from "@/components/header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FoodSearch from "@/components/food-search"
import NutritionGrid from "@/components/nutrition-grid"
import { Spinner } from "@/components/ui/spinner"

export default function HomePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Spinner />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Nutrition Analyzer</h2>
            <p className="text-muted-foreground">Search for foods and discover their nutrition facts</p>
          </div>

          <Tabs defaultValue="analyzer" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3 bg-secondary">
              <TabsTrigger
                value="analyzer"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Analyzer
              </TabsTrigger>
              <TabsTrigger
                value="trending"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                Trending
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="analyzer" className="mt-8 space-y-8">
              <FoodSearch />
              <NutritionGrid />
            </TabsContent>

            <TabsContent value="trending" className="mt-8">
              <div className="rounded-lg border border-border bg-card p-8 text-center">
                <p className="text-muted-foreground">Trending foods will appear here</p>
              </div>
            </TabsContent>

            <TabsContent value="history" className="mt-8">
              <div className="rounded-lg border border-border bg-card p-8 text-center">
                <p className="text-muted-foreground">Your search history will appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </>
  )
}
