import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useNotification } from '../context/NotificationContext'
import axios from 'axios'

const Login = () => {
  const { login } = useAuth()
  const { addNotification } = useNotification()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', formData)
      
      if (response.data.accessToken) {
        localStorage.setItem('accessToken', response.data.accessToken)
        localStorage.setItem('refreshToken', response.data.refreshToken)
        login(response.data.user)
        addNotification('Login successful!', 'success')
        
        // Redirect based on role
        if (response.data.user.role === 'receiver') {
          navigate('/find-food')
        } else {
          navigate('/dashboard')
        }
      }
    } catch (error) {
      addNotification(error.response?.data?.error || 'Login failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/api/auth/google'
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <div className="auth-container">
          <div className="card auth-card">
                <div className="page-header">
                  <h1>Welcome Back</h1>
                  <p>Sign in to continue your environmental impact journey</p>
                </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="form-input"
                  required
                />
              </div>

              <button type="submit" className="btn-primary btn-large" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <button onClick={handleGoogleLogin} className="btn-outline btn-large">
              <img src="https://www.google.com/favicon.ico" alt="Google" width="20" height="20" />
              Continue with Google
            </button>

            <div className="auth-footer">
              <p>
                Don't have an account? <Link to="/signup">Sign Up</Link>
              </p>
              <Link to="/forgot-password" className="forgot-password">
                Forgot your password?
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
