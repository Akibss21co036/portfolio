import RevealSection from './RevealSection'
import { Github, Linkedin, Instagram, Twitter, Mail } from 'lucide-react'

export default function Contact() {
  const socials = [
    { href: 'https://github.com/Akibss21co036', icon: Github, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/akib-khan-238512377/', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://www.instagram.com/akib_khan_0214/', icon: Instagram, label: 'Instagram' },
    { href: 'https://x.com/kaa1402', icon: Twitter, label: 'X' },
    { href: 'mailto:your.email@example.com', icon: Mail, label: 'Email' },
  ]

  return (
    <section id="contact" className="section">
      <RevealSection>
        <div className="container glass">
          <h2>Contact Me</h2>
          <div className="contact-links">
            {socials.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <social.icon size={22} strokeWidth={2} />
              </a>
            ))}
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
