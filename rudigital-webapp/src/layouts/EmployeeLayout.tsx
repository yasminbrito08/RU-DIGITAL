
import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

import Header from '../components/layout/Header'
import BottomNavigation from '../components/layout/BottomNavigation'
import { useAuth } from '../hooks/useAuth'

function EmployeeLayout() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const [loggingOut, setLoggingOut] = useState(false)

  async function handleLogout() {
    try {
      setLoggingOut(true)

      await logout()

      navigate('/funcionario/login', {
        replace: true,
      })
    } catch (error) {
      console.error('Erro ao encerrar a sessão:', error)

      window.alert(
        'Não foi possível confirmar o encerramento da sessão no servidor.',
      )

      navigate('/funcionario/login', {
        replace: true,
      })
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <div className="min-h-dvh bg-app-background">
      <Header
        role="employee"
        title="Área do funcionário"
        onLogout={handleLogout}
        loggingOut={loggingOut}
      />

      <main className="mx-auto max-w-5xl px-4 pt-6 pb-24">
        <Outlet />
      </main>

      <BottomNavigation role="employee" />
    </div>
  )
}

export default EmployeeLayout
