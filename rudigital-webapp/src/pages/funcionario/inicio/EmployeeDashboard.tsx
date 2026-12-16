
import { Link } from 'react-router-dom'
import {
  CalendarCheck,
  Utensils,
  Users,
  ClipboardList,
  ScanLine,
  ChartColumn,
  ChevronRight,
} from 'lucide-react'
import Card from '../../../components/ui/Card'
import { getMealSummary } from '../../../mocks/mealService'

const quickActions = [
  {
    title: 'Cadastrar aluno',
    description: 'Cadastrar novos estudantes',
    icon: Users,
    path: '/funcionario/alunos',
  },
  {
    title: 'Cadastrar pratos',
    description: 'Gerenciar os pratos do RU',
    icon: Utensils,
    path: '/funcionario/pratos',
  },
  {
    title: 'Montar cardápio',
    description: 'Organizar as refeições',
    icon: ClipboardList,
    path: '/funcionario/cardapio',
  },
  {
    title: 'Registrar entrada',
    description: 'Registrar o consumo de refeições',
    icon: ScanLine,
    path: '/funcionario/entrada',
  },
  {
    title: 'Relatórios',
    description: 'Consultar dados de consumo',
    icon: ChartColumn,
    path: '/funcionario/relatorios',
  },
]

function EmployeeDashboard() {
  const { predictedMeals, completedMeals } = getMealSummary()

  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-employee-primary">
          Painel do funcionário
        </h1>

        <p className="mt-1 text-sm text-app-muted">
          Acompanhe as atividades do RU Digital.
        </p>

        <p className="mt-2 text-sm first-letter:uppercase text-app-muted">
          {currentDate}
        </p>
      </div>

      {/* Indicadores de refeições */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Resumo de hoje
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-employee-light p-3">
                <CalendarCheck
                  size={28}
                  className="text-employee-primary"
                />
              </div>

              <div>
                <p className="text-sm text-app-muted">
                  Refeições previstas
                </p>

                <p className="text-3xl font-bold text-employee-primary">
                  {predictedMeals}
                </p>

                <p className="text-xs text-app-muted">
                  Intenções confirmadas
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-employee-light p-3">
                <Utensils
                  size={28}
                  className="text-employee-primary"
                />
              </div>

              <div>
                <p className="text-sm text-app-muted">
                  Refeições realizadas
                </p>

                <p className="text-3xl font-bold text-employee-primary">
                  {completedMeals}
                </p>

                <p className="text-xs text-app-muted">
                  Entradas registradas
                </p>
              </div>
            </div>
          </Card>
        </div>

        <p className="text-xs text-app-muted">
          Indicadores calculados com dados simulados.
        </p>
      </section>

      {/* Atalhos para as funcionalidades */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Acesso rápido
        </h2>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon

            return (
              <Link
                key={action.path}
                to={action.path}
                className="group block rounded-xl focus-visible:outline-2
                  focus-visible:outline-employee-primary"
              >
                <Card
                  className="h-full transition
                    group-hover:border-employee-primary
                    group-hover:bg-employee-light"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-employee-light p-3">
                      <Icon
                        size={24}
                        className="text-employee-primary"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold">
                        {action.title}
                      </h3>

                      <p className="text-sm text-app-muted">
                        {action.description}
                      </p>
                    </div>

                    <ChevronRight
                      size={20}
                      className="text-app-muted"
                    />
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default EmployeeDashboard
