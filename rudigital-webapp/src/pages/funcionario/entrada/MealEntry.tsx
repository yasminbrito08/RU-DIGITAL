import { useState } from 'react'
import { ScanLine, UserCheck } from 'lucide-react'
import Card from '../../../components/ui/Card'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

import { getMockMeals } from '../../../mocks/mealData'

import {
  findStudentByRegistration,
  registerMealEntry,
} from '../../../mocks/mealService'

function MealEntry() {
  const meals = getMockMeals()

  const [mealId, setMealId] = useState(meals[0]?.id ?? '')
  const [registrationNumber, setRegistrationNumber] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const student = findStudentByRegistration(registrationNumber)

  function handleRegister() {
    setError('')
    setSuccess('')

    try {
      if (!student) {
        throw new Error('Matrícula não encontrada.')
      }

      registerMealEntry(registrationNumber, mealId)

      setSuccess(
        `Entrada de ${student.name} registrada com sucesso!`
      )

      setRegistrationNumber('')
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Não foi possível registrar a entrada.'
      )
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-employee-primary">
          Registrar entrada
        </h1>

        <p className="mt-1 text-sm text-app-muted">
          Registre o consumo de refeições dos estudantes.
        </p>
      </div>

      <Card>
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <div className="rounded-xl bg-employee-light p-4">
            <ScanLine
              size={40}
              className="text-employee-primary"
            />
          </div>

          <h2 className="text-lg font-semibold">
            Identificação do estudante
          </h2>

          <p className="text-sm text-app-muted">
            Informe a matrícula para registrar a entrada.
          </p>
        </div>
      </Card>

      <Card title="Dados da entrada">
        <div className="space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="mealId"
              className="block text-sm font-medium"
            >
              Refeição
            </label>

            <select
              id="mealId"
              value={mealId}
              onChange={e => {
                setMealId(e.target.value)
                setError('')
                setSuccess('')
              }}
              className="w-full rounded-lg border border-app-border bg-white px-4 py-3 outline-none focus:border-employee-primary"
            >
              {meals.map(meal => (
                <option key={meal.id} value={meal.id}>
                  {meal.type === 'LUNCH' ? 'Almoço' : 'Jantar'}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Matrícula do estudante"
            name="registrationNumber"
            placeholder="Digite a matrícula"
            value={registrationNumber}
            onChange={e => {
              setRegistrationNumber(e.target.value)
              setError('')
              setSuccess('')
            }}
            required
          />

          {student && (
            <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
              <UserCheck
                size={28}
                className="shrink-0 text-green-700"
              />

              <div>
                <p className="font-semibold text-green-800">
                  {student.name}
                </p>

                <p className="text-sm text-green-700">
                  {student.registrationNumber}
                </p>

                <p className="text-sm text-green-700">
                  {student.course}
                </p>
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
            >
              {success}
            </p>
          )}

          <Button
            className="w-full"
            disabled={!registrationNumber.trim() || !mealId}
            onClick={handleRegister}
          >
            Registrar entrada
          </Button>
        </div>
      </Card>

      <p className="text-xs text-app-muted">
        Registro demonstrativo por matrícula, utilizando dados
        simulados.
      </p>
    </div>
  )
}

export default MealEntry
