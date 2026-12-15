
export type MealType = 'LUNCH' | 'DINNER'

export interface Meal {
  id: string
  date: string
  type: MealType
  dishes: string[]
}

export interface MockStudent {
  id: string
  name: string
  registrationNumber: string
  course: string
}

export interface MealConfirmation {
  id: string
  studentId: string
  mealId: string
  confirmedAt: string
}

export interface MealEntry {
  id: string
  studentId: string
  mealId: string
  registeredAt: string
}

export interface MealSummary {
  predictedMeals: number
  completedMeals: number
}
