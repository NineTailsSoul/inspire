import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Contact</h3>
            <p>20240103228@asose.in</p>
          </div>

          <div className="footer-section">
            <h3>Project Info</h3>
            <p>Class 10 – Science Project</p>
          </div>

          <div className="footer-section">
            <h3>Mission</h3>
            <p className="footer-quote">"Together, we can make roads safer."</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 AI-Based Vehicle Speed Monitoring System. Created by Aryan Singh.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
