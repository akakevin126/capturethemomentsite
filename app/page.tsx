import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Intro from '@/components/Intro'
import FeaturedWork from '@/components/FeaturedWork'
import Services from '@/components/Services'
import ServicesOverview from '@/components/ServicesOverview'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import Inquiry from '@/components/Inquiry'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      {/* 2. What We Do */}
      <ServicesOverview />
      {/* 3. About — Sammy Cruz (now cream) */}
      <About />
      {/* 4. Work portfolio */}
      <FeaturedWork />
      {/* 5. A Note From Sammy — directly after the work portfolio */}
      <Intro />
      {/* Unchanged tail */}
      <Services />
      <Testimonials />
      <Inquiry />
      <Footer />
    </main>
  )
}
