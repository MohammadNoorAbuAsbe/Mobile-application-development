import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserSearch from './UserSearch.jsx'
import Timer from './Timer.jsx'
function App() {
const [showTimer, setShowTimer] = useState(true)
  return (
    <>
    <UserSearch/> 
    <button onClick={() => setShowTimer(!showTimer)}>Toggle Timer</button> 
    {showTimer && <Timer/>}
    </>
  )
}

export default App
