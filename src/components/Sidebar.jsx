import React, { useState } from 'react'

export default function Sidebar({ onNavigate }){
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="mobile-topbar">
        <button className="hamb" onClick={()=>setOpen(!open)}>☰</button>
        <div className="brand">Imóvel</div>
      </div>

      <aside className={`sidebar ${open? 'open':''}`}>
        <div className="brand-large">Imóvel</div>
        <nav className="nav">
          <button className="nav-btn" onClick={()=>{ onNavigate('home'); setOpen(false) }}>Início</button>
          <button className="nav-btn" onClick={()=>{ onNavigate('simulator'); setOpen(false) }}>Simular</button>
          <button className="nav-btn" onClick={()=>{ onNavigate('imoveis'); setOpen(false) }}>Imóveis</button>
          <button className="nav-btn" onClick={()=>{ onNavigate('conta'); setOpen(false) }}>Conta</button>
        </nav>
      </aside>
    </>
  )
}
