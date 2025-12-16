import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ServerLog from './ClassComps/ServerLog'

function App() {
  const [shown, setShown] = useState(true)

  let showAndHide=()=>{
    setShown(!shown)
  }

  return (
    <>
      <div style={{display: shown ? 'block' : 'none'}}>
        <ServerLog isActive={shown}/>
      </div>
      <button onClick={() => {showAndHide()}}>{shown ? 'Hide Logs' : 'Show Logs'}</button>
    </>
  )
}

export default App