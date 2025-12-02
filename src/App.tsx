import { APITester } from './APITester'
import './index.css'
import { sessionReplayPlugin } from '@amplitude/plugin-session-replay-browser'

import logo from './logo.svg'
import reactLogo from './react.svg'

export function App() {
  console.log(1)
  console.log(sessionReplayPlugin)
  console.log(2)

  return (
    <div className="app">
      <div className="logo-container">
        <img src={logo} alt="Bun Logo" className="logo bun-logo" />
        <img src={reactLogo} alt="React Logo" className="logo react-logo" />
      </div>

      <h1>Bun + React</h1>
      <p>
        Edit <code>src/App.tsx</code> and save to test HMR
      </p>
      <APITester />
    </div>
  )
}

export default App
