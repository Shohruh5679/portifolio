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

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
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
