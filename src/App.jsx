import React, { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Home from './pages/Home.jsx'
import Simulator from './pages/Simulator.jsx'

export default function App(){
  const [route, setRoute] = useState('home')
  const render = () => {
    if(route === 'simulator') return <Simulator />
    return <Home />
  }
  return (
    <div className="app-shell">
      <Sidebar onNavigate={(r)=>setRoute(r)} />
      <div className="main-content">
        {render()}
      </div>
    </div>
  )
}
