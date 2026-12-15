
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Header from '../../../components/layout/Header'
import Card from '../../../components/ui/Card'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { useAuth } from '../../../hooks/useAuth'

function StudentLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [matricula, setMatricula] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!matricula.trim() || !password) {
      setError('Preencha a matrícula e a senha.')
      return
    }

    try {
      setLoading(true)

      await login({
        login: matricula.trim(),
        password,
      })

      navigate('/aluno/inicio')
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
      <Header role="student" title="Área do estudante" />

      <main className="flex justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-student-primary">
              Bem-vindo!
            </h1>

            <p className="mt-2 text-sm text-app-muted">
              Entre com seus dados para acessar o RU Digital.
            </p>
          </div>

          <Card className="p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-semibold text-app-text">
              Entrar na conta
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <Input
                label="Matrícula"
                profile="student"
                placeholder="Digite sua matrícula"
                value={matricula}
                onChange={(event) => setMatricula(event.target.value)}
                autoComplete="username"
                required
              />

              <div className="relative">
                <Input
                  label="Senha"
                  profile="student"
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
                profile="student"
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

export default StudentLogin
