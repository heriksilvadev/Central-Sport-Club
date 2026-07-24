import SectionTitle from '../ui/SectionTitle'

function Gallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Galeria"
        title="Momentos que traduzem a energia do clube."
        description="Do treino ao encontro social, cada imagem representa uma experiência vivida em comunidade."
      />

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {['Treinos em grupo', 'Noites especiais', 'Competições e festas'].map((item) => (
          <div key={item} className="gallery-tile gallery-tile--spaced" style={{ background: 'linear-gradient(135deg, #ef4444 0%, #c1121f 100%)' }}>
            <span className="relative z-10 text-white font-bold text-lg">{item}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery
