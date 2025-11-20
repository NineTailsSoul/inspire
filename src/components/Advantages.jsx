import './Advantages.css'

function Advantages() {
  const advantages = [
    { icon: '💰', title: 'Cost-Effective', description: 'Affordable alternative to expensive monitoring systems' },
    { icon: '📍', title: 'Real-time GPS', description: 'Accurate location tracking with live coordinates' },
    { icon: '📱', title: 'SMS Alerts', description: 'Instant notifications without internet dependency' },
    { icon: '🔋', title: 'Low Power', description: 'Energy-efficient design for extended operation' },
    { icon: '⚙️', title: 'Customizable', description: 'Adjustable speed limits and alert settings' },
    { icon: '🔧', title: 'Easy Installation', description: 'Simple setup with minimal technical knowledge' },
    { icon: '📊', title: 'Data Logging', description: 'Record speed history for analysis' },
    { icon: '🌐', title: 'No Internet Required', description: 'Works independently using GSM network' },

  ]

  return (
    <section className="advantages">
      <div className="container">
        <h2 className="section-title">System Advantages</h2>

        <div className="advantages-grid">
          {advantages.map((advantage, index) => (
            <div key={index} className="advantage-card">
              <div className="advantage-icon">{advantage.icon}</div>
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantages
