import logo from '../../assets/logo.png'
import logoIcon from '../../assets/logo-icon.png'

interface LogoProps {
  variant?: 'full' | 'icon'
  className?: string
}

function Logo({
  variant = 'full',
  className = '',
}: LogoProps) {
  return (
    <img
      src={variant === 'full' ? logo : logoIcon}
      alt="RU Digital"
      className={`object-contain ${
        variant === 'full' ? 'w-64' : 'h-10 w-10'
      } ${className}`}
    />
  )
}

export default Logo