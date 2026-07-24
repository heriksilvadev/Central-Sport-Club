import SectionTitle from '../../components/ui/SectionTitle'

function Atividades() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle
        eyebrow="O Clube"
        title="Atividades"
        description="Programação para todas as idades, dentro e fora das quadras."
      />
      <div className="mt-8 max-w-3xl text-sm leading-7 text-gray-600">
        {/* TODO: lista real de atividades — pode reaproveitar o mesmo padrão de card usado em Esportes.jsx */}
        <p>Descreva aqui as atividades oferecidas pelo clube.</p>
      </div>
    </section>
  )
}

export default Atividades