import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ScrollingShowcase from '@/components/ScrollingShowcase'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Works from '@/components/Works'
import Honors from '@/components/Honors'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import IntroLoader from '@/components/IntroLoader'

export default function Home() {
  return (
    <main>
      <IntroLoader />
      <Header />
      <Hero />
      <ScrollingShowcase />
      <About />
      <Experience />
      <Works />
      <Honors />
      <Skills />
      <Contact />
      <Footer />
    </main>
  )
}
