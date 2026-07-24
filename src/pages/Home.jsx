import Hero from '../components/home/Hero'
import About from '../components/home/About'
import Testimonials from '../components/home/Testimonials'
import Sports from '../components/home/Sports'
import Gallery from '../components/home/Gallery'
import CTA from '../components/home/CTA'

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Testimonials />
      <Sports />
      <Gallery />
      <CTA />
    </main>
  )
}

export default Home