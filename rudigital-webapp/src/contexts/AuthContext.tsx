
import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from 'react'

import {
  authService,
  type LoginRequest,
  type User,
} from '../services/authService'

interface AuthContextData {
  user: User | null
  loading: boolean
  login: (data: LoginRequest) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData,
)

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Verifica se existe uma sessão válida ao abrir o sistema
  const checkSession = useCallback(async () => {
    try {
      const userData = await authService.getMe()
      setUser(userData)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkSession()
  }, [checkSession])

  // Realiza o login e busca os dados do usuário
  async function login(data: LoginRequest) {
    await authService.login(data)

    const userData = await authService.getMe()
    setUser(userData)
  }

  // Encerra a sessão
  async function logout() {
    try {
      await authService.logout()
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
