import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import BottomNavigation from '../components/layout/BottomNavigation'

function EmployeeLayout() {
  return (
    <div className="min-h-dvh bg-app-background">
      <Header role="employee" title="Área do funcionário" />

      <main className="mx-auto max-w-5xl px-4 pt-6 pb-24">
        <Outlet />
      </main>

      <BottomNavigation role="employee" />
    </div>
  )
}

export default EmployeeLayout