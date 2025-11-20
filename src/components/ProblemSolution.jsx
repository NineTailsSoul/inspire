import './ProblemSolution.css'

function ProblemSolution() {
  return (
    <section className="problem-solution">
      <div className="container">
        <h2 className="section-title">Road Safety Revolution</h2>

        <div className="ps-grid">
          <div className="ps-card problem-card">
            <div className="ps-icon">💡</div>
            <h3>The Problem</h3>
            <p>Over-speeding is a major cause of accidents. Traditional monitoring systems are costly and limited.</p>
          </div>

          <div className="ps-card solution-card">
            <div className="ps-icon">🎯</div>
            <h3>Our Solution</h3>
            <p>A low-cost smart system that:</p>
            <ul className="solution-list">
              <li>Monitors speed using GPS</li>
              <li>Detects overspeeding</li>
              <li>Notify on the APP</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProblemSolution
