
import { Link } from 'react-router-dom'
import { BookOpen, CalendarCheck, History, Utensils } from 'lucide-react'
import { useAuth } from '../../../hooks/useAuth'
import {
  findStudentByRegistration,
  getStudentConfirmations,
} from '../../../mocks/mealService'
import { getMockMeals } from '../../../mocks/mealData'

function StudentDashboard() {
  // Pego os dados do usuário que está logado no sistema.
  const { user } = useAuth()

  // Utilizo a matrícula do login para localizar o estudante nos dados de demonstração.
  const student = user
    ? findStudentByRegistration(user.login)
    : undefined

  // Busco as refeições disponíveis para o dia atual.
  const meals = getMockMeals()

  // Separo os identificadores das refeições disponíveis hoje.
  const todayMealIds = meals.map((meal) => meal.id)

  // Busco as confirmações realizadas pelo estudante logado.
  const confirmations = student
    ? getStudentConfirmations(student.id)
    : []

  // Contabilizo somente as confirmações referentes às refeições de hoje.
  const todayConfirmations = confirmations.filter((confirmation) =>
    todayMealIds.includes(confirmation.mealId),
  )

  // Formato a data atual para apresentar no padrão brasileiro.
  const today = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  // Caso não encontre o estudante, apresento uma mensagem explicativa.
  if (!student) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-app-text">
          Estudante não encontrado na demonstração
        </h1>
        <p className="mt-2 text-sm text-app-muted">
          Para utilizar as refeições simuladas, o login precisa ser igual
          a uma das matrículas cadastradas nos dados de demonstração.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Apresento a data atual e dou boas-vindas ao estudante pelo nome. */}
      <section>
        <p className="text-sm text-app-muted">{today}</p>
        <h1 className="mt-1 text-2xl font-bold text-student-primary">
          Olá, {student.name}!
        </h1>
        <p className="mt-2 text-app-muted">
          Bem-vindo à sua área do RU Digital.
        </p>
      </section>

      {/* Organizo os indicadores principais em cards. */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Mostro a quantidade de refeições disponíveis no dia. */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Utensils className="text-student-primary" size={24} />
            <h2 className="font-semibold text-app-text">
              Refeições de hoje
            </h2>
          </div>
          <p className="mt-3 text-3xl font-bold text-app-text">
            {meals.length}
          </p>
          <p className="text-sm text-app-muted">
            Refeições disponíveis no cardápio
          </p>
        </div>

        {/* Mostro quantas refeições o próprio estudante já confirmou hoje. */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <CalendarCheck className="text-student-primary" size={24} />
            <h2 className="font-semibold text-app-text">
              Confirmações de hoje
            </h2>
          </div>
          <p className="mt-3 text-3xl font-bold text-app-text">
            {todayConfirmations.length}
          </p>
          <p className="text-sm text-app-muted">
            Intenções de refeição registradas
          </p>
        </div>
      </section>

      {/* Crio atalhos para facilitar o acesso às principais funcionalidades do estudante. */}
      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-app-text">
          Acesso rápido
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            to="/aluno/cardapio"
            className="flex items-center gap-3 rounded-lg border border-app-border p-4 hover:bg-app-background"
          >
            <BookOpen className="text-student-primary" size={22} />
            <span className="font-medium text-app-text">Ver cardápio</span>
          </Link>

          <Link
            to="/aluno/confirmar"
            className="flex items-center gap-3 rounded-lg border border-app-border p-4 hover:bg-app-background"
          >
            <CalendarCheck className="text-student-primary" size={22} />
            <span className="font-medium text-app-text">Confirmar refeição</span>
          </Link>

          <Link
            to="/aluno/historico"
            className="flex items-center gap-3 rounded-lg border border-app-border p-4 hover:bg-app-background"
          >
            <History className="text-student-primary" size={22} />
            <span className="font-medium text-app-text">Ver histórico</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default StudentDashboard
