import { getClubHighlights } from '../../services/supabase'
import SectionTitle from '../ui/SectionTitle'
import SpotlightCard from '../ui/SpotlightCard'

function Sports() {
  const sports = getClubHighlights()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionTitle
        eyebrow="Modalidades"
        title="Experiências esportivas para todos os perfis."
        description="Do treino intenso à vivência social, a programação do clube é pensada para acolher cada fase da vida."
      />

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {sports.map((sport) => (
          <SpotlightCard key={sport.id} className="feature-card feature-card--spaced">
            <img
              src={sport.img}
              alt={sport.name}
              className="aspect-3/4 w-full object-cover object-center"
            />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">{sport.name}</h3>
            <p className="mt-3 text-sm leading-7 text-gray-900">{sport.description}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}

export default Sports