import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const DonorDashboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  
  // Demo data - replace with real API calls
  const [activeDonations, setActiveDonations] = useState([
    {
      id: 1,
      food_type: 'Rice & Curry',
      quantity: '15 kg',
      enough_for: 30,
      status: 'available',
      expiry_time: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
      pickup_time_limit: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(),
      storage_condition: 'hot',
      claims: 2,
      created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 2,
      food_type: 'Bread & Pastries',
      quantity: '20 units',
      enough_for: 20,
      status: 'claimed',
      expiry_time: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
      pickup_time_limit: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
      storage_condition: 'room_temp',
      claims: 1,
      created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    }
  ])

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      receiverName: 'Helping Hands NGO',
      donationItem: 'Rice & Curry',
      reason: 'We have 50 shelter residents who need food urgently',
      status: 'pending',
      timestamp: '2 hours ago',
      expected_arrival: '30 minutes'
    },
    {
      id: 2,
      receiverName: 'Hope Foundation',
      donationItem: 'Bread & Pastries',
      reason: 'Old age home residents need breakfast items',
      status: 'pending',
      timestamp: '1 hour ago',
      expected_arrival: '45 minutes'
    }
  ])

  const [chatSessions, setChatSessions] = useState([
    {
      id: 1,
      receiverName: 'Helping Hands NGO',
      messages: [
        { sender: 'receiver', text: 'Hello! Thank you for accepting my claim.', time: '10:30 AM' },
        { sender: 'donor', text: 'You\'re welcome! When can you pick up?', time: '10:32 AM' },
        { sender: 'receiver', text: 'We can be there in 30 minutes', time: '10:33 AM' }
      ],
      active: true
    }
  ])

      const [history, setHistory] = useState({
        total_donations: 45,
        people_fed: 890,
        co2_saved: 125,
        trees_equivalent: 8,
        recent: [
          { date: '2 days ago', item: 'Cooked Meals', quantity: '25 servings', status: 'completed' },
          { date: '3 days ago', item: 'Fresh Vegetables', quantity: '30 kg', status: 'completed' },
          { date: '5 days ago', item: 'Bread', quantity: '40 units', status: 'completed' }
        ]
      })

  const [currentChat, setCurrentChat] = useState(null)
  const [messageInput, setMessageInput] = useState('')

  const getTimeRemaining = (expiryTime) => {
    const now = new Date()
    const expiry = new Date(expiryTime)
    const diff = expiry - now
    
    if (diff <= 0) return 'Expired'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  const getStatusBadge = (status) => {
    const badges = {
      available: { text: 'Available', class: 'badge-success' },
      claimed: { text: 'Claimed', class: 'badge-warning' },
      collected: { text: 'Collected', class: 'badge-info' },
      expired: { text: 'Expired', class: 'badge-error' }
    }
    return badges[status] || badges.available
  }

  const handleApprove = (notificationId) => {
    const notification = notifications.find(n => n.id === notificationId)
    setChatSessions([...chatSessions, {
      id: Date.now(),
      receiverName: notification.receiverName,
      messages: [{
        sender: 'system',
        text: `You approved ${notification.receiverName}'s claim for ${notification.donationItem}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }],
      active: true
    }])
    setNotifications(notifications.filter(n => n.id !== notificationId))
    alert(`✓ Approved! ${notification.receiverName} will pick up in ${notification.expected_arrival}`)
  }

  const handleReject = (notificationId) => {
    setNotifications(notifications.filter(n => n.id !== notificationId))
    alert('Claim rejected')
  }

  const handleMarkCollected = (donationId) => {
    setActiveDonations(activeDonations.map(d => 
      d.id === donationId ? { ...d, status: 'collected' } : d
    ))
    alert('✓ Marked as collected')
  }

  const handleCancelDonation = (donationId) => {
    const confirmed = window.confirm('Are you sure you want to cancel this donation?')
    if (confirmed) {
      setActiveDonations(activeDonations.filter(d => d.id !== donationId))
      alert('Donation cancelled')
    }
  }

  const handleSendMessage = () => {
    if (!messageInput.trim() || !currentChat) return
    
    const updatedSessions = chatSessions.map(session => {
      if (session.id === currentChat.id) {
        return {
          ...session,
          messages: [...session.messages, {
            sender: 'donor',
            text: messageInput,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }]
        }
      }
      return session
    })
    
    setChatSessions(updatedSessions)
    setCurrentChat(updatedSessions.find(s => s.id === currentChat.id))
    setMessageInput('')
  }

  const handleCloseChat = (chatId) => {
    const confirmed = window.confirm('Are you sure you want to close this chat?')
    if (confirmed) {
      setChatSessions(chatSessions.filter(s => s.id !== chatId))
      if (currentChat?.id === chatId) setCurrentChat(null)
    }
  }

  if (!user) return <div>Please login</div>

  return (
    <div className="page-container">
      <div className="page-content">
            <div className="page-header">
              <h1>🌱 Donor Dashboard</h1>
              <p>Welcome back, {user.full_name}! Continue making your environmental impact.</p>
            </div>
        
        <div className="dashboard-tabs">
          <button 
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`tab-button ${activeTab === 'active' ? 'active' : ''}`}
            onClick={() => setActiveTab('active')}
          >
            📦 Active Donations ({activeDonations.length})
          </button>
          <button 
            className={`tab-button ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            🔔 Claims ({notifications.length})
          </button>
          <button 
            className={`tab-button ${activeTab === 'chats' ? 'active' : ''}`}
            onClick={() => setActiveTab('chats')}
          >
            💬 Chats ({chatSessions.length})
          </button>
          <button 
            className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📜 History
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="stats-grid">
              <div className="card stat-card">
                <div className="stat-icon">🎁</div>
                <h3>{history.total_donations}</h3>
                <p>Total Donations</p>
              </div>
              <div className="card stat-card">
                <div className="stat-icon">👥</div>
                <h3>{history.people_fed}</h3>
                <p>People Fed</p>
              </div>
                  <div className="card stat-card">
                    <div className="stat-icon">🌍</div>
                    <h3>{history.co2_saved} kg</h3>
                    <p>CO₂ Saved</p>
                  </div>
                  <div className="card stat-card">
                    <div className="stat-icon">🌳</div>
                    <h3>{history.trees_equivalent}</h3>
                    <p>Trees Equivalent</p>
                  </div>
              <div className="card stat-card">
                <div className="stat-icon">⚡</div>
                <h3>{activeDonations.length}</h3>
                <p>Active Now</p>
              </div>
            </div>

            <div className="quick-actions">
              <Link to="/donate" className="card action-card">
                <div className="action-icon">➕</div>
                <h3>Post New Donation</h3>
                <p>Share surplus food</p>
              </Link>
              <Link to="/impact" className="card action-card">
                <div className="action-icon">📊</div>
                <h3>View Impact</h3>
                <p>See your contribution</p>
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'active' && (
          <div className="active-donations-section">
            <div className="section-header">
              <h2>My Active Donations</h2>
              <Link to="/donate" className="btn-primary">+ New Donation</Link>
            </div>
            
            {activeDonations.length === 0 ? (
              <div className="card text-center">
                <div className="empty-state-icon">📦</div>
                <h3>No active donations</h3>
                <p>Start making a difference by posting your first donation!</p>
                <Link to="/donate" className="btn-primary">Post Donation</Link>
              </div>
            ) : (
              <div className="donations-grid">
                {activeDonations.map(donation => {
                  const timeLeft = getTimeRemaining(donation.expiry_time)
                  const statusBadge = getStatusBadge(donation.status)
                  
                  return (
                    <div key={donation.id} className="card donation-card">
                      <div className="donation-header">
                        <div>
                          <h3>{donation.food_type}</h3>
                          <span className={`badge ${statusBadge.class}`}>
                            {statusBadge.text}
                          </span>
                        </div>
                        <div className="donation-time">
                          <span className={timeLeft === 'Expired' ? 'expired' : 'active'}>
                            ⏱️ {timeLeft}
                          </span>
                        </div>
                      </div>
                      
                      <div className="donation-details">
                        <p><strong>Quantity:</strong> {donation.quantity}</p>
                        <p><strong>Serves:</strong> {donation.enough_for} people</p>
                        <p><strong>Storage:</strong> {donation.storage_condition}</p>
                        <p><strong>Claims:</strong> {donation.claims} receiver(s) interested</p>
                      </div>
                      
                      <div className="donation-actions">
                        {donation.status === 'claimed' && (
                          <button 
                            onClick={() => handleMarkCollected(donation.id)}
                            className="btn-primary btn-sm"
                          >
                            ✓ Mark as Collected
                          </button>
                        )}
                        <button 
                          onClick={() => handleCancelDonation(donation.id)}
                          className="btn-outline btn-sm"
                        >
                          ✕ Cancel
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="notifications-section">
            <h2>📬 Claim Requests</h2>
            {notifications.length === 0 ? (
              <div className="card text-center">
                <div className="empty-state-icon">🔔</div>
                <h3>No pending requests</h3>
                <p>You'll see claim requests here when receivers are interested in your donations.</p>
              </div>
            ) : (
              <div className="notifications-grid">
                {notifications.map(notif => (
                  <div key={notif.id} className="card notification-card">
                    <div className="notif-header">
                      <h3>🤝 {notif.receiverName}</h3>
                      <span className="time">{notif.timestamp}</span>
                    </div>
                    <p className="notif-item"><strong>Item:</strong> {notif.donationItem}</p>
                    <p className="notif-reason"><strong>Reason:</strong> "{notif.reason}"</p>
                    <p className="notif-arrival">📍 Expected arrival: {notif.expected_arrival}</p>
                    <div className="notif-actions">
                      <button onClick={() => handleApprove(notif.id)} className="btn-primary">✓ Approve Pickup</button>
                      <button onClick={() => handleReject(notif.id)} className="btn-outline">✗ Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'chats' && (
          <div className="chats-section">
            <div className="chat-layout">
              <div className="card chat-sidebar">
                <h3>Active Chats</h3>
                {chatSessions.map(session => (
                  <div 
                    key={session.id} 
                    className={`chat-session-item ${currentChat?.id === session.id ? 'active' : ''}`}
                    onClick={() => setCurrentChat(session)}
                  >
                    <div className="chat-avatar">👤</div>
                    <div className="chat-session-info">
                      <h4>{session.receiverName}</h4>
                      <p>{session.messages.length} messages</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card chat-main">
                {!currentChat ? (
                  <div className="empty-chat text-center">
                    <div className="empty-state-icon">💬</div>
                    <h3>Select a chat to start messaging</h3>
                    <p>Choose a conversation from the sidebar to begin chatting with receivers.</p>
                  </div>
                ) : (
                  <>
                    <div className="chat-header">
                      <h3>{currentChat.receiverName}</h3>
                      <button onClick={() => handleCloseChat(currentChat.id)} className="btn-outline btn-sm">✕ Close Chat</button>
                    </div>
                    <div className="chat-messages">
                      {currentChat.messages.map((msg, idx) => (
                        <div key={idx} className={`message ${msg.sender}`}>
                          <p>{msg.text}</p>
                          <span className="msg-time">{msg.time}</span>
                        </div>
                      ))}
                    </div>
                    <div className="chat-input-area">
                      <input
                        type="text"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type a message..."
                        className="form-input"
                      />
                      <button onClick={handleSendMessage} className="btn-primary">Send</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="history-section">
            <h2>📜 Donation History</h2>
                <div className="card history-stats">
                  <p>Total impact: <strong>{history.total_donations}</strong> donations feeding <strong>{history.people_fed}</strong> people</p>
                  <p>Environmental impact: <strong>{history.co2_saved} kg CO₂</strong> saved (equivalent to <strong>{history.trees_equivalent} trees</strong> planted)</p>
                </div>
            <div className="history-list">
              {history.recent.map((item, idx) => (
                <div key={idx} className="card history-item">
                  <div>
                    <h3>{item.item}</h3>
                    <p>{item.quantity}</p>
                  </div>
                  <div className="history-meta">
                    <span>{item.date}</span>
                    <span className="badge badge-success">✓ {item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DonorDashboard
