import RevealSection from './RevealSection'

export default function About() {
  return (
    <section id="about" className="section">
      <RevealSection>
        <div className="container glass">
          <h2>About Me</h2>
          <p>
            I'm a developer passionate about crafting high-quality software and clean interfaces.
            I enjoy turning complex ideas into intuitive products, collaborating with teams, and
            continuously learning new technologies.
          </p>
        </div>
      </RevealSection>
    </section>
  )
}
