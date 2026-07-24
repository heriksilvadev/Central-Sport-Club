import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import SectionTitle from '../components/ui/SectionTitle'
import Aurora from "../components/Aurora";

function Contato() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      {/* Hero / Cabeçalho da Seção com Aurora */}
      <div className="relative mb-12 overflow-hidden rounded-2xl bg-red-700 px-6 py-14 text-center text-white sm:px-10 sm:py-20">
        {/* Componente Aurora cobrindo todo o fundo */}
        <div className="absolute inset-0 pointer-events-none">
          <Aurora
            colorStops={['#C9A24B', '#8B1E1E', '#C9A24B']}
            amplitude={0.8}
            blend={0.5}
            speed={0.8}
          />
        </div>

        {/* Conteúdo sobreposto ao efeito */}
        <div className="relative z-10 text-white **:text-white">
          <SectionTitle
            eyebrow="Central Sport Club"
            title="Fale Conosco"
            description="Entre em contato com o Central Sport Club"
          />
        </div>
      </div>

      {/* Grid Principal: Informações (Esquerda) vs Formulário (Direita) */}
      <div className="grid gap-10 lg:grid-cols-2">
        
        {/* Coluna da Esquerda: Informações de Contato + Mapa */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900">Informações de Contato</h3>

          <ul className="space-y-5">
            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-700 text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <strong className="block text-sm font-semibold text-gray-900">Endereço</strong>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Rua João Pessoa, 299 - Centro<br />
                  Barra do Piraí - RJ, CEP 27120-170
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-700 text-white">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <strong className="block text-sm font-semibold text-gray-900">Telefone / WhatsApp</strong>
                <p className="text-sm text-gray-600">(24) 2443-2131</p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-700 text-white">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <strong className="block text-sm font-semibold text-gray-900">E-mail</strong>
                <p className="text-sm text-gray-600">secretaria@centralsportclub.com.br</p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-700 text-white">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <strong className="block text-sm font-semibold text-gray-900">Horário</strong>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Seg a Sáb: 6h às 22h<br />
                  Dom e Feriados: 6h às 20h
                </p>
              </div>
            </li>
          </ul>

          {/* Embed do Mapa */}
          <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <iframe
              title="Localização Central Sport Club"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.040388119206!2d-43.82540562500741!3d-22.465116522235046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9eb50eb65237db%3A0x4f6815d0914ffea6!2sCentral%20Sport%20Club!5e0!3m2!1spt-BR!2sbr!4v1784815001435!5m2!1spt-BR!2sbr"
              width="100%"
              height="220"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>

        {/* Coluna da Direita: Formulário */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900">Envie uma Mensagem</h3>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <label htmlFor="nome" className="text-xs font-semibold text-gray-700">
                Nome
              </label>
              <input
                id="nome"
                type="text"
                placeholder="Seu nome completo"
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition duration-150 focus:border-red-600 focus:ring-1 focus:ring-red-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-gray-700">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                placeholder="seu@email.com"
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition duration-150 focus:border-red-600 focus:ring-1 focus:ring-red-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="assunto" className="text-xs font-semibold text-gray-700">
                Assunto
              </label>
              <input
                id="assunto"
                type="text"
                placeholder="Assunto da mensagem"
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition duration-150 focus:border-red-600 focus:ring-1 focus:ring-red-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="mensagem" className="text-xs font-semibold text-gray-700">
                Mensagem
              </label>
              <textarea
                id="mensagem"
                rows={4}
                placeholder="Sua mensagem..."
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition duration-150 focus:border-red-600 focus:ring-1 focus:ring-red-600"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-red-800"
            >
              <Send className="h-4 w-4" />
              Enviar Mensagem
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}

export default Contato