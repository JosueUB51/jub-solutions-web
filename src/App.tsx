import { About } from './components/About'
import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowWeWork } from './components/HowWeWork'
import { Marquee } from './components/Marquee'
import { Services } from './components/Services'
import { WhatWeDo } from './components/WhatWeDo'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <WhatWeDo />
        <Services />
        <HowWeWork />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
