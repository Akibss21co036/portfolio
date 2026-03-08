import RevealSection from './RevealSection'

export default function TechStack() {
  const techs = [
    { icon: 'devicon-html5-plain colored', label: 'HTML5' },
    { icon: 'devicon-css3-plain colored', label: 'CSS3' },
    { icon: 'devicon-javascript-plain colored', label: 'JavaScript' },
    { icon: 'devicon-typescript-plain colored', label: 'TypeScript' },
    { icon: 'devicon-react-original colored', label: 'React' },
    { icon: 'devicon-nodejs-plain colored', label: 'Node.js' },
    { icon: 'devicon-java-plain colored', label: 'Java' },
    { icon: 'devicon-spring-original colored', label: 'Spring Boot' },
    { icon: 'devicon-figma-plain colored', label: 'Figma' },
    { icon: 'devicon-python-plain colored', label: 'Python' },
    { icon: 'devicon-git-plain colored', label: 'Git' },
  ]

  return (
    <section id="tech" className="section">
      <RevealSection>
        <div className="container glass">
          <h2>Tech Stack</h2>
          <div className="tech-grid" aria-label="Technology icons">
            {techs.map((tech, idx) => (
              <div key={idx} className="tech-item">
                <i className={tech.icon}></i>
                <span>{tech.label}</span>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </section>
  )
}
