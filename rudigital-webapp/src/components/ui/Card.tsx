import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
}

function Card({
  title,
  description,
  children,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-app-border
        bg-white p-4 shadow-sm ${className}`}
      {...props}
    >
      {title && (
        <h2 className="text-lg font-semibold">
          {title}
        </h2>
      )}

      {description && (
        <p className="mt-1 text-sm text-app-muted">
          {description}
        </p>
      )}

      <div className={title || description ? 'mt-4' : ''}>
        {children}
      </div>
    </div>
  )
}

export default Card