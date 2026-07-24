import Button from '../ui/Button'

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
      <div className="cta-card p-8 text-center lg:p-12">
        <h2 className="text-3xl font-semibold text-gray-900 sm:text-4xl">Pronto para fazer parte da nossa comunidade?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-gray-400">
          Entre em contato e descubra como participar dos próximos eventos, treinos e encontros do clube.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/contato">Fale conosco</Button>
        </div>
      </div>
    </section>
  )
}

export default CTA
