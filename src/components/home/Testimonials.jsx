const depoimentos = [
  {
    texto:
      'Clube de tradição. Excelentes instalações e com a gestão só vem melhorando. Vale a pena ser sócio.',
    nome: 'Denis Miranda',
    cargo: 'Sócio CSC',
  },
  {
    texto:
      'Excelente clube, três piscinas sendo uma aquecida, quadra de areia, campo de grama sintética, pingpong, sinuca, churrasqueira, salão social.',
    nome: 'Renato Luiz',
    cargo: 'Sócio CSC',
  },
  {
    texto:
      'Central é o clube das famílias! Onde sempre somos muito bem recebidos, colaboradores atenciosos e simpáticos! Clube do centenário, amamos muito...',
    nome: 'Jadson e Família',
    cargo: 'Sócio CSC',
  },
]

function Estrelas() {
  return (
    <div className="mb-4 flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-5 w-5 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.782 1.401 8.168L12 19.771l-7.335 3.39 1.401-8.168L.132 9.211l8.2-1.193z" />
        </svg>
      ))}
    </div>
  )
}

function Aspas() {
  return (
    <svg className="h-8 w-10 text-red-100" viewBox="0 0 40 32" fill="none">
      <path
        d="M0 32V19.2C0 13.44 1.28 8.64 3.84 4.8C6.4 0.96 9.92 -0.96 14.4 0.64L11.84 6.4C9.12 6.72 7.2 8 6.08 10.24C4.96 12.48 4.4 14.88 4.4 17.44H14.4V32H0ZM22.4 32V19.2C22.4 13.44 23.68 8.64 26.24 4.8C28.8 0.96 32.32 -0.96 36.8 0.64L34.24 6.4C31.52 6.72 29.6 8 28.48 10.24C27.36 12.48 26.8 14.88 26.8 17.44H36.8V32H22.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h2 className="text-center text-3xl font-extrabold text-gray-900 sm:text-4xl">
        O que nossos <span className="text-red-600">sócios</span> dizem
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {depoimentos.map((d, i) => (
          <div
            key={i}
            className="page-card flex flex-col p-8 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start justify-between">
              <Estrelas />
              <Aspas />
            </div>
            <p className="grow text-base leading-7 text-gray-700">"{d.texto}"</p>
            <div className="mt-6">
              <p className="font-bold text-gray-900">{d.nome}</p>
              <p className="text-sm text-gray-500">{d.cargo}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
