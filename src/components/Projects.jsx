import './Projects.css'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Web-Based Flight Reservation System',
      category: 'Personal Project',
      description: 'Built a Python reservation application with booking management, database integration and structured query handling through a Tkinter interface.',
      technologies: ['Python', 'Tkinter', 'SQL', 'Database'],
      link: 'https://github.com'
    },
    {
      id: 2,
      title: 'Web-Based Chatbot System',
      category: 'College Project',
      description: 'Created an AI-assisted college admission chatbot with a Python backend and a responsive HTML, CSS and JavaScript interface.',
      technologies: ['Python', 'JavaScript', 'HTML', 'CSS'],
      link: 'https://github.com'
    },
    {
      id: 3,
      title: 'Speed Detection & Alerting System',
      category: 'College Project',
      description: 'Developed an Arduino and IoT-based speed monitoring system using sensors and automated audio alerts for real-time detection.',
      technologies: ['Arduino', 'IoT', 'C++', 'Sensors'],
      link: 'https://github.com'
    },
    {
      id: 4,
      title: '.NET REST API Development',
      category: 'Personal Project',
      description: 'Built and tested RESTful APIs with a focus on clean API design, SQL Server integration, secure data exchange and Azure-ready application architecture.',
      technologies: ['.NET', 'REST API', 'SQL Server', 'Azure'],
      link: 'https://github.com'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">Personal & College Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-category">{project.category}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">View Project →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
