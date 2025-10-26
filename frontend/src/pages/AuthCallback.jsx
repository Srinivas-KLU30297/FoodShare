import React, { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const AuthCallback = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => {
    const token = searchParams.get('token')
    const refresh = searchParams.get('refresh')

    if (token && refresh) {
      localStorage.setItem('accessToken', token)
      localStorage.setItem('refreshToken', refresh)
      navigate('/dashboard')
    } else {
      navigate('/login')
    }
  }, [searchParams, navigate])

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      fontSize: '20px' 
    }}>
      Logging in with Google...
    </div>
  )
}

export default AuthCallback
