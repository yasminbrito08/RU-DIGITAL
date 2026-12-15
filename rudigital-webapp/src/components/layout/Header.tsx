import Logo from '../ui/Logo'

interface HeaderProps {
  role: 'student' | 'employee'
  title: string
}

function Header({ role, title }: HeaderProps) {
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

        <span
          className={`text-right text-xs font-semibold sm:text-sm ${areaColor}`}
        >
          {title}
        </span>
      </div>

      <div className={`h-1 ${borderColor}`} />
    </header>
  )
}

export default Header