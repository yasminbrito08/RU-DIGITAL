import type {
  MealConfirmation,
  MealEntry,
} from '../types/meal'

// Chaves utilizadas no armazenamento local.
const CONFIRMATIONS_KEY = 'rudigital:meal-confirmations'
const ENTRIES_KEY = 'rudigital:meal-entries'

// Recupera os dados armazenados.
function readStorage<T>(key: string): T[] {
  const storedData = localStorage.getItem(key)

  if (!storedData) {
    return []
  }

  try {
    const parsed = JSON.parse(storedData)

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// Salva os dados no armazenamento local.
function writeStorage<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data))
}

// Consulta todas as confirmações.
export function getConfirmations(): MealConfirmation[] {
  return readStorage<MealConfirmation>(CONFIRMATIONS_KEY)
}

// Salva as confirmações.
export function saveConfirmations(
  confirmations: MealConfirmation[]
): void {
  writeStorage(CONFIRMATIONS_KEY, confirmations)
}

// Consulta todos os registros de entrada.
export function getEntries(): MealEntry[] {
  return readStorage<MealEntry>(ENTRIES_KEY)
}

// Salva os registros de entrada.
export function saveEntries(entries: MealEntry[]): void {
  writeStorage(ENTRIES_KEY, entries)
}
