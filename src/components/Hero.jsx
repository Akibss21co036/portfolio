import RevealSection from './RevealSection'
import { Github, Globe, Linkedin, Twitter } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="section hero">
      <RevealSection>
        <div className="container glass hero-shell">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">
                Hey, I'm <span className="hero-accent">Khan Akib Ahmed</span>
                <br />
                A <span className="hero-accent">Software Developer</span>
              </h1>
              <p className="hero-description">
                Frontend and backend developer from India with solid foundations in design.
                Passionate about crafting seamless user experiences,
                I thrive at the intersection of creativity and functionality.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#contact">Contact Me</a>
                <a className="btn" href="#projects">View Projects</a>
              </div>
              <div className="hero-mini-socials" aria-label="Social links">
                <a href="https://github.com/Akibss21co036" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} strokeWidth={2} />
                </a>
                <a href="https://www.instagram.com/akib_khan_0214/" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Globe size={18} strokeWidth={2} />
                </a>
                <a href="https://www.linkedin.com/in/akib-khan-238512377/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} strokeWidth={2} />
                </a>
                <a href="https://x.com/kaa1402" target="_blank" rel="noreferrer" aria-label="X">
                  <Twitter size={18} strokeWidth={2} />
                </a>
              </div>
            </div>
            <div className="hero-image-wrapper">
              <div className="hero-image">
                <img src="/WhatsApp Image 2024-09-23 at 16.57.42_fae04a6b.jpg" alt="Khan Akib Ahmed" />
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
