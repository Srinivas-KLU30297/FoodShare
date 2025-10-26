import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useNotification } from '../context/NotificationContext'
import axios from 'axios'

const Signup = () => {
  const { addNotification } = useNotification()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    full_name: '',
    mobile_number: '',
    email: '',
    password: '',
    role: 'donor',
    donor_type: ''
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post('http://localhost:5000/api/auth/signup', formData)
      addNotification('success', response.data.message || 'Account created successfully!')
      navigate('/login')
    } catch (error) {
      addNotification('error', error.response?.data?.error || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignup = () => {
    window.location.href = 'http://localhost:5000/api/auth/google'
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <div className="auth-container">
          <div className="card auth-card">
            <button 
              onClick={() => navigate('/')} 
              className="btn-outline btn-sm"
              style={{ marginBottom: '24px' }}
            >
              ← Back
            </button>

                <div className="page-header">
                  <h1>Create Your Account</h1>
                  <p>Join us in fighting food waste 🌱</p>
                </div>

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="full_name">Full Name</label>
                <input
                  type="text"
                  id="full_name"
                  name="full_name"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="mobile_number">Mobile Number</label>
                <input
                  type="tel"
                  id="mobile_number"
                  name="mobile_number"
                  className="form-input"
                  placeholder="Enter your mobile number"
                  value={formData.mobile_number}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-input"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="donor_type">Donor Type</label>
                <select
                  id="donor_type"
                  name="donor_type"
                  className="form-select"
                  value={formData.donor_type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select donor type</option>
                  <option value="Individual">Individual</option>
                  <option value="Restaurant">Restaurant</option>
                  <option value="College">College</option>
                  <option value="University">University</option>
                  <option value="Organization">Organization</option>
                  <option value="NGO">NGO</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="btn-primary btn-large"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </form>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <button 
              onClick={handleGoogleSignup}
              className="btn-outline btn-large"
            >
              <img 
                src="https://www.google.com/favicon.ico" 
                alt="Google" 
                width="20" 
                height="20"
              />
              Continue with Google
            </button>

            <div className="auth-footer">
              <p>
                Already have an account? <Link to="/login">Sign In</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
