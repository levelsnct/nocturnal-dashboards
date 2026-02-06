import { Routes, Route, Link, useLocation } from 'react-router-dom'
import LPDashboard from './LPDashboard'
import NEARDashboard from './NEARDashboard'

function Nav() {
  const loc = useLocation()
  const links = [
    { to: "/", label: "LP FILLED QUOTES" },
    { to: "/explorer", label: "NEAR INTENTS EXPLORER" },
  ]

  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: 4, padding: "8px 12px",
      background: "linear-gradient(180deg, #0D0D14 0%, #08080D 100%)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 6, marginRight: 20
      }}>
        <div style={{
          width: 24, height: 24, borderRadius: 5,
          background: "linear-gradient(135deg, #F7931A, #627EEA)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, fontWeight: 900, color: "#000"
        }}>N</div>
        <span style={{
          fontSize: 11, fontWeight: 800, letterSpacing: 2, color: "#fff",
          fontFamily: "'IBM Plex Mono', monospace"
        }}>NOCTURNAL LABS</span>
      </div>
      {links.map(l => {
        const active = l.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(l.to)
        return (
          <Link key={l.to} to={l.to} style={{
            padding: "8px 18px", borderRadius: 5, textDecoration: "none",
            fontSize: 10, fontWeight: 700, letterSpacing: 1.2,
            fontFamily: "'IBM Plex Mono', monospace",
            background: active ? "rgba(247,147,26,0.15)" : "rgba(255,255,255,0.03)",
            color: active ? "#F7931A" : "#555",
            border: active ? "1px solid rgba(247,147,26,0.25)" : "1px solid transparent",
            transition: "all 0.15s",
          }}>{l.label}</Link>
        )
      })}
    </nav>
  )
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#08080D" }}>
      <Nav />
      <Routes>
        <Route path="/" element={<LPDashboard />} />
        <Route path="/explorer" element={<NEARDashboard />} />
      </Routes>
    </div>
  )
}
