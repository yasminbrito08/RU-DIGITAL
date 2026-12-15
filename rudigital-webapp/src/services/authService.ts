
import { apiRequest } from './api'

export interface LoginRequest {
  login: string
  password: string
}

export interface User {
  userId: string
  login: string
  userType: 'STUDENT' | 'EMPLOYEE' | 'ADMIN'
}

// Realiza o login
async function login(data: LoginRequest): Promise<void> {
  await apiRequest<void>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// Encerra a sessão
async function logout(): Promise<void> {
  await apiRequest<void>('/auth/logout', {
    method: 'POST',
  })
}

// Consulta o usuário autenticado
async function getMe(): Promise<User> {
  return apiRequest<User>('/auth/me', {
    method: 'GET',
  })
}

export const authService = {
  login,
  logout,
  getMe,
}
