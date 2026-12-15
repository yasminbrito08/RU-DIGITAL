import type {
  MealConfirmation,
  MealEntry,
  MealSummary,
} from '../types/meal'

import {
  getTodayDate,
  getMockMeals,
  mockStudents,
} from './mealData'

import {
  getConfirmations,
  saveConfirmations,
  getEntries,
  saveEntries,
} from './mealStorage'

// Busca um estudante pela matrícula.
export function findStudentByRegistration(
  registrationNumber: string
) {
  return mockStudents.find(
    (student) =>
      student.registrationNumber === registrationNumber.trim()
  )
}

// Valida o estudante e a refeição do dia.
function validateMeal(studentId: string, mealId: string) {
  const student = mockStudents.find(
    (student) => student.id === studentId
  )

  if (!student) {
    throw new Error('Estudante não encontrado.')
  }

  const meal = getMockMeals().find(
    (meal) => meal.id === mealId
  )

  if (!meal) {
    throw new Error('Refeição não encontrada para hoje.')
  }
}

// Confirma a intenção de realizar uma refeição.
export function confirmMeal(
  studentId: string,
  mealId: string
): MealConfirmation {
  validateMeal(studentId, mealId)

  const confirmations = getConfirmations()

  const alreadyConfirmed = confirmations.some(
    (confirmation) =>
      confirmation.studentId === studentId &&
      confirmation.mealId === mealId
  )

  if (alreadyConfirmed) {
    throw new Error('Esta refeição já foi confirmada.')
  }

  const confirmation: MealConfirmation = {
    id: crypto.randomUUID(),
    studentId,
    mealId,
    confirmedAt: new Date().toISOString(),
  }

  saveConfirmations([...confirmations, confirmation])

  return confirmation
}

// Consulta as confirmações de um estudante.
export function getStudentConfirmations(
  studentId: string
): MealConfirmation[] {
  return getConfirmations().filter(
    (confirmation) => confirmation.studentId === studentId
  )
}

// Registra a entrada do estudante no RU.
export function registerMealEntry(
  registrationNumber: string,
  mealId: string
): MealEntry {
  const student = findStudentByRegistration(
    registrationNumber
  )

  if (!student) {
    throw new Error('Matrícula não encontrada.')
  }

  validateMeal(student.id, mealId)

  const entries = getEntries()

  const alreadyRegistered = entries.some(
    (entry) =>
      entry.studentId === student.id &&
      entry.mealId === mealId
  )

  if (alreadyRegistered) {
    throw new Error('Entrada já registrada para esta refeição.')
  }

  const entry: MealEntry = {
    id: crypto.randomUUID(),
    studentId: student.id,
    mealId,
    registeredAt: new Date().toISOString(),
  }

  saveEntries([...entries, entry])

  return entry
}

// Consulta o histórico de consumo do estudante.
export function getStudentEntries(
  studentId: string
): MealEntry[] {
  return getEntries().filter(
    (entry) => entry.studentId === studentId
  )
}

// Calcula os indicadores do painel do funcionário.
export function getMealSummary(
  date: string = getTodayDate()
): MealSummary {
  const mealIds = getMockMeals(date).map(
    (meal) => meal.id
  )

  const predictedMeals = getConfirmations().filter(
    (confirmation) =>
      mealIds.includes(confirmation.mealId)
  ).length

  const completedMeals = getEntries().filter(
    (entry) => mealIds.includes(entry.mealId)
  ).length

  return {
    predictedMeals,
    completedMeals,
  }
}
