import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <h1 className="hero-title">
          <span className="lightning">⚡</span> 
          AI-Based Vehicle Speed Monitoring & Alert System 
          <span className="lightning">⚡</span>
        </h1>

        <p className="hero-tagline">
          A smart system to detect vehicle overspeeding and send real-time alerts.
        </p>

        <p className="hero-subtitle">
          Using GPS, Arduino & AI 📡🤖
        </p>

        <p className="hero-purpose">
          Designed to improve road safety through intelligent speed monitoring.
        </p>

        <div className="tech-icons">
          <span>🚗 Vehicle Tracking</span>
          <span>📍 GPS Module</span>
          <span>🔔 Alert System</span>
          <span>🔧 Arduino</span>
        </div>

        <p className="hero-author">
          Presented by: <strong>Aryan</strong> (Class 10) 🎓
        </p>

      </div>
    </section>
  )
}

export default Hero
