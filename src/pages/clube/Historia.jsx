import Aurora from '../../components/Aurora'
import campoAraujoImg from '../../assets/campo-araujo.jpg'
import estadioImg from '../../assets/estadio-tamborindeguy.jpg'
import diplomasImg from '../../assets/entrega-diplomas.jpg'
import publicoImg from '../../assets/publico-estadio.jpg'
import eventoSalaoImg from '../../assets/evento-csc.jpg'
import aereaImg from '../../assets/vista-aerea.jpg'

const timeline = [
  {
    ano: '1922',
    titulo: 'Fundação',
    texto:
      'Em 1º de janeiro, trabalhadores da Estrada de Ferro Central do Brasil fundam o Central Sport Club em Barra do Piraí, RJ.',
    lado: 'esquerda',
  },
  {
    ano: '1933',
    titulo: 'Primeiros Títulos',
    texto:
      'Campeão nas categorias de Aspirantes e Amadores do Campeonato da Liga Esportiva Sul-Fluminense.',
    lado: 'direita',
  },
  {
    ano: '1940',
    titulo: 'Torneio do Cinquentenário',
    texto:
      'Campeão do Torneio Cinquentenário de Barra do Piraí, quando foi fundada a Liga Atlética de Barra do Piraí (LABP).',
    lado: 'esquerda',
  },
  {
    ano: '1946–48',
    titulo: 'Tricampeonato Citadino',
    texto:
      'Três campeonatos consecutivos da LABP, confirmando a liderança no esporte sul-fluminense.',
    lado: 'direita',
  },
  {
    ano: '1956',
    titulo: 'Estádio Mário Tamborindeguy',
    texto:
      'Inauguração do estádio com 17.940 m², capacidade para 15 mil pessoas, com jogos de Flamengo e Vasco da Gama.',
    lado: 'esquerda',
  },
  {
    ano: '',
    titulo: 'Grandes Eventos',
    texto:
      'O clube recebeu artistas como Johnny Mathis, Jair Rodrigues, Clara Nunes e Eliana Pittman em seu salão de festas.',
    lado: 'direita',
  },
  {
    ano: '2022',
    titulo: 'Centenário',
    texto: 'O Central Sport Club celebra 100 anos de história, esporte e tradição em Barra do Piraí.',
    lado: 'esquerda',
  },
]

const fundadores = [
  'Rômulo Braga', 'Delfin Correia da Silva', 'José Marques da Costa Júnior', 'José Façanha',
  'Juvenal Costa', 'Antenor Ferreira Dias', 'Roldão Bandeira de Campos', 'Adolcino Cruz de Oliveira',
  'Castelar Carota Pereira', 'Alfredo Ribeiro', 'Joaquim Alves Teixeira', 'Nicomides Olavo de Oliveira',
  'Ildelfonso José Ribeiro', 'Ademar José Oliveira', 'Bruno Pereira dos Santos', 'João Nogueira Santiago',
  'Geraldo Marques da Costa', 'Gentil Reis', 'Feliciano da Rocha', 'Coutinho', 'Inicêncio José Ribeiro',
  'Luiz Figueira', 'Enrico Dias de Souza', 'Antônio Araujo', 'Carlos de Araujo', 'Alípio Dias de Souza',
  'Hermogênio Cruz de Oliveira', 'Acilino Leal',
]

const objetivos = [
  'Exercício da educação física e dos demais desportos',
  'Formação de atletas olímpicos e paralímpicos',
  'Reuniões de caráter desportivo, social, cívico e recreativo',
  'Atividades culturais e promoção à cultura',
  'Participação em competições oficiais',
  'Colaboração com as autoridades para o progresso',
]

