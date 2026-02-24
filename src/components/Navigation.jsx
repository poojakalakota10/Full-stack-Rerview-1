import React from 'react'
import '../styles/Navigation.css'

const Navigation = ({ userName, userRole, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">🏥</span>
          Student Wellness Platform
        </div>
        <div className="navbar-menu">
          <span className="user-info">
            Welcome, <strong>{userName}</strong> ({userRole})
          </span>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
