import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { requestPasswordReset, resetPassword } from '../services/authService'
import { useNotification } from '../context/NotificationContext'
import '../styles/auth.css'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const { addNotification } = useNotification()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({ email: '', otp: '', newPassword: '', confirmPassword: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRequestOTP = async (e) => {
    e.preventDefault()
    try {
      await requestPasswordReset(formData.email)
      setStep(2)
      addNotification('OTP sent to your email!', 'success')
    } catch (error) {
      addNotification(error.response?.data?.error || 'Failed to send OTP', 'error')
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    if (formData.newPassword !== formData.confirmPassword) {
      addNotification('Passwords do not match', 'error')
      return
    }
    try {
      await resetPassword(formData.email, formData.otp, formData.newPassword)
      addNotification('Password reset successful!', 'success')
      navigate('/login')
    } catch (error) {
      addNotification(error.response?.data?.error || 'Password reset failed', 'error')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Reset Password</h2>
        <p className="auth-subtitle">
          {step === 1 ? 'Enter your email to receive OTP' : 'Enter OTP and new password'}
        </p>

        {step === 1 ? (
          <form onSubmit={handleRequestOTP} className="auth-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>
            <button type="submit" className="btn-primary">Send OTP</button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="auth-form">
            <div className="form-group">
              <label>OTP</label>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                required
                maxLength="6"
                placeholder="Enter 6-digit OTP"
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                required
                minLength="6"
                placeholder="Enter new password"
              />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Confirm new password"
              />
            </div>
            <button type="submit" className="btn-primary">Reset Password</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default ForgotPassword
