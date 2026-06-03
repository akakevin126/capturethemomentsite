import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Intro from '@/components/Intro'
import FeaturedWork from '@/components/FeaturedWork'
import Services from '@/components/Services'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import Inquiry from '@/components/Inquiry'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Intro />
      <FeaturedWork />
      <Services />
      <About />
      <Testimonials />
      <Inquiry />
      <Footer />
    </main>
  )
}
