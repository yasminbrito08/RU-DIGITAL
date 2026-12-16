import { BrowserRouter, Routes, Route } from 'react-router-dom'

import StudentLayout from '../layouts/StudentLayout'
import EmployeeLayout from '../layouts/EmployeeLayout'

import StudentLogin from '../pages/aluno/login/StudentLogin'
import StudentDashboard from '../pages/aluno/inicio/StudentDashboard'
import StudentMenu from '../pages/aluno/cardapio/StudentMenu'
import MealConfirmation from '../pages/aluno/confirmar/MealConfirmation'
import MealHistory from '../pages/aluno/historico/MealHistory'

import ProtectedRoute from '../components/auth/ProtectedRoute'

import Students from '../pages/funcionario/alunos/Students'
import EmployeeDashboard from '../pages/funcionario/inicio/EmployeeDashboard'
import EmployeeLogin from '../pages/funcionario/login/EmployeeLogin'

import MealEntry from '../pages/funcionario/entrada/MealEntry'
import Home from '../pages/home/Home'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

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
            <Route path="inicio" element={<StudentDashboard />} />
            <Route path="cardapio" element={<StudentMenu />} />
            <Route path="confirmar" element={<MealConfirmation />} />
            <Route path="confirmacoes" element={<MealHistory />} />
            <Route path="historico" element={<MealHistory />} />
          </Route>
        </Route>

        {/* Login do funcionário */}
        <Route path="/funcionario/login" element={<EmployeeLogin />} />

        {/* Área protegida do funcionário */}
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
            <Route path="entrada" element={<MealEntry />} />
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
