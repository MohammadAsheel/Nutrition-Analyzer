"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Food {
  id: string
  name: string
  servingSize: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  sugar: number
  sodium: number
  potassium: number
  calcium: number
  iron: number
  vitaminA: number
  vitaminC: number
  vitaminD: number
  vitaminB12: number
}

interface FoodSearchProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  foods: Food[]
  selectedFood: Food | null
  onFoodSelect: (food: Food) => void
}

export default function FoodSearch({ searchTerm, onSearchChange, foods, selectedFood, onFoodSelect }: FoodSearchProps) {
  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Search Food</CardTitle>
        <CardDescription>Type any food name to find nutrition info</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Input
            placeholder="Enter food name (e.g., Idli, Biryani, Paneer Curry...)"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full"
            autoFocus
          />
          {searchTerm && foods.length === 0 && (
            <p className="text-xs text-red-600">No matching foods found. Please try another name.</p>
          )}
          {searchTerm && foods.length > 0 && <p className="text-xs text-green-600">{foods.length} match(es) found</p>}
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {foods.length > 0 ? (
            foods.map((food) => (
              <Button
                key={food.id}
                variant={selectedFood?.id === food.id ? "default" : "outline"}
                className="w-full justify-start text-left"
                onClick={() => onFoodSelect(food)}
              >
                <div className="flex-1">
                  <div className="font-medium">{food.name}</div>
                  <div className="text-xs opacity-75">{food.servingSize}</div>
                </div>
              </Button>
            ))
          ) : searchTerm ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              Food not in database. Try searching for similar items.
            </p>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">Start typing to search foods...</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
