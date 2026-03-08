import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import BgOrbs from './components/BgOrbs'

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const sections = ['hero', 'projects', 'tech', 'contact']
    const sectionElements = sections
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0.1,
      }
    )

    sectionElements.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <BgOrbs />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <Projects />
        <TechStack />
        <Contact />
      </main>
    </>
  )
}
