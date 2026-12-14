import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StudentLayout from '../layouts/StudentLayout'
import EmployeeLayout from '../layouts/EmployeeLayout'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>RU Digital</h1>} />

        {/* Rotas de login */}
        <Route path="/aluno/login" element={<h1>Login do estudante</h1>} />
        <Route path="/funcionario/login" element={<h1>Login do funcionário</h1>} />

        {/* Área do estudante */}
        <Route path="/aluno" element={<StudentLayout />}>
          <Route path="inicio" element={<h1>Início do estudante</h1>} />
          <Route path="cardapio" element={<h1>Cardápio do dia</h1>} />
          <Route path="confirmar" element={<h1>Confirmar refeição</h1>} />
          <Route path="confirmacoes" element={<h1>Minhas confirmações</h1>} />
          <Route path="historico" element={<h1>Histórico de refeições</h1>} />
        </Route>

        {/* Área do funcionário */}
        <Route path="/funcionario" element={<EmployeeLayout />}>
          <Route path="inicio" element={<h1>Painel do funcionário</h1>} />
          <Route path="alunos" element={<h1>Cadastro de alunos</h1>} />
          <Route path="pratos" element={<h1>Cadastro de pratos</h1>} />
          <Route path="cardapio" element={<h1>Montar cardápio</h1>} />
          <Route path="entrada" element={<h1>Registrar entrada</h1>} />
          <Route path="relatorios" element={<h1>Relatórios de consumo</h1>} />
        </Route>

        {/* Página não encontrada */}
        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes