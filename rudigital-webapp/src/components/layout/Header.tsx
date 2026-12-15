
import { LogOut } from 'lucide-react'
import Logo from '../ui/Logo'

interface HeaderProps {
  role: 'student' | 'employee'
  title: string
  onLogout?: () => void
  loggingOut?: boolean
}

function Header({
  role,
  title,
  onLogout,
  loggingOut = false,
}: HeaderProps) {
  const isStudent = role === 'student'

  const areaColor = isStudent
    ? 'text-student-primary'
    : 'text-employee-primary'

  const borderColor = isStudent
    ? 'bg-student-primary'
    : 'bg-employee-primary'

  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Logo className="max-w-[45%]" />

        <div className="flex items-center gap-3">
          <span
            className={`text-right text-xs font-semibold sm:text-sm ${areaColor}`}
          >
            {title}
          </span>

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              disabled={loggingOut}
              title="Sair da conta"
              aria-label="Sair da conta"
              className="flex items-center gap-2 rounded-lg border border-app-border px-3 py-2 text-sm text-app-muted transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
            >
              <LogOut size={18} />

              <span className="hidden sm:inline">
                {loggingOut ? 'Saindo...' : 'Sair'}
              </span>
            </button>
          )}
        </div>
      </div>

      <div className={`h-1 ${borderColor}`} />
    </header>
  )
}

export default Header
