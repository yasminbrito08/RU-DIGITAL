
import { useState } from 'react'
import { CalendarCheck, Utensils } from 'lucide-react'
import { useAuth } from '../../../hooks/useAuth'
import {
  confirmMeal,
  findStudentByRegistration,
  getStudentConfirmations,
} from '../../../mocks/mealService'
import { getMockMeals } from '../../../mocks/mealData'

function MealConfirmation() {
  // Pego os dados do usuário que está logado no sistema.
  const { user } = useAuth()

  // Utilizo a matrícula do usuário para localizar o estudante nos dados de demonstração.
  const student = user ? findStudentByRegistration(user.login) : undefined

  // Busco as refeições disponíveis para o dia atual.
  const meals = getMockMeals()

  // Crio estados para exibir mensagens de sucesso e de erro na tela.
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Utilizo esse estado para atualizar a tela depois que uma refeição é confirmada.
  const [, setUpdated] = useState(0)

  // Busco as confirmações já realizadas pelo estudante.
  const confirmations = student
    ? getStudentConfirmations(student.id)
    : []

  // Essa função é executada quando o estudante clica no botão de confirmar.
  function handleConfirmation(mealId: string) {
    // Limpo as mensagens anteriores antes de realizar uma nova confirmação.
    setMessage('')
    setError('')

    // Verifico se consegui localizar o estudante nos dados de demonstração.
    if (!student) {
      setError('Estudante não encontrado na demonstração.')
      return
    }

    try {
      // Registro a confirmação da refeição para o estudante.
      confirmMeal(student.id, mealId)

      // Exibo uma mensagem informando que a operação foi realizada.
      setMessage('Refeição confirmada com sucesso!')

      // Atualizo a tela para mostrar que a refeição já foi confirmada.
      setUpdated((current) => current + 1)
    } catch (err) {
      // Caso aconteça algum problema, exibo a mensagem de erro correspondente.
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível confirmar a refeição.',
      )
    }
  }

  // Se o estudante não estiver nos dados de demonstração, mostro uma mensagem.
  if (!student) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-app-text">
          Estudante não encontrado
        </h1>
        <p className="mt-2 text-sm text-app-muted">
          Utilize uma matrícula cadastrada nos dados de demonstração.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Apresento o título e uma orientação para o estudante. */}
      <section>
        <h1 className="text-2xl font-bold text-student-primary">
          Confirmar refeição
        </h1>
        <p className="mt-2 text-sm text-app-muted">
          Escolha a refeição que deseja confirmar para hoje.
        </p>
      </section>

      {/* Exibo uma mensagem quando a confirmação é realizada com sucesso. */}
      {message && (
        <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {message}
        </p>
      )}

      {/* Exibo uma mensagem caso aconteça algum erro durante a confirmação. */}
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Organizo as refeições em cards, adaptando a quantidade de colunas ao tamanho da tela. */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {meals.map((meal) => {
          // Verifico se o estudante já confirmou essa refeição.
          const alreadyConfirmed = confirmations.some(
            (confirmation) => confirmation.mealId === meal.id,
          )

          return (
            <section key={meal.id} className="rounded-xl bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <Utensils className="text-student-primary" size={24} />

                {/* Identifico o tipo da refeição para apresentar o nome correspondente. */}
                <h2 className="text-lg font-semibold text-app-text">
                  {meal.type === 'LUNCH' ? 'Almoço' : 'Jantar'}
                </h2>
              </div>

              {/* Apresento os pratos que fazem parte da refeição. */}
              <p className="mb-4 text-sm text-app-muted">
                {meal.dishes.join(', ')}
              </p>

              {/* Permito confirmar a refeição e desabilito o botão se ela já foi confirmada. */}
              <button
                type="button"
                disabled={alreadyConfirmed}
                onClick={() => handleConfirmation(meal.id)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-student-primary px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                <CalendarCheck size={18} />
                {alreadyConfirmed ? 'Já confirmada' : 'Confirmar refeição'}
              </button>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default MealConfirmation
