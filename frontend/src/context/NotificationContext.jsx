import React, { createContext, useState, useEffect, useContext } from 'react'
import { connectSocket, disconnectSocket, onDonationClaimed } from '../services/socketService'
import { useAuth } from './AuthContext'
import Notification from '../components/Notification'

const NotificationContext = createContext()

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider')
  }
  return context
}

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      connectSocket()

      onDonationClaimed(user.id, (data) => {
        const notification = {
          id: Date.now(),
          message: `${data.receiver.full_name} claimed your donation!`,
          type: 'success',
          data
        }
        setNotifications(prev => [...prev, notification])

        setTimeout(() => {
          removeNotification(notification.id)
        }, 5000)
      })

      return () => {
        disconnectSocket()
      }
    }
  }, [user])

  const addNotification = (message, type = 'info') => {
    const notification = {
      id: Date.now(),
      message,
      type
    }
    setNotifications(prev => [...prev, notification])

    setTimeout(() => {
      removeNotification(notification.id)
    }, 5000)
  }

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <NotificationContext.Provider value={{ addNotification }}>
      {children}
      <div className="notification-container">
        {notifications.map(notification => (
          <Notification
            key={notification.id}
            message={notification.message}
            type={notification.type}
            onClose={() => removeNotification(notification.id)}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  )
}
