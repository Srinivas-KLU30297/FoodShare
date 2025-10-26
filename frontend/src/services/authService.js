import api from './api'

export const signup = async (userData) => {
  const response = await api.post('/auth/signup', userData)
  return response.data
}

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  return response.data
}

export const requestOTPLogin = async (email) => {
  const response = await api.post('/auth/otp-login', { email })
  return response.data
}

export const verifyOTPLogin = async (email, otp) => {
  const response = await api.post('/auth/verify-otp', { email, otp })
  return response.data
}

export const requestPasswordReset = async (email) => {
  const response = await api.post('/auth/forgot-password', { email })
  return response.data
}

export const resetPassword = async (email, otp, newPassword) => {
  const response = await api.post('/auth/reset-password', { email, otp, newPassword })
  return response.data
}

export const logout = async () => {
  const refreshToken = localStorage.getItem('refreshToken')
  await api.post('/auth/logout', { refreshToken })
}

export const googleLogin = () => {
  window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`
}
