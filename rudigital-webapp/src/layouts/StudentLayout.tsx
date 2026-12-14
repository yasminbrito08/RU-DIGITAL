import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import BottomNavigation from '../components/layout/BottomNavigation'

function StudentLayout() {
  return (
    <div className="min-h-dvh bg-app-background">
      <Header role="student" title="Área do estudante" />

      <main className="mx-auto max-w-5xl px-4 pt-6 pb-24">
        <Outlet />
      </main>

      <BottomNavigation role="student" />
    </div>
  )
}

export default StudentLayout