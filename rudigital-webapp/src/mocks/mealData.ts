import type { Meal, MockStudent } from '../types/meal'

// Retorna a data local no formato YYYY-MM-DD.
export function getTodayDate(): string {
  const now = new Date()

  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Estudantes fictícios para demonstração.
export const mockStudents: MockStudent[] = [
  {
    id: 'student-001',
    name: 'Maria Silva',
    registrationNumber: '2026000002',
    course: 'Análise e Desenvolvimento de Sistemas',
  },
  {
    id: 'student-002',
    name: 'João Santos',
    registrationNumber: '2026000003',
    course: 'Análise e Desenvolvimento de Sistemas',
  },
]

// Retorna o cardápio demonstrativo do dia.
export function getMockMeals(
  date: string = getTodayDate()
): Meal[] {
  return [
    {
      id: `${date}-lunch`,
      date,
      type: 'LUNCH',
      dishes: [
        'Arroz',
        'Feijão',
        'Frango grelhado',
        'Salada',
        'Suco',
      ],
    },
    {
      id: `${date}-dinner`,
      date,
      type: 'DINNER',
      dishes: [
        'Macarrão',
        'Carne moída',
        'Salada',
        'Suco',
      ],
    },
  ]
}
