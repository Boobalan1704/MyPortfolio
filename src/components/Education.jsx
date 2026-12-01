import './Education.css'

export default function Education() {
  const education = [
    {
      id: 1,
      degree: 'Master of Computer Applications (MCA)',
      field: 'Computer Applications',
      school: 'University of Madras — Currently Pursuing',
      year: '2025 - Expected May 2027',
      details: 'Advanced studies in software development, enterprise applications, cloud technologies and system architecture.'
    },
    {
      id: 2,
      degree: 'Bachelor of Science',
      field: 'Artificial Intelligence & Machine Learning',
      school: 'Rathinam College of Arts and Science',
      year: '2021 - 2024',
      details: 'Department Rank: 1st. Studied Artificial Intelligence, Machine Learning, data structures, databases, web development and software engineering through academic and practical projects.'
    },
    {
      id: 3,
      degree: 'Certifications & Training',
      field: 'Professional Development',
      school: 'Multiple Platforms',
      year: '2023 - Present',
      details: 'Anthropic Claude Developer Foundations | Microsoft Azure Fundamentals (AZ-900) | OutSystems Associate Certifications | Power BI Associate | Scaler DBMS Fundamentals | NPTEL Software Testing'
    }
  ]

  return (
    <section id="education" className="education">
      <div className="education-container">
        <h2 className="section-title">Education</h2>
        <div className="education-list">
          {education.map((edu) => (
            <div key={edu.id} className="education-card">
              <div className="education-header">
                <h3>{edu.degree}</h3>
                <span className="year">{edu.year}</span>
              </div>
              <p className="field">{edu.field}</p>
              <p className="school">{edu.school}</p>
              <p className="details">{edu.details}</p>
            </div>
          ))}
        </div>

        <div className="certifications-cta">
          <h3>View All Certifications</h3>
          <p>Click below to see detailed certifications and professional credentials</p>
          <a href="#certifications" className="view-cert-btn">
            View Certifications →
          </a>
        </div>
      </div>
    </section>
  )
}
