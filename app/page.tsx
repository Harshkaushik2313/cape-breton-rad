import TopBar from '@/components/TopBar'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatsBar from '@/components/StatsBar'
import Services from '@/components/Services'
import TrustBar from '@/components/TrustBar'
import About from '@/components/About'
import Parts from '@/components/Parts'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import MapSection from '@/components/MapSection'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'

export default function Home() {
  return (
    <>
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>
      <TopBar />
      <Navbar />
      <main id="main-content">
        <Hero />
        <StatsBar />
        <Services />
        <TrustBar />
        <About />
        <Parts />
        <Testimonials />
        <Contact />
        <MapSection />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
