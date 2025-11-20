import './HowItWorks.css'

function HowItWorks() {
  const steps = [
    { icon: '📡', title: 'GPS Tracking', description: 'Real-time location and speed data' },
    { icon: '🧠', title: 'Speed Analysis', description: 'Intelligent comparison with limits' },
    { icon: '⚠️', title: 'Alert Generation', description: 'Instant detection of violations' },
    { icon: '📱', title: 'APP Notification', description: 'Immediate notification with live location on APP' }
  ]

  return (
    <section className="how-it-works">
      <div className="container">
        <h2 className="section-title">How It Works</h2>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-wrapper">
              <div className="step-card">
                <div className="step-number">{index + 1}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="step-connector">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
