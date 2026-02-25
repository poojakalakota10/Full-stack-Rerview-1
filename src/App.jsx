import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navigation from './components/Navigation'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import './styles/App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const [userName, setUserName] = useState('')

  // simple in-memory account store: email -> { password, role }
  const [accounts, setAccounts] = useState(() => {
    // load from localStorage if present, otherwise fall back to default demo users
    try {
      const stored = localStorage.getItem('accounts')
      if (stored) return JSON.parse(stored)
    } catch (e) {
      console.error('Failed to parse accounts from storage', e)
    }
    return {
      'student@university.edu': { password: 'password123', role: 'student' },
      'admin@university.edu': { password: 'admin123', role: 'admin' },
    }
  })

  const handleLogin = (email, password, role) => {
    // Basic validation against the in-memory store
    const acct = accounts[email]
    if (!acct || acct.password !== password) {
      return 'Invalid email or password'
    }
    // successful
    setIsLoggedIn(true)
    setUserRole(acct.role)
    setUserName(email.split('@')[0])
    return null
  }

  const handleSignup = (email, password, role) => {
    if (accounts[email]) {
      return 'Email already registered'
    }
    // add new account
    setAccounts((prev) => {
      const updated = {
        ...prev,
        [email]: { password, role },
      }
      return updated
    })
    // log user in immediately without re-checking the store (avoids async state issue)
    setIsLoggedIn(true)
    setUserRole(role)
    setUserName(email.split('@')[0])
    return null
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    setUserName('')
  }

  // keep accounts in localStorage to survive reloads
  React.useEffect(() => {
    try {
      localStorage.setItem('accounts', JSON.stringify(accounts))
    } catch (e) {
      console.error('Unable to save accounts', e)
    }
  }, [accounts])

  return (
    <Router>
      {isLoggedIn && <Navigation userName={userName} userRole={userRole} onLogout={handleLogout} />}
      <Routes>
        {!isLoggedIn ? (
          <>
            <Route path="/signup" element={<SignupPage onSignup={handleSignup} />} />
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
            <Route path="/*" element={<Navigate to="/student"replace />} />
          </>
        )}
      </Routes>
    </Router>
  )
}

export default App
