import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a <strong>Web and Software Developer at Tata Consultancy Services</strong> with more than two years of experience building, enhancing and maintaining enterprise applications.
            </p>
            <p>
              <strong>Azure & Cloud Expertise:</strong> Experienced in integrating applications with Microsoft Azure, managing Azure Key Vault secrets, configuring App Registrations, identities and access permissions, and supporting secure runtime credential retrieval.
            </p>
            <p>
              <strong>Development Expertise:</strong> Skilled in RESTful API integration, PowerBuilder, OutSystems, .NET, SQL Server, database operations, application troubleshooting and responsive web technologies. I am <strong>Anthropic Claude Developer Certified</strong> and interested in AI-powered application development.
            </p>
            <p>
              <strong>My Focus:</strong> Building secure, scalable, reliable and efficient solutions, with a strong foundation in Artificial Intelligence and Machine Learning and a commitment to continuous learning across cloud and application development.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <h3>2+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Applications Supported</p>
            </div>
            <div className="stat">
              <h3>Claude</h3>
              <p>Developer Certified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
