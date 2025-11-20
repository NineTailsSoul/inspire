import './FutureEnhancements.css'

function FutureEnhancements() {
  const enhancements = [
    { icon: '🎤', title: 'AI Voice Alerts', description: 'Natural language warnings and instructions' },
    { icon: '📊', title: 'Live Dashboard', description: 'Web-based real-time monitoring portal' },
    { icon: '💾', title: 'Data Logging', description: 'Cloud storage for trip history and analytics' },
    { icon: '🌐', title: 'IoT Integration', description: 'Connect to smart home and vehicle systems' },
    { icon: '🤖', title: 'Machine Learning', description: 'Predictive analysis for safer driving patterns' },
    { icon: '📲', title: 'Mobile App', description: 'Dedicated smartphone application for control' }
  ]

  return (
    <section className="future-enhancements">
      <div className="container">
        <h2 className="section-title">Future Enhancements</h2>

        <div className="enhancements-grid">
          {enhancements.map((enhancement, index) => (
            <div key={index} className="enhancement-card">
              <div className="enhancement-icon-wrapper">
                <div className="enhancement-icon">{enhancement.icon}</div>
              </div>
              <h3>{enhancement.title}</h3>
              <p>{enhancement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FutureEnhancements
