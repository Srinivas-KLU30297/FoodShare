import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import DonatePage from './pages/DonatePage'
import DonorDashboard from './pages/DonorDashboard'
import ReceiverMap from './pages/ReceiverMap'
import Profile from './pages/Profile'
import ImpactStats from './pages/ImpactStats'
import AuthCallback from './pages/AuthCallback'
import './App.css'
import './styles/minimal.css'



// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'donor' ? '/dashboard' : '/find-food'} />
  }

  return children
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <div className="app">
            <Navbar />
            <main className="main-content">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                
                {/* Donor-Only Routes */}
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute allowedRoles={['donor']}>
                      <DonorDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/donate" 
                  element={
                    <ProtectedRoute allowedRoles={['donor']}>
                      <DonatePage />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Receiver-Only Routes */}
                <Route 
                  path="/find-food" 
                  element={
                    <ProtectedRoute allowedRoles={['receiver']}>
                      <ReceiverMap />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Shared Protected Routes */}
                <Route 
                  path="/profile" 
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/impact" 
                  element={
                    <ProtectedRoute>
                      <ImpactStats />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
