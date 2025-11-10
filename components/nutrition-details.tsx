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

interface NutritionDetailsProps {
  food: Food
}

export default function NutritionDetails({ food }: NutritionDetailsProps) {
  return (
    <Card className="mb-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
      <CardHeader>
        <CardTitle className="text-3xl">{food.name}</CardTitle>
        <CardDescription className="text-base">{food.servingSize}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Calories</p>
            <p className="text-3xl font-bold text-primary">{food.calories}</p>
            <p className="text-xs text-muted-foreground">kcal</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Protein</p>
            <p className="text-3xl font-bold text-blue-600">{food.protein}g</p>
            <p className="text-xs text-muted-foreground">per serving</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Carbs</p>
            <p className="text-3xl font-bold text-orange-600">{food.carbs}g</p>
            <p className="text-xs text-muted-foreground">per serving</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
