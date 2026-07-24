import { FiInstagram, FiMail, FiMapPin, FiPhone, FiFacebook } from 'react-icons/fi'
import logo from '../../assets/logo-csc-new-BhBlRfYE.png'

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Faixa dourada de destaque no topo do footer */}
      <div className="h-1 w-full bg-linear-to-r from-red-700 via-yellow-500 to-red-700" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          {/* Bloco da marca */}
          <div className="max-w-sm">
            <a href="/" className="flex items-center gap-3">
              <img
                src={logo}
                alt="Central Sport Club"
                className="h-12 w-auto rounded-full object-contain ring-2 ring-yellow-500/30"
              />
              <span className="text-lg font-bold text-white">Central Sport Club</span>
            </a>
            <p className="mt-5 text-sm leading-6 text-gray-400">
              Desde 1922, movimento, comunidade e esporte em um espaço pensado para conectar
              pessoas, tradição e novas gerações em Barra do Piraí.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/central.s.c/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram do Central Sport Club"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-300 transition hover:border-yellow-500/50 hover:text-yellow-500"
              >
                <FiInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/central.csc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook do Central Sport Club"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-300 transition hover:border-yellow-500/50 hover:text-yellow-500"
              >
                <FiFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-yellow-500">
              Navegação
            </h4>
            <nav className="mt-5 flex flex-col gap-3 text-sm">
              <a href="/" className="text-gray-400 transition hover:text-white">Início</a>
              <a href="/clube" className="text-gray-400 transition hover:text-white">O Clube</a>
              <a href="/clube/historia" className="text-gray-400 transition hover:text-white">História</a>
              <a href="/clube/atividades" className="text-gray-400 transition hover:text-white">Atividades</a>
              <a href="/clube/ambientes" className="text-gray-400 transition hover:text-white">Ambientes</a>
              <a href="/esportes" className="text-gray-400 transition hover:text-white">Esportes</a>
              <a href="/eventos" className="text-gray-400 transition hover:text-white">Eventos</a>
              <a href="/noticias" className="text-gray-400 transition hover:text-white">Notícias</a>
              <a href="/contato" className="text-gray-400 transition hover:text-white">Contato</a>
            </nav>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-yellow-500">
              Contato
            </h4>
            <div className="mt-5 flex flex-col gap-4 text-sm">
              <a
                href="mailto:secretaria@centralsportclub.com.br"
                className="flex items-center gap-3 text-gray-400 transition hover:text-white"
              >
                <FiMail className="h-4 w-4 flex-none text-yellow-500" />
                secretaria@centralsportclub.com.br
              </a>
              <a
                href="tel:+552424432131"
                className="flex items-center gap-3 text-gray-400 transition hover:text-white"
              >
                <FiPhone className="h-4 w-4 flex-none text-yellow-500" />
                (24) 2443-2131
              </a>
              <span className="flex items-center gap-3 text-gray-400">
                <FiMapPin className="h-4 w-4 flex-none text-yellow-500" />
                Barra do Piraí - RJ
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Barra inferior: direitos + marca d'água do desenvolvedor */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-6 py-6 text-xs text-gray-500 sm:flex-row sm:justify-between lg:px-8">
          <p>&copy; {new Date().getFullYear()} Central Sport Club. Todos os direitos reservados.</p>
          <p>CNPJ 28.466.456/0001-60</p>
          <p className="text-gray-600">Desenvolvido por: Herik Silva</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer