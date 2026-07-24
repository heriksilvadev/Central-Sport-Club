import SectionTitle from '../components/ui/SectionTitle'

const news = [
  {
    title: 'Novo espaço para treinamento',
    text: 'Acompanhe as melhorias e o lançamento da nova área de treinos.',
  },
  {
    title: 'Nossa equipe cresce',
    text: 'Novas iniciativas e especialidades chegam para fortalecer a experiência do clube.',
  },
  {
    title: 'Eventos de fim de ano',
    text: 'A programação ganha ainda mais energia com encontros e celebrações especiais.',
  },
]

function Noticias() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle
        eyebrow="Notícias"
        title="Acompanhe o que está acontecendo no clube."
        description="Atualizações, novidades e bastidores da rotina esportiva e social."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {news.map((item) => (
          <article key={item.title} className="feature-card feature-card--spaced">
            <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Noticias
