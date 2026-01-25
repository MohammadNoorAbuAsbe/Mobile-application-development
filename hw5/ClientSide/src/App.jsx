import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import LegoList from './components/LegoList'

function App() {
  const [token, setToken] = useState(null)

  const handleLogin = (receivedToken) => {
    setToken(receivedToken)
  }

  const handleLogout = () => {
    setToken(null)
  }

  return (
    <div className="App">
      <h1>Lego Collector System</h1>
      
      {!token ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div>
          <button onClick={handleLogout} style={{ marginBottom: '20px' }}>
            Logout
          </button>
          <LegoList token={token} />
        </div>
      )}
    </div>
  )
}

export default App
