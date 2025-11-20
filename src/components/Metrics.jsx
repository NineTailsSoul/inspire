import './Metrics.css'

function Metrics() {
  const metrics = [
    { icon: '💔', value: '1.35M', label: 'Annual road deaths globally' },
    { icon: '⚡', value: '30%', label: 'Due to over-speeding' },
    { icon: '💰', value: '$50K+', label: 'Cost of traditional systems' }
  ]

  return (
    <section className="metrics">
      <div className="container">
        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <div key={index} className="metric-card">
              <div className="metric-icon">{metric.icon}</div>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Metrics
