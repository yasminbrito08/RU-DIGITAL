import { Link } from 'react-router-dom'
import { GraduationCap, Users, ArrowRight } from 'lucide-react'
import Logo from '../../components/ui/Logo'

function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-app-background">

      {/* Cabeçalho institucional */}
      <header className="border-b-4 border-student-primary bg-white shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Logo className="max-w-[55%]" />

          <span className="text-right text-sm font-medium text-app-muted">
            Projeto Integrador
          </span>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-6 py-12">

        <section className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-student-primary">
            Restaurante Universitário
          </p>

          <h1 className="text-3xl font-bold text-app-text sm:text-4xl">
            Bem-vindo ao RU Digital!
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-app-muted">
            Uma proposta de gestão inteligente para o
            Restaurante Universitário do IFCE.
          </p>

          <p className="mt-2 text-sm text-app-muted">
            Selecione seu perfil para continuar.
          </p>
        </section>

        {/* Escolha do perfil */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">

          {/* Área do estudante */}
          <div className="flex flex-col items-center rounded-2xl border border-app-border bg-white p-8 text-center shadow-sm transition hover:shadow-md">

            <div className="mb-5 rounded-full bg-student-light p-5">
              <GraduationCap
                size={36}
                className="text-student-primary"
              />
            </div>

            <h2 className="text-2xl font-bold text-student-primary">
              Estudante
            </h2>

            <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-app-muted">
              Consulte o cardápio, confirme suas refeições
              e acompanhe seu histórico.
            </p>

            <Link
              to="/aluno/login"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-student-primary px-5 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Acessar área do aluno
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Área do funcionário */}
          <div className="flex flex-col items-center rounded-2xl border border-app-border bg-white p-8 text-center shadow-sm transition hover:shadow-md">

            <div className="mb-5 rounded-full bg-employee-light p-5">
              <Users
                size={36}
                className="text-employee-primary"
              />
            </div>

            <h2 className="text-2xl font-bold text-employee-primary">
              Funcionário
            </h2>

            <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-app-muted">
              Gerencie estudantes e acompanhe
              o fluxo de refeições do RU.
            </p>

            <Link
              to="/funcionario/login"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-employee-primary px-5 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Acessar área do funcionário
              <ArrowRight size={18} />
            </Link>
          </div>

        </section>
      </main>

      {/* Rodapé institucional */}
      <footer className="border-t border-app-border px-6 py-6 text-center text-sm text-app-muted">
        <p className="font-medium">
          RU Digital — Projeto Integrador
        </p>

        <p className="mt-1">
          IFCE | Análise e Desenvolvimento de Sistemas
        </p>

        <p className="mt-2 text-xs">
          Versão demonstrativa · Prova de conceito
        </p>
      </footer>

    </div>
  )
}

export default Home
