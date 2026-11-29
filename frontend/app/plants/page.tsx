import PlantRecommendations from "@/plant_recommendations/Plant_RecommendationsComponent"

export const metadata = { title: "Plant recommendations | Verdant Green" }

export default function PlantsPage() {
  return (
    <main className="bg-gray-50 py-8">
      <PlantRecommendations />
    </main>
  )
}
