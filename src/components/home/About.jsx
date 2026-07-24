import SectionTitle from '../ui/SectionTitle'

function About() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="page-card about-grid">
        <SectionTitle
          eyebrow="Nossa história"
          title="Um clube moderno, mas com raízes profundas."
          description="O Central Sport Club nasceu para reunir tradição, saúde e convivência em um só lugar."
        />
        <div className="space-y-4 text-base leading-8 text-gray-700">
          <p>
            Ao longo dos anos, construímos um ambiente acolhedor para quem busca excelência esportiva,
            atividades sociais e uma comunidade forte.
          </p>
          <p>
            Hoje, a proposta é expandir essa experiência com eventos, modalidades e uma plataforma que aproxima
            sócios, parceiros e visitantes de forma simples e moderna.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
