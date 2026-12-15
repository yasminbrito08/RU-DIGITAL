
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Header from '../../../components/layout/Header'
import Card from '../../../components/ui/Card'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useAuth } from '../../../hooks/useAuth'

function EmployeeLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!username.trim() || !password.trim()) {
      setError('Preencha o login e a senha.')
      return
    }

    try {
      setLoading(true)

      await login({
        login: username.trim(),
        password,
      })

      navigate('/funcionario/inicio')
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Não foi possível realizar o login.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-dvh bg-app-background">
      <Header role="employee" title="Área do funcionário" />

      <main className="flex justify-center px-4 py-10">
        <div className="w-full max-w-md">

          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-employee-primary">
              Bem-vindo!
            </h1>

            <p className="mt-2 text-sm text-app-muted">
              Entre com seus dados para acessar o painel do funcionário.
            </p>
          </div>

          <Card className="p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-semibold text-app-text">
              Entrar na conta
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <Input
                label="Login"
                profile="employee"
                placeholder="Digite seu login"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                required
              />

              <div className="relative">
                <Input
                  label="Senha"
                  profile="employee"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  className="pr-12"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-app-muted hover:text-app-text"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                >
                  {error}
                </p>
              )}

              <Button
                type="submit"
                profile="employee"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
          </Card>

          <p className="mt-6 text-center text-xs text-app-muted">
            RU Digital — Sistema de gerenciamento do Restaurante Universitário
          </p>

        </div>
      </main>
    </div>
  )
}

export default EmployeeLogin
