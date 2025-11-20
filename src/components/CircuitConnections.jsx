import { useState } from "react";
import "./CircuitConnections.css";

function CircuitConnections() {
  // Removed GSM Module entries
  const connections = [
    { component: "GPS Module", pin: "TX", to: "Arduino Pin 10" },
    { component: "GPS Module", pin: "RX", to: "Arduino Pin 11" },
    { component: "GPS Module", pin: "VCC", to: "5V" },
    { component: "GPS Module", pin: "GND", to: "GND" },

    { component: "LCD Display", pin: "SDA", to: "Arduino A4" },
    { component: "LCD Display", pin: "SCL", to: "Arduino A5" },
    { component: "LCD Display", pin: "VCC", to: "5V" },
    { component: "LCD Display", pin: "GND", to: "GND" },

    { component: "Buzzer", pin: "Positive", to: "Arduino Pin 8" },
    { component: "Buzzer", pin: "Negative", to: "GND" },
  ];

  // Store selected component
  const [selected, setSelected] = useState(null);

  // Get unique components
  const components = [...new Set(connections.map((c) => c.component))];

  return (
    <section className="circuit-connections">
      <div className="container">
        <h2 className="section-title">Circuit Connections</h2>

        {/* Component Buttons */}
        <div className="component-selector">
          {components.map((comp, idx) => (
            <button
              key={idx}
              className={`comp-btn ${selected === comp ? "active" : ""}`}
              onClick={() => setSelected(selected === comp ? null : comp)}
            >
              {comp}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="connections-table">
          <div className="table-header">
            <div className="table-cell">Component</div>
            <div className="table-cell">Pin</div>
            <div className="table-cell">Connected To</div>
          </div>

          {connections
            .filter((conn) => !selected || conn.component === selected)
            .map((conn, index) => (
              <div key={index} className="table-row show-row">
                <div className="table-cell">{conn.component}</div>
                <div className="table-cell pin-badge">{conn.pin}</div>
                <div className="table-cell connection-badge">{conn.to}</div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

export default CircuitConnections;
