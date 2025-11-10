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

interface NutritionGridProps {
  food: Food
}

const NutrientCard = ({ label, value, unit, icon }: { label: string; value: number; unit: string; icon: string }) => (
  <div className="rounded-lg border border-border bg-card p-4">
    <div className="mb-3 flex items-center gap-2">
      <span className="text-2xl">{icon}</span>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
    <p className="text-2xl font-bold text-foreground">{value}</p>
    <p className="text-xs text-muted-foreground">{unit}</p>
  </div>
)

export default function NutritionGrid({ food }: NutritionGridProps) {
  const macroNutrients = [
    { label: "Fat", value: food.fat, unit: "g" },
    { label: "Fiber", value: food.fiber, unit: "g" },
    { label: "Sugar", value: food.sugar, unit: "g" },
  ]

  const minerals = [
    { label: "Sodium", value: food.sodium, unit: "mg" },
    { label: "Potassium", value: food.potassium, unit: "mg" },
    { label: "Calcium", value: food.calcium, unit: "mg" },
    { label: "Iron", value: food.iron, unit: "mg" },
  ]

  const vitamins = [
    { label: "Vitamin A", value: food.vitaminA, unit: "IU" },
    { label: "Vitamin C", value: food.vitaminC, unit: "mg" },
    { label: "Vitamin D", value: food.vitaminD, unit: "mcg" },
    { label: "Vitamin B12", value: food.vitaminB12, unit: "mcg" },
  ]

  return (
    <div className="space-y-8">
      {/* Macronutrients */}
      <Card>
        <CardHeader>
          <CardTitle>Macronutrients</CardTitle>
          <CardDescription>Fat, Fiber, and Sugar content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {macroNutrients.map((nutrient, idx) => (
              <NutrientCard
                key={idx}
                label={nutrient.label}
                value={nutrient.value}
                unit={nutrient.unit}
                icon={["🥑", "🌾", "🍬"][idx]}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Minerals */}
      <Card>
        <CardHeader>
          <CardTitle>Minerals</CardTitle>
          <CardDescription>Essential mineral content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-4">
            {minerals.map((mineral, idx) => (
              <NutrientCard
                key={idx}
                label={mineral.label}
                value={mineral.value}
                unit={mineral.unit}
                icon={["🧂", "🍌", "🥛", "⚔️"][idx]}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Vitamins */}
      <Card>
        <CardHeader>
          <CardTitle>Vitamins</CardTitle>
          <CardDescription>Fat-soluble and water-soluble vitamins</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-4">
            {vitamins.map((vitamin, idx) => (
              <NutrientCard
                key={idx}
                label={vitamin.label}
                value={vitamin.value}
                unit={vitamin.unit}
                icon={["🥕", "🍊", "☀️", "🧆"][idx]}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
