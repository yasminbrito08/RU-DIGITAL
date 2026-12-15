
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import StudentLayout from '../layouts/StudentLayout'
import EmployeeLayout from '../layouts/EmployeeLayout'

import StudentLogin from '../pages/aluno/login/StudentLogin'
import ProtectedRoute from '../components/auth/ProtectedRoute'

import Students from '../pages/funcionario/alunos/Students'
import EmployeeDashboard from '../pages/funcionario/inicio/EmployeeDashboard'
import EmployeeLogin from '../pages/funcionario/login/EmployeeLogin'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>RU Digital</h1>} />

        {/* Login do estudante */}
        <Route path="/aluno/login" element={<StudentLogin />} />

        {/* Área protegida do estudante */}
        <Route
          path="/aluno"
          element={
            <ProtectedRoute
              loginPath="/aluno/login"
              allowedRoles={['STUDENT']}
            />
          }
        >
          <Route element={<StudentLayout />}>
            <Route path="inicio" element={<h1>Início do estudante</h1>} />
            <Route path="cardapio" element={<h1>Cardápio do dia</h1>} />
            <Route path="confirmar" element={<h1>Confirmar refeição</h1>} />
            <Route path="confirmacoes" element={<h1>Minhas confirmações</h1>} />
            <Route path="historico" element={<h1>Histórico de refeições</h1>} />
          </Route>
        </Route>

        {/* Login do funcionário */}
        <Route path="/funcionario/login" element={<EmployeeLogin />} />

        {/* Área do funcionário */}
        <Route
          path="/funcionario"
          element={
            <ProtectedRoute
              loginPath="/funcionario/login"
              allowedRoles={['EMPLOYEE']}
            />
          }
        >
          <Route element={<EmployeeLayout />}>
            <Route path="inicio" element={<EmployeeDashboard />} />
            <Route path="alunos" element={<Students />} />
            <Route path="pratos" element={<h1>Cadastro de pratos</h1>} />
            <Route path="cardapio" element={<h1>Montar cardápio</h1>} />
            <Route path="entrada" element={<h1>Registrar entrada</h1>} />
            <Route path="relatorios" element={<h1>Relatórios de consumo</h1>} />
          </Route>
        </Route>

        {/* Página não encontrada */}
        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
