import './Skills.css'

export default function Skills() {
  const skills = {
    'Azure & Cloud': ['Microsoft Azure', 'Azure Key Vault', 'App Registrations', 'Cloud Integration', 'Identity & Access'],
    'Web & Application Development': ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Design', 'REST APIs'],
    'Backend & Databases': ['.NET Development', 'SQL Server', 'Database Design', 'PowerBuilder', 'API Integration'],
    'Enterprise Platforms': ['OutSystems', 'SharePoint', 'Power BI', 'Tableau'],
    'Cloud Security': ['Azure Secrets Management', 'App Authentication', 'Access Policies', 'Credential Security'],
    'AI & Development': ['Python', 'Machine Learning', 'Claude Developer Foundations', 'AI Application Development', 'Google Colab']
  }

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, skillList]) => (
            <div key={category} className="skill-category">
              <h3>{category}</h3>
              <ul>
                {skillList.map((skill) => (
                  <li key={skill} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
