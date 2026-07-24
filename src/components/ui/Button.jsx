import { Link } from 'react-router-dom'

function Button({ children, to, href, variant = 'primary', className = '' }) {
  const base = 'inline-flex items-center justify-center rounded-full px-5 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5'
  const styles = {
    primary: 'bg-red-600 text-white hover:bg-red-700',
    secondary: 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50',
    ghost: 'bg-transparent text-yellow-500 border-2 border-yellow-500 hover:bg-yellow-50',
  }

  const combined = `${base} ${styles[variant] || styles.primary} ${className}`.trim()

  if (to) {
    return <Link to={to} className={combined}>{children}</Link>
  }

  if (href) {
    return (
      <a href={href} className={combined}>
        {children}
      </a>
    )
  }

  return <button className={combined}>{children}</button>
}

export default Button
