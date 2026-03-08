import RevealSection from './RevealSection'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const projects = [
    {
      title: '🐞 BugHuntr',
      desc: 'Cybersecurity platform to report, track, and manage vulnerabilities with transparent collaboration between organizations and ethical hackers.',
      tags: ['Security', 'Vulnerability Management', 'Web App'],
    },
    {
      title: '🚗 Smart Parking System',
      desc: 'Real-time parking booking app where users reserve spots and owners publish available slots with pricing.',
      tags: ['Real-time', 'Booking System', 'Maps'],
    },
    {
      title: '🏫 College Grievance System',
      desc: 'Student grievance portal for online complaint submission, status tracking, and transparent admin resolution updates.',
      tags: ['Education', 'Management', 'Tracking'],
    },
    {
      title: '📰 Fake News Detection',
      desc: 'ML-powered classifier that analyzes news content and predicts whether an article is real or fake.',
      tags: ['AI/ML', 'NLP', 'Classification'],
    },
  ]

  return (
    <section id="projects" className="section">
      <RevealSection>
        <div className="container">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <ProjectCard key={idx} {...project} />
            ))}
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
