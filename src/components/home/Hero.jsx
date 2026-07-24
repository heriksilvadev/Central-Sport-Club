import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import Button from '../ui/Button'
import Aurora from '../Aurora'

function Hero() {
  return (
    <section className="hero-ambient relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={['#C9A24B', '#8B1E1E', '#C9A24B']}
          amplitude={1.2}
          blend={0.55}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-red-600">Desde 1922</p>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-6xl">
            Central Sport Club, onde o esporte ganha vida em comunidade.
          </h1>
          <p className="mt-5 text-base text-white/90 sm:text-lg sm:text-xl">
            Um espaço moderno para treinos, eventos e encontros que unem tradição, performance e pertencimento.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button to="https://api.whatsapp.com/send/?phone=552424432131&text&type=phone_number&app_absent=0">Seja sócio</Button>
            <Button to="/clube" variant="secondary">
              Conhecer o clube
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="hero-panel p-6"
        >
          <div className="panel-shell p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">Próximo evento</p>
            <h2 className="mt-3 text-2xl font-semibold text-gray-900">Nome do Evento</h2>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Descrição do Evento.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-gray-700">
              <span className="rounded-full bg-red-100 px-3 py-1 text-red-700">18/08 • 19h</span>
              <span className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-medium text-white transition-all hover:bg-white/20 active:scale-95">
                <Button to="https://api.whatsapp.com/send/?phone=552424432131&text&type=phone_number&app_absent=0">Saiba Mais <FiArrowRight /></Button>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero