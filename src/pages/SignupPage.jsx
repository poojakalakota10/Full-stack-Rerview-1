import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/LoginPage.css' // reuse the same styles as login page

const SignupPage = ({ onSignup }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    const err = onSignup(email, password, role)
    if (err) {
      setError(err)
      return
    }

    // after successful signup, redirect
    navigate(role === 'admin' ? '/admin' : '/student')
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>📝 Create Account</h1>
          <p>Sign up for the Student Wellness Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Register As</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            Sign Up
          </button>
        </form>

        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          Already have an account?{' '}
          <Link to="/" style={{ color: '#667eea', textDecoration: 'underline' }}>
            Log in
          </Link>
        </p>

        <div className="demo-info">
          <p><strong>Note:</strong> This is a demo; credentials won't be stored.</p>
        </div>
      </div>
    </div>
  )
}

export default SignupPage
