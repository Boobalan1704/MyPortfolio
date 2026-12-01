import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Let&apos;s connect!</h3>
            <p>Interested in web applications, Azure, cloud security or professional opportunities? Reach out through a direct channel below.</p>

            <div className="contact-links">
              <a href="mailto:boobalangs143@gmail.com" className="contact-link">
                <span className="icon">📧</span>
                <span>boobalangs143@gmail.com</span>
              </a>
              <a href="tel:+918526718510" className="contact-link">
                <span className="icon">📱</span>
                <span>+91 8526718510</span>
              </a>
              <a href="https://www.linkedin.com/in/boobalan-gs/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="icon">💼</span>
                <span>LinkedIn - Boobalan GS</span>
              </a>
              <a href="https://github.com/Boobalan1704/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="icon">🐙</span>
                <span>GitHub - Boobalan1704</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 Boobalan Somasundharam. All rights reserved.</p>
      </footer>
    </section>
  )
}
