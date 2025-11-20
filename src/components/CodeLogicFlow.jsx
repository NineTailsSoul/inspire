import './CodeLogicFlow.css'

function CodeLogic() {
  const logicSteps = [
    { icon: '🛰', title: 'GPS Data Acquisition', description: 'Continuously receive location and speed data from GPS module' },
    { icon: '🔍', title: 'Speed Comparison', description: 'Compare current speed against predefined speed limit threshold' },
    { icon: '⚠️', title: 'Warning', description: 'Activate buzzer and display alert message on LCD screen' },
    { icon: '📱', title: 'APP Notification', description: 'Send Notification to APP ' },
    { icon: '🔄', title: 'Continuous Monitoring', description: 'Loop back to monitor speed in real-time' }
  ]

  const codeSnippet = `// Speed Monitoring Logic
void loop() {
  // Read GPS data
  while (gpsSerial.available() > 0) {
    gps.encode(gpsSerial.read());
  }

  // Get current speed
  float speed = gps.speed.kmph();

  // Check speed limit
  if (speed > SPEED_LIMIT) {
    digitalWrite(BUZZER_PIN, HIGH);
    lcd.clear();
    lcd.print("OVERSPEEDING!");
    lcd.setCursor(0,1);
    lcd.print("Speed: " + String(speed));

    // Send SMS alert
    sendSMSAlert(speed,
      gps.location.lat(),
      gps.location.lng());
  } else {
    digitalWrite(BUZZER_PIN, LOW);
  }
}`

  return (
    <section className="code-logic">
      <div className="container">
        <h2 className="section-title">Code Logic Flow</h2>

        <div className="logic-flow">
          {logicSteps.map((step, index) => (
            <div key={index} className="logic-step">
              <div className="logic-icon">{step.icon}</div>
              <div className="logic-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < logicSteps.length - 1 && (
                <div className="logic-arrow">↓</div>
              )}
            </div>
          ))}
        </div>

        <div className="code-snippet">
          <div className="code-header">
            <span className="code-dot red"></span>
            <span className="code-dot yellow"></span>
            <span className="code-dot green"></span>
            <span className="code-title">Arduino Code</span>
          </div>
          <pre className="code-content">{codeSnippet}</pre>
        </div>
      </div>
    </section>
  )
}

export default CodeLogic
