import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  profile?: 'student' | 'employee'
  variant?: 'primary' | 'secondary' | 'danger'
}

function Button({
  profile = 'employee',
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  const primaryColor =
    profile === 'student'
      ? 'bg-student-primary text-white'
      : 'bg-employee-primary text-white'

  const variants = {
    primary: primaryColor,
    secondary: 'border border-app-border bg-white text-slate-700',
    danger: 'bg-red-600 text-white',
  }

  return (
    <button
      type={type}
      className={`rounded-lg px-4 py-3 font-medium transition
        hover:opacity-90 disabled:cursor-not-allowed
        disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button