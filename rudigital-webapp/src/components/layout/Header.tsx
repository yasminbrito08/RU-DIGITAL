import { Utensils } from 'lucide-react'

interface HeaderProps {
  role: 'student' | 'employee'
  title: string
}

function Header({ role, title }: HeaderProps) {
  const backgroundColor =
    role === 'student'
      ? 'bg-student-primary'
      : 'bg-employee-primary'

  return (
    <header className={`${backgroundColor} text-white px-6 py-4`}>
      <div className="flex items-center gap-3">
        <Utensils size={28} />

        <div>
          <h1 className="text-xl font-bold">RU Digital</h1>
          <p className="text-sm">{title}</p>
        </div>
      </div>
    </header>
  )
}

export default Header