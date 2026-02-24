import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navigation from './components/Navigation'
import LoginPage from './pages/LoginPage'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import './styles/App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const [userName, setUserName] = useState('')

  const handleLogin = (email, password, role) => {
    // In a real app, this would authenticate against a backend
    setIsLoggedIn(true)
    setUserRole(role)
    setUserName(email.split('@')[0])
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    setUserName('')
  }

  return (
    <Router>
      {isLoggedIn && <Navigation userName={userName} userRole={userRole} onLogout={handleLogout} />}
      <Routes>
        {!isLoggedIn ? (
          <>
            <Route path="/*" element={<LoginPage onLogin={handleLogin} />} />
          </>
        ) : userRole === 'admin' ? (
          <>
            <Route path="/admin/*" element={<AdminDashboard />} />
            <Route path="/*" element={<Navigate to="/admin" replace />} />
          </>
        ) : (
          <>
            <Route path="/student/*" element={<StudentDashboard />} />
            <Route path="/*" element={<Navigate to="/student" replace />} />
          </>
        )}
      </Routes>
    </Router>
  )
}

export default App