function Historia() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-red-700 py-24 text-center text-white">
        <div className="absolute inset-0 z-0">
          <Aurora
            colorStops={['#C9A24B', '#8B1E1E', '#C9A24B']}
            amplitude={1.2}
            blend={0.55}
          />
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold sm:text-5xl">Nossa História</h1>
          <p className="mt-4 text-lg text-red-50">
            Mais de 100 anos de história, esporte e tradição
          </p>
        </div>
      </section>

      {/* A Origem do Central */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900">A Origem do Central</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-start">
          <div className="space-y-5 text-gray-700">
            <p>
              O <strong>Central Sport Club</strong> foi fundado em 1º de janeiro de 1922 por
              trabalhadores da Estrada de Ferro Central do Brasil que vieram do Rio de Janeiro e
              Minas Gerais, juntamente com alguns barrenses.
            </p>
            <p>
              Nas horas vagas, esses ferroviários se juntavam num amplo terreno à beira do Rio
              Piraí, do outro lado do Depósito da EFCB, para seus momentos de lazer com o
              tradicional &quot;bate-bola&quot;. Assim foram formando times entre os grupos de
              cada repartição da ferrovia.
            </p>
            <p>
              Na cidade já existia o Araújo Futebol Clube, time da elite, que tratava os
              ferroviários de &quot;graxeiros&quot;. Sentindo-se menosprezados, os operários se
              uniram e fundaram o grandioso Central Sport Club.
            </p>
          </div>
          <figure>
            <img
              src={campoAraujoImg}
              alt="Local do Campo do Araújo"
              className="w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 text-sm text-gray-500">
              Local do Campo do Araújo, onde aconteceu o primeiro jogo do Central
            </figcaption>
          </figure>
        </div>
      </section>

      {/* O Primeiro Jogo */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <h3 className="flex items-center gap-2 text-xl font-bold text-gray-900">
              <span aria-hidden="true">⚽</span> O Primeiro Jogo
            </h3>
            <p className="mt-4 text-gray-700">
              O primeiro jogo – <strong>&quot;Graxeiros&quot; (Central Rubro)</strong> ×{' '}
              <strong>&quot;Almofadinhas&quot; (Tricolores)</strong> – foi realizado no Campo de
              Futebol do Araújo, onde hoje está localizado o Tiro de Guerra. Os almofadinhas foram
              derrotados por <strong>2×1</strong>, com gols de <strong>Luiz Leite</strong> e{' '}
              <strong>Pijolo</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Os Fundadores */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900">Os Fundadores</h2>
        <p className="mt-4 text-gray-700">
          Foram os pioneiros e fundadores do Central Sport Club os abnegados ferroviários:
        </p>
        <div className="mt-6 rounded-lg bg-gray-50 p-6 text-gray-600">
          {fundadores.join(', ')}, entre muitos outros.
        </div>
      </section>

      {/* Linha do Tempo */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900">Linha do Tempo</h2>

          <div className="relative mt-14">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-red-200" aria-hidden="true" />
            <ol className="space-y-14">
              {timeline.map((item) => (
                <li key={item.titulo} className="relative grid grid-cols-2 gap-10">
                  <div className="absolute left-1/2 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-red-600" />
                  {item.lado === 'esquerda' ? (
                    <>
                      <div className="text-right">
                        {item.ano && <p className="font-semibold text-red-600">{item.ano}</p>}
                        <h3 className="mt-1 text-lg font-bold text-gray-900">{item.titulo}</h3>
                        <p className="mt-2 text-gray-600">{item.texto}</p>
                      </div>
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <div>
                        {item.ano && <p className="font-semibold text-red-600">{item.ano}</p>}
                        <h3 className="mt-1 text-lg font-bold text-gray-900">{item.titulo}</h3>
                        <p className="mt-2 text-gray-600">{item.texto}</p>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* O Estádio Mário Tamborindeguy */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900">O Estádio Mário Tamborindeguy</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
          <p className="text-gray-700">
            Inaugurado em 11 de março de 1956, o <strong>Estádio Mário Tamborindeguy</strong>{' '}
            ocupa uma área de 17.940 m² no perímetro urbano de Barra do Piraí, com capacidade
            para 15 mil pessoas.
          </p>
          <img
            src={estadioImg}
            alt="Inauguração do Estádio Mário Tamborindeguy"
            className="w-full rounded-lg object-cover"
          />
        </div>

        {/* Galeria da inauguração */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <figure className="rounded-lg bg-gray-50 p-2">
            <img
              src={diplomasImg}
              alt="Entrega de diplomas e faixas simbólicas aos beneméritos"
              className="w-full rounded-md object-cover"
            />
            <figcaption className="mt-2 px-2 pb-2 text-sm text-gray-500">
              Entrega de diplomas e faixas simbólicas aos beneméritos
            </figcaption>
          </figure>
          <figure className="rounded-lg bg-gray-50 p-2">
            <img
              src={publicoImg}
              alt="Grande público no estádio durante a inauguração"
              className="w-full rounded-md object-cover"
            />
            <figcaption className="mt-2 px-2 pb-2 text-sm text-gray-500">
              Grande público no estádio durante a inauguração
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Cultura e Grandes Eventos */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900">Cultura e Grandes Eventos</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-start">
            <figure>
              <img
                src={eventoSalaoImg}
                alt="Evento no salão de festas do Central Sport Club"
                className="w-full rounded-lg object-cover"
              />
              <figcaption className="mt-2 text-sm text-gray-500">
                Evento no salão de festas do Central Sport Club
              </figcaption>
            </figure>
            <div className="space-y-5 text-gray-700">
              <p>
                Além do esporte, o Central Sport Club sempre promoveu grandes eventos culturais e
                sociais para seus associados, com atrações de renome nacional.
              </p>
              <p>
                O maior deles foi a apresentação de <strong>Johnny Mathis</strong>. Outros grandes
                artistas que passaram pelo clube incluem <strong>Jair Rodrigues</strong>,{' '}
                <strong>Clara Nunes</strong>, <strong>Eliana Pittman</strong>, entre outros
                famosos.
              </p>
              <p>
                Hoje, o Central é o clube de maior popularidade da cidade e com o maior número de
                associados, contando com estádio iluminado, quadras de várias modalidades
                esportivas, piscinas e amplo salão de festas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* O Clube Hoje */}
      <section className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <figure className="overflow-hidden rounded-xl bg-gray-50">
          <img
            src={aereaImg}
            alt="Vista aérea do Central Sport Club na Rua João Pessoa"
            className="w-full object-cover"
          />
          <figcaption className="p-6">
            <h3 className="text-lg font-bold text-gray-900">O Clube Hoje</h3>
            <p className="mt-2 text-gray-600">
              Vista aérea do Central Sport Club na Rua João Pessoa. Com mais de um século de
              história, o clube se dedica a promover educação física, atividades culturais,
              eventos sociais e recreativos para toda a comunidade de Barra do Piraí.
            </p>
          </figcaption>
        </figure>
      </section>

      {/* Nossos Objetivos / Valores */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Nossos Objetivos</h2>
              <ul className="mt-6 space-y-3">
                {objetivos.map((item) => (
                  <li key={item} className="flex gap-3 text-gray-700">
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-red-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Valores</h2>
              <div className="mt-6 space-y-4 text-gray-700">
                <p>
                  O Central Sport Club se compromete com a responsabilidade social, gestão
                  democrática e profissionalismo. É vedada a discriminação por motivo de origem,
                  raça, sexo, cor, idade, crença religiosa, convicção filosófica ou política e
                  condição social.
                </p>
                <p>
                  Considerado de utilidade pública pelo Decreto nº 72 de 12 de julho de 1934, o
                  Central tem como sede e foro a Rua João Pessoa, nº 399, Centro, Barra do Piraí.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Historia