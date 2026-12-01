import './Experience.css'

export default function Experience() {
  const experiences = [
    {
      id: 1,
      role: 'Software Developer — PowerBuilder & Azure Key Vault Integration',
      company: 'TATA CONSULTANCY SERVICES (TCS)',
      period: 'Last 7 months',
      description: 'Contributed to an enterprise application enhancement project that replaced hardcoded credentials with secure Microsoft Azure Key Vault storage. Configured Azure App Registrations, Key Vault resources, application identities and access permissions. Managed application secrets and supported secure credential retrieval across 15+ PowerBuilder applications. Performed integration testing, connectivity validation and troubleshooting to ensure reliable application-to-vault communication and stronger credential security.'
    },
    {
      id: 2,
      role: 'Software Developer — OutSystems Application Development',
      company: 'TATA CONSULTANCY SERVICES (TCS)',
      period: '2024 – Present',
      description: 'Developed enterprise applications by translating business requirements into functional features and reusable components. Built responsive interfaces, implemented REST API integrations and worked with SQL Server to retrieve, process and maintain application data. Enhanced existing functionality and collaborated through Agile sprint activities to deliver development milestones.'
    },
    {
      id: 3,
      role: 'Full Stack Developer',
      company: 'Academic & Side Projects',
      period: '2022 – 2024',
      description: 'Built IoT systems, reservation systems, and chatbots using Python, JavaScript, HTML, CSS. Implemented database management and API integrations. Performed automation testing using Selenium. Hands-on ML experience through Google Colab projects.'
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>{exp.role}</h3>
                <p className="company">{exp.company}</p>
                <p className="period">{exp.period}</p>
                <p className="description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
