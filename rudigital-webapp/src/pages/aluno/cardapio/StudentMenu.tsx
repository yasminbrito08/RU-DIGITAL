
import { Utensils } from 'lucide-react'
import { getMockMeals } from '../../../mocks/mealData'

function StudentMenu() {
  const meals = getMockMeals()

  const today = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold text-student-primary">
          Cardápio do dia
        </h1>
        <p className="mt-2 text-sm text-app-muted">
          Confira as refeições disponíveis para {today}.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {meals.map((meal) => (
          <section
            key={meal.id}
            className="rounded-xl bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-app-background p-3">
                <Utensils className="text-student-primary" size={24} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-app-text">
                  {meal.type === 'LUNCH' ? 'Almoço' : 'Jantar'}
                </h2>
                <p className="text-sm text-app-muted">
                  Refeição do dia
                </p>
              </div>
            </div>

            <h3 className="mb-3 font-medium text-app-text">
              Pratos disponíveis
            </h3>

            <ul className="space-y-2">
              {meal.dishes.map((dish) => (
                <li
                  key={dish}
                  className="flex items-center gap-2 text-sm text-app-muted"
                >
                  <span className="h-2 w-2 rounded-full bg-student-primary" />
                  {dish}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export default StudentMenu
