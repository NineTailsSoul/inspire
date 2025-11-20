import { useState } from 'react'
import './Components.css'

function Components() {
  const [expandedCard, setExpandedCard] = useState(null)

  const components = [
    {
      name: 'Arduino Uno',
      icon: '🔌',
      description: 'Main microcontroller board that processes all data and controls the system',
      specs: ['ATmega328P processor', '14 digital I/O pins', '6 analog inputs', '32KB flash memory']
    },
    {
      name: 'GPS Module (NEO-6M/8M)',
      icon: '🛰️',
      description: 'Tracks real-time location and calculates vehicle speed with high accuracy',
      specs: ['High sensitivity', 'Position accuracy: 2.5m', 'Update rate: 5Hz', 'UART communication']
    },
    {
      name: 'Mobile Application',
      icon: '📱',
      description: 'Recieve the notification of overspeeding in the app ',
      specs: ['App write', 'Firebase', 'Low Battery consumption', 'Easy Ui/UX']
    },
    {
      name: 'Power Supply (12V DC)',
      icon: '🔋',
      description: 'Provides stable power to all system components',
      specs: ['12V DC adapter', 'Voltage regulator included', 'Overcurrent protection', 'Stable output']
    },
    {
      name: 'LCD Display (16x2 I2C)',
      icon: '📺',
      description: 'Shows real-time speed, status, and system messages',
      specs: ['16 characters x 2 lines', 'I2C interface', 'Backlit display', 'Easy integration']
    },
    {
      name: 'Buzzer',
      icon: '🔔',
      description: 'Provides audible warning when speed limit is exceeded',
      specs: ['Active buzzer', '5V operation', 'Loud alert sound', 'Low power consumption']
    }
  ]

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index)
  }

  return (
    <section className="components">
      <div className="container">
        <h2 className="section-title">System Components</h2>

        <div className="components-grid">
          {components.map((component, index) => (
            <div
              key={index}
              className={`component-card ${expandedCard === index ? 'expanded' : ''}`}
              onClick={() => toggleCard(index)}
            >
              <div className="component-header">
                <div className="component-icon">{component.icon}</div>
                <h3>{component.name}</h3>
                <div className="expand-indicator">{expandedCard === index ? '−' : '+'}</div>
              </div>

              <p className="component-description">{component.description}</p>

              {expandedCard === index && (
                <ul className="component-specs">
                  {component.specs.map((spec, specIndex) => (
                    <li key={specIndex}>{spec}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Components
