import SectionTitle from '../../components/ui/SectionTitle'

function Ambientes() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionTitle
        eyebrow="O Clube"
        title="Ambientes"
        description="Conheça os espaços do clube."
      />
      <div className="mt-8 max-w-3xl text-sm leading-7 text-gray-600">
        {/* TODO: galeria/descrição dos ambientes (piscina, quadras, salão etc.) */}
        <p>Descreva aqui os ambientes e instalações do clube.</p>
      </div>
    </section>
  )
}

export default Ambientes