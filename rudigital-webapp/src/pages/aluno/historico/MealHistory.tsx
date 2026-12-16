
import { History, CalendarCheck, Utensils } from 'lucide-react'
import { useAuth } from '../../../hooks/useAuth'
import {
  findStudentByRegistration,
  getStudentConfirmations,
  getStudentEntries,
} from '../../../mocks/mealService'

function MealHistory() {
  const { user } = useAuth()

  const student = user
    ? findStudentByRegistration(user.login)
    : undefined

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

  const confirmations = getStudentConfirmations(student.id)
  const entries = getStudentEntries(student.id)

  const history = [
    ...confirmations.map((item) => ({
      id: item.id,
      type: 'Confirmação',
      mealId: item.mealId,
      date: item.confirmedAt,
      icon: CalendarCheck,
    })),
    ...entries.map((item) => ({
      id: item.id,
      type: 'Entrada no RU',
      mealId: item.mealId,
      date: item.registeredAt,
      icon: Utensils,
    })),
  ].sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  function getMealName(mealId: string) {
    return mealId.endsWith('-lunch') ? 'Almoço' : 'Jantar'
  }

  return (
    <div className="space-y-6">
      <section>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-student-primary">
          <History size={26} />
          Histórico de refeições
        </h1>
        <p className="mt-2 text-sm text-app-muted">
          Consulte suas confirmações e entradas registradas no RU.
        </p>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex justify-between gap-3">
          <div>
            <h2 className="font-semibold text-app-text">
              {student.name}
            </h2>
            <p className="text-sm text-app-muted">
              Matrícula: {student.registrationNumber}
            </p>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-student-primary">
              {history.length}
            </p>
            <p className="text-xs text-app-muted">Registros</p>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="py-8 text-center">
            <History className="mx-auto mb-3 text-app-muted" size={36} />
            <p className="font-medium text-app-text">
              Nenhum registro encontrado
            </p>
            <p className="mt-1 text-sm text-app-muted">
              Suas confirmações e entradas aparecerão aqui.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-app-border">
            {history.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 py-4"
                >
                  <div className="rounded-lg bg-app-background p-3">
                    <Icon size={22} className="text-student-primary" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-app-text">
                      {item.type} — {getMealName(item.mealId)}
                    </p>
                    <p className="text-sm text-app-muted">
                      {new Date(item.date).toLocaleString('pt-BR')}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

export default MealHistory
