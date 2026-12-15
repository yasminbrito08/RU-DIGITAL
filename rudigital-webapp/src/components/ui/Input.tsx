import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  profile?: 'student' | 'employee'
}

function Input({
  label,
  error,
  profile = 'employee',
  className = '',
  id,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  const focusColor =
    profile === 'student'
      ? 'focus:border-student-primary'
      : 'focus:border-employee-primary'

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-app-text"
        >
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`w-full rounded-lg border bg-white px-4 py-3
          outline-none transition disabled:bg-slate-100
          ${error ? 'border-red-500' : 'border-app-border'}
          ${focusColor} ${className}`}
      />

      {error && (
        <span id={`${inputId}-error`} className="text-sm text-red-600">
          {error}
        </span>
      )}
    </div>
  )
}

export default Input