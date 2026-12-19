import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import AISection from './components/AISection'
import Journey from './components/Journey'
import Achievements from './components/Achievements'
import GitHub from './components/GitHub'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useReveal from './hooks/useReveal'
import useCinematicMotion from './hooks/useCinematicMotion'

export default function App() {
  useReveal()
  useCinematicMotion()
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true">
        <span />
      </div>
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <AISection />
        <Journey />
        <Achievements />
        <GitHub />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
