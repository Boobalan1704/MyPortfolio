import './Hero.css'
import profileImage from '../assets/BoobalanProfile.jpg'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-profile">
          <img src={profileImage} alt="Boobalan Somasundharam" className="profile-image" />
        </div>
        <div className="hero-text">
          <h1 className="hero-title">BOOBALAN SOMASUNDHARAM</h1>
          <p className="hero-subtitle">Software Developer | Azure Developer | Cloud Security</p>
          <p className="hero-description">
            Web Application Developer | Azure Developer | Cloud Security
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="#projects" className="btn btn-secondary">View My Work</a>
          </div>
        </div>
      </div>
    </section>
  )
}
