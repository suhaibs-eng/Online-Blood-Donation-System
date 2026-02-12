import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import FindDonors from './pages/FindDonors'
import './styles.css'

function Navbar() {
  const location = useLocation()
  const isLoggedIn = !!localStorage.getItem('token')
  
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🩸 Blood Donation Portal</Link>
      </div>
      <div className="nav-links">
        <Link to="/find-donors" className={location.pathname === '/find-donors' ? 'active' : ''}>
          Find Donors
        </Link>
        {isLoggedIn ? (
          <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
            Dashboard
          </Link>
        ) : (
          <>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              Login
            </Link>
            <Link to="/register" className={location.pathname === '/register' ? 'active' : ''}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/find-donors" element={<FindDonors />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© 2025 Blood Donation Portal. Save lives, donate blood.</p>
      </footer>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
