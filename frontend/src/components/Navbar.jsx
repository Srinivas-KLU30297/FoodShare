import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import NotificationBell from './NotificationBell'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex-between">
              <Link to="/" className="nav-logo">
                <span className="logo-icon">🌱</span>
                <span className="logo-text">Food Share</span>
              </Link>

          <div className="nav-menu">
            {user ? (
              <>
                {user.role === 'donor' ? (
                  <>
                    <Link to="/dashboard" className="nav-link">Dashboard</Link>
                    <Link to="/donate" className="nav-link">Donate Food</Link>
                  </>
                ) : (
                  <>
                    <Link to="/find-food" className="nav-link">Find Food</Link>
                  </>
                )}
                <Link to="/impact" className="nav-link">Impact</Link>
              </>
            ) : (
              <>
                <Link to="/find-food" className="nav-link">Find Food</Link>
                <Link to="/login" className="nav-link">Login</Link>
              </>
            )}
          </div>

          <div className="nav-right">
            {user && <NotificationBell />}
            {user ? (
              <div className="user-menu">
                <span className="user-name">{user.full_name}</span>
                <button onClick={handleLogout} className="btn-outline btn-sm">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/signup" className="btn-primary btn-sm">
                Sign Up
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
