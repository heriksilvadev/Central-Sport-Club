import SectionTitle from '../components/ui/SectionTitle'

function Clube() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="page-card p-8 lg:p-12">
        <SectionTitle
          eyebrow="Sobre o clube"
          title="Uma identidade forte, construída com paixão e tradição."
          description="O Central Sport Club une esporte, socialização e excelência em um ambiente vivo e acolhedor."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {[
            ['Tradição', 'Mais de um século de presença e história na comunidade.'],
            ['Espaço moderno', 'Estruturas pensadas para eventos, treinos e convivência.'],
            ['Comunidade', 'Uma rede forte de sócios, atletas e parceiros.'],
          ].map(([title, text]) => (
            <div key={title} className="feature-card p-6">
              <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Clube
