import { useState } from 'react'
import './Certifications.css'

import az900Image from '../assets/certifications/BoobalanAz900.jpg'
import outSystemsImage from '../assets/certifications/Boobalan S OutSystems Certificate.jpg'
import claudeImage from '../assets/certifications/BoobalanClaude.jpg'
import ibmDVImage from '../assets/certifications/IBM DV0151EN Certificate _ Cognitive Class.jpg'
import ibmRImage from '../assets/certifications/IBM Data Visualization Using R Certification.jpg'
import ibmBadgeImage from '../assets/certifications/IBM Data Visualization Using R Badge.jpg'
import dbmsImage from '../assets/certifications/DBMS certificate.jpg'
import internImage from '../assets/certifications/Boobalan S_Intern Certificate.jpg'
import mlAlgorithmImage from '../assets/certifications/Ml Algorithm Great learning.jpg'
import mlApplicationImage from '../assets/certifications/Ml Application Great learning.jpg'
import leadershipImage from '../assets/certifications/Youth Leadership-2023.jpg'

export default function Certifications() {
  const [selectedImage, setSelectedImage] = useState(null)
  
  const certificationsData = [
    {
      id: 1,
      category: 'Microsoft Azure',
      description: 'Microsoft Azure Fundamentals',
      certificates: [
        {
          title: 'Microsoft Azure Fundamentals - AZ-900',
          image: az900Image,
          downloadable: false
        }
      ]
    },
    {
      id: 2,
      category: 'OutSystems Professional Certifications',
      description: 'Associate Level Certifications',
      certificates: [
        {
          title: 'OutSystems Associate Level - ODC',
          image: outSystemsImage,
          downloadable: false
        },
        {
          title: 'OutSystems Associate Level - O11',
          image: outSystemsImage,
          downloadable: false
        }
      ]
    },
    {
      id: 3,
      category: 'Anthropic Claude',
      description: 'Claude Developer Foundations Certification',
      certificates: [
        {
          title: 'Claude Developer Foundations',
          image: claudeImage,
          downloadable: false
        }
      ]
    },
    {
      id: 4,
      category: 'IBM Data Visualization',
      description: 'Professional Data Visualization Certificates',
      certificates: [
        {
          title: 'IBM DV0151EN Certificate - Cognitive Class',
          image: ibmDVImage,
          downloadable: false
        },
        {
          title: 'IBM Data Visualization Using R',
          image: ibmRImage,
          downloadable: false
        },
        {
          title: 'IBM Data Visualization Using R Badge',
          image: ibmBadgeImage,
          downloadable: false
        }
      ]
    },
    {
      id: 5,
      category: 'Database Management',
      description: 'Scaler DBMS Fundamentals',
      certificates: [
        {
          title: 'Scaler - Database Management Systems',
          image: dbmsImage,
          downloadable: false
        }
      ]
    },
    {
      id: 6,
      category: 'Machine Learning Internship',
      description: 'Professional Internship Certification',
      certificates: [
        {
          title: 'Machine Learning Internship Certificate',
          image: internImage,
          downloadable: false
        }
      ]
    },
    {
      id: 7,
      category: 'Machine Learning Courses',
      description: 'Great Learning ML Courses',
      certificates: [
        {
          title: 'ML Algorithms - Great Learning',
          image: mlAlgorithmImage,
          downloadable: false
        },
        {
          title: 'ML Applications - Great Learning',
          image: mlApplicationImage,
          downloadable: false
        }
      ]
    },
    {
      id: 8,
      category: 'Leadership & Development',
      description: 'Youth Leadership Program',
      certificates: [
        {
          title: 'Youth Leadership Program - 2023',
          image: leadershipImage,
          downloadable: false
        }
      ]
    }
  ]

  return (
    <section id="certifications" className="certifications">
      {/* Fullscreen Modal for Certificate Viewing */}
      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)}>✕</button>
            <img src={selectedImage} alt="Certificate Fullscreen" className="modal-image" />
          </div>
        </div>
      )}

      <div className="certifications-container">
        <h2 className="section-title">Professional Certifications</h2>
        <p className="certifications-subtitle">Industry-recognized credentials and professional achievements</p>

        <div className="resume-section">
          <div className="resume-box">
            <span className="resume-icon">📄</span>
            <div className="resume-content">
              <h3>Download Resume</h3>
              <p>View my complete professional profile and experience</p>
            </div>
            <a href={`${import.meta.env.BASE_URL}documents/Resume.pdf`} download className="resume-download-btn">
              Download PDF
            </a>
          </div>
        </div>

        <div className="certifications-grid">
          {certificationsData.map((cert) => (
            <div key={cert.id} className="certification-category">
              <div className="category-header">
                <h3>{cert.category}</h3>
                <p>{cert.description}</p>
              </div>

              <div className="certificates-list">
                {cert.certificates.map((item, index) => (
                  <div key={index} className="certificate-item">
                    <div className="certificate-image-wrapper" onClick={() => setSelectedImage(item.image)}>
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="certificate-image"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="%23e0e0e0" width="100" height="100"/><text x="50" y="50" text-anchor="middle" dy=".3em" fill="%23999" font-size="12">Image Not Found</text></svg>'
                        }}
                      />
                      <div className="view-fullscreen">🔍 Click to View</div>
                    </div>
                    <div className="certificate-info">
                      <h4>{item.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
