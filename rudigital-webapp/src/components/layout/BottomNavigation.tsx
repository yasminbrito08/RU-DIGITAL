import { NavLink } from 'react-router-dom'
import {
  House,
  Utensils,
  CalendarCheck,
  History,
  Users,
  ClipboardList,
  ScanLine,
  ChartColumn,
} from 'lucide-react'

interface BottomNavigationProps {
  role: 'student' | 'employee'
}

const studentLinks = [
  { label: 'Início', path: '/aluno/inicio', icon: House },
  { label: 'Cardápio', path: '/aluno/cardapio', icon: Utensils },
  { label: 'Confirmar', path: '/aluno/confirmar', icon: CalendarCheck },
  { label: 'Histórico', path: '/aluno/historico', icon: History },
]

const employeeLinks = [
  { label: 'Início', path: '/funcionario/inicio', icon: House },
  { label: 'Alunos', path: '/funcionario/alunos', icon: Users },
  { label: 'Cardápio', path: '/funcionario/cardapio', icon: ClipboardList },
  { label: 'Entrada', path: '/funcionario/entrada', icon: ScanLine },
  { label: 'Relatórios', path: '/funcionario/relatorios', icon: ChartColumn },
]

function BottomNavigation({ role }: BottomNavigationProps) {
  const links = role === 'student' ? studentLinks : employeeLinks

  const activeColor =
    role === 'student'
      ? 'text-student-primary'
      : 'text-employee-primary'

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-app-border bg-white">
      <div className="mx-auto flex max-w-5xl justify-around">
        {links.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 px-1 py-3 text-xs ${
                isActive
                  ? `${activeColor} font-semibold`
                  : 'text-app-muted'
              }`
            }
          >
            <Icon size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default BottomNavigation