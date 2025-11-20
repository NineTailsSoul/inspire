import Hero from './components/Hero'
import ProblemSolution from './components/ProblemSolution'
import Metrics from './components/Metrics'
import Mission from './components/Mission'
import HowItWorks from './components/HowItWorks'
import Components from './components/Components'
import CircuitConnections from './components/CircuitConnections'
import CodeLogic from './components/CodeLogicFlow'
import Advantages from './components/Advantages'
import FutureEnhancements from './components/FutureEnhancements'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Hero />
      <ProblemSolution />
      <Metrics />
      <Mission />
      <HowItWorks />
      <Components />
      <CircuitConnections />
      <CodeLogic />
      <Advantages />
      <FutureEnhancements />
      <Footer />
    </div>
  )
}

export default App
