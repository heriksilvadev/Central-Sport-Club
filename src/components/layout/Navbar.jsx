import { useState, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi'
import logo from '../../assets/logo-csc-new-BhBlRfYE.png'

const links = [
  { to: '/', label: 'Início' },
  {
    to: '/clube',
    label: 'O Clube',
    children: [
      { to: '/clube/historia', label: 'História' },
      { to: '/clube/atividades', label: 'Atividades' },
      { to: '/clube/ambientes', label: 'Ambientes' },
    ],
  },
  { to: '/esportes', label: 'Esportes' },
  { to: '/noticias', label: 'Notícias' },
  { to: '/contato', label: 'Contato' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileSubOpen, setMobileSubOpen] = useState(false)
  const closeTimer = useRef(null)

  function handleEnter() {
    clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }

  function handleLeave() {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 150)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2 text-sm font-semibold text-gray-900 sm:gap-3 sm:text-lg">
          <img src={logo} alt="Central Sport Club" className="h-9 w-auto rounded-full object-contain sm:h-11" />
          <span className="truncate">Central Sport Club</span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Navegação principal">
          {links.map((link) =>
            link.children ? (
              <div
                key={link.to}
                className="relative"
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-red-50 text-red-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                >
                  {link.label}
                  <FiChevronDown className="h-4 w-4" />
                </NavLink>

                {dropdownOpen && (
                  <div className="absolute left-0 top-full w-48 rounded-2xl border border-gray-100 bg-white p-2 shadow-lg">
                    {link.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        className={({ isActive }) =>
                          `block rounded-xl px-4 py-2 text-sm font-medium transition ${
                            isActive
                              ? 'text-red-600'
                              : 'text-gray-700 hover:bg-gray-50 hover:text-red-600'
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-red-50 text-red-600'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            )
          )}
          <a
            href="https://portal.multiclubes.com.br/centralsc/login.aspx?ReturnUrl=%2fcentralsc%2f"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-red-700"
          >
            Portal do Sócio
          </a>
        </nav>

        <button
          className="rounded-full border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 md:hidden"
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Navegação móvel">
            {links.map((link) =>
              link.children ? (
                <div key={link.to}>
                  <button
                    type="button"
                    onClick={() => setMobileSubOpen((current) => !current)}
                    className="flex w-full items-center justify-between rounded-full px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    {link.label}
                    <FiChevronDown className={`h-4 w-4 transition-transform ${mobileSubOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileSubOpen && (
                    <div className="ml-4 flex flex-col gap-1 border-l border-gray-200 pl-4">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          onClick={() => setOpen(false)}
                          className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-red-600"
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-red-50 text-red-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
            <a
              href="https://portal.multiclubes.com.br/centralsc/login.aspx?ReturnUrl=%2fcentralsc%2f"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-red-700"
            >
              Portal do Sócio
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar