import { useState, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi'
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import logo from '../../assets/logo-csc-new-BhBlRfYE.png'

const leftLinks = [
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
]

const rightLinks = [
  { to: '/esportes', label: 'Esportes' },
  { to: '/noticias', label: 'Notícias' },
  { to: '/contato', label: 'Contato' },
]

const allLinks = [...leftLinks, ...rightLinks]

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

  function renderLink(link, mobile = false) {
    if (link.children) {
      if (mobile) {
        return (
          <div key={link.to}>
            <button
              type="button"
              onClick={() => setMobileSubOpen((current) => !current)}
              className="flex w-full items-center justify-between rounded-lg px-4 py-2 text-sm font-bold uppercase tracking-wide text-gray-800 hover:bg-gray-50"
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
                    className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:text-red-600"
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        )
      }

      return (
        <div
          key={link.to}
          className="relative"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          <NavLink
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-1 px-3 py-1 text-sm font-bold uppercase tracking-wide transition ${
                isActive ? 'text-red-600' : 'text-gray-900 hover:text-red-600'
              }`
            }
          >
            {link.label}
            <FiChevronDown className="h-3.5 w-3.5" />
          </NavLink>

          {dropdownOpen && (
            <div className="absolute left-1/2 top-full w-48 -translate-x-1/2 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
              {link.children.map((child) => (
                <NavLink
                  key={child.to}
                  to={child.to}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-2 text-sm font-semibold normal-case transition ${
                      isActive ? 'text-red-600' : 'text-gray-700 hover:bg-gray-50 hover:text-red-600'
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      )
    }

    return (
      <NavLink
        key={link.to}
        to={link.to}
        onClick={() => mobile && setOpen(false)}
        className={({ isActive }) =>
          mobile
            ? `rounded-lg px-4 py-2 text-sm font-bold uppercase tracking-wide transition ${
                isActive ? 'bg-red-50 text-red-600' : 'text-gray-800 hover:bg-gray-50'
              }`
            : `px-3 py-1 text-sm font-bold uppercase tracking-wide transition ${
                isActive ? 'text-red-600' : 'text-gray-900 hover:text-red-600'
              }`
        }
      >
        {link.label}
      </NavLink>
    )
  }

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Barra utilitária preta (só desktop) */}
      <div className="hidden bg-black md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 text-gray-300">
            <a href="https://www.instagram.com/central.s.c/" aria-label="Instagram" className="hover:text-white"><FaInstagram className="h-4 w-4" /></a>
            <a href="https://www.facebook.com/central.csc/" aria-label="Facebook" className="hover:text-white"><FaFacebookF className="h-4 w-4" /></a>
            <a href="https://api.whatsapp.com/send/?phone=552424432131&text&type=phone_number&app_absent=0" aria-label="WhatsApp" className="hover:text-white"><FaWhatsapp className="h-4 w-4" /></a>

            <a
              href="https://portal.multiclubes.com.br/centralsc/login.aspx?ReturnUrl=%2fcentralsc%2f"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 hidden rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-red-700 sm:inline-block"
            >
              Portal do Sócio
            </a>
          </div>
        </div>
      </div>

      {/* Barra branca com links e escudo flutuante (desktop) / preta com logo central (mobile) */}
      <div className="relative border-b border-gray-800 bg-black md:border-gray-200 md:bg-white">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação esquerda">
            {leftLinks.map((link) => renderLink(link))}
          </nav>

          {/* espaço reservado pro escudo no centro (desktop) */}
          <div className="hidden w-24 shrink-0 md:block" />

          <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação direita">
            {rightLinks.map((link) => renderLink(link))}
          </nav>

          {/* Versão mobile: escudo centralizado quando fechado, desliza pra esquerda quando o menu abre */}
          <Link
            to="/"
            className={`absolute top-1/2 -translate-y-1/2 transition-all duration-300 ease-out md:hidden ${
              open ? 'left-4 translate-x-0' : 'left-1/2 -translate-x-1/2'
            }`}
          >
            <img src={logo} alt="Central Sport Club" className="h-10 w-10 rounded-full object-contain" />
          </Link>

          {/* Ícones sociais + hambúrguer no mobile */}
          <div className="ml-auto flex items-center gap-3 md:hidden">
            <div
              className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ease-out ${
                open ? 'max-w-40 opacity-100' : 'max-w-0 opacity-0'
              }`}
            >
              {[
                { Icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/central.s.c/' },
                { Icon: FaFacebookF, label: 'Facebook', href: 'https://www.facebook.com/central.csc/' },
                { Icon: FaWhatsapp, label: 'WhatsApp', href: 'https://api.whatsapp.com/send/?phone=552424432131&text&type=phone_number&app_absent=0' },
              ].map(({ Icon, label, href }, index) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`shrink-0 text-gray-300 transition-all duration-300 ease-out hover:text-white ${
                    open ? 'translate-y-0 scale-100 opacity-100' : '-translate-y-2 scale-75 opacity-0'
                  }`}
                  style={{ transitionDelay: open ? `${index * 70}ms` : '0ms' }}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            <button
              className="shrink-0 text-gray-300 transition-transform duration-300 hover:text-white"
              type="button"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <FiX className="h-7 w-7" /> : <FiMenu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {/* Escudo centralizado, flutuando sobre as duas barras (desktop) */}
        <Link
          to="/"
          className="absolute left-1/2 top-0 hidden -translate-x-1/2 -translate-y-1/2 md:block"
        >
          <img
            src={logo}
            alt="Central Sport Club"
            className="h-20 w-20 rounded-full border-4 border-white bg-white object-contain shadow-lg lg:h-24 lg:w-24"
          />
        </Link>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
            {allLinks.map((link) => renderLink(link, true))}
            <a
              href="https://portal.multiclubes.com.br/centralsc/login.aspx?ReturnUrl=%2fcentralsc%2f"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-red-600 px-4 py-2 text-center text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-red-700"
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