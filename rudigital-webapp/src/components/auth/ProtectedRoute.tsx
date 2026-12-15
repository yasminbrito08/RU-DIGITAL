
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import type { User } from '../../services/authService'

interface ProtectedRouteProps {
  loginPath: string
  allowedRoles?: User['userType'][]
}

function ProtectedRoute({
  loginPath,
  allowedRoles,
}: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Aguarda a verificação da sessão
  if (loading) {
    return <p>Verificando sessão...</p>
  }

  // Redireciona quem não está autenticado
  if (!user) {
    return (
      <Navigate
        to={loginPath}
        state={{ from: location }}
        replace
      />
    )
  }

  // Impede o acesso de perfis não autorizados
  if (allowedRoles && !allowedRoles.includes(user.userType)) {
    return <p>Acesso não autorizado.</p>
  }

  return <Outlet />
}

export default ProtectedRoute
