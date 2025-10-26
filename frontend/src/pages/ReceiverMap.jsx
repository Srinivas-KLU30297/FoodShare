import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNotification } from '../context/NotificationContext'
import MapComponent from '../components/MapComponent'
import { io } from 'socket.io-client'
import axios from 'axios'
import '../styles/receiver.css'

const ReceiverMap = () => {
  const { user } = useAuth()
  const { addNotification } = useNotification()
  const [donations, setDonations] = useState([])
  const [filters, setFilters] = useState({
    foodCategory: 'all',
    distance: 'all',
    status: 'available'
  })
  const [userLocation, setUserLocation] = useState(null)

  useEffect(() => {
    if (user) {
      getUserLocation()
      fetchDonations()
    }
  }, [user])

  // Real-time notifications
  useEffect(() => {
    if (!user) return
    
    const socket = io('http://localhost:5000')
    
    // Join user's personal room
    socket.emit('join', `user_${user.id}`)
    
    // Listen for new donation notifications
    socket.on('newDonation', (notification) => {
      addNotification(notification.message, 'success')
      fetchDonations() // Refresh donations list
    })
    
    // Listen for expired food (recycling opportunity)
    socket.on('expiredFood', (notification) => {
      addNotification(notification.message, 'info')
    })
    
    return () => socket.disconnect()
  }, [user])

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }

  const fetchDonations = async () => {
    try {
      const token = localStorage.getItem('accessToken')
      const response = await axios.get('http://localhost:5000/api/receiver/donations', {
        headers: { Authorization: `Bearer ${token}` },
        params: filters
      })
      setDonations(response.data.donations || [])
    } catch (error) {
      console.error('Error fetching donations:', error)
    }
  }

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  useEffect(() => {
    if (user) fetchDonations()
  }, [filters])

  const handleClaimFood = async (donationId) => {
    try {
      const token = localStorage.getItem('accessToken')
      await axios.post(`http://localhost:5000/api/receiver/claim/${donationId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      addNotification('Food claimed successfully!', 'success')
      fetchDonations()
    } catch (error) {
      addNotification(error.response?.data?.error || 'Failed to claim food', 'error')
    }
  }

  if (!user) return <div>Please login</div>

  return (
    <div className="receiver-container">
      <h2>🍽️ Available Food Donations</h2>
      
      <div className="filters">
        <select name="foodCategory" value={filters.foodCategory} onChange={handleFilterChange}>
          <option value="all">All Categories</option>
          <option value="vegetarian">🥗 Vegetarian</option>
          <option value="non-veg">🍗 Non-Vegetarian</option>
          <option value="vegan">🌱 Vegan</option>
        </select>

        <select name="distance" value={filters.distance} onChange={handleFilterChange}>
          <option value="all">All Distances</option>
          <option value="2">Within 2 km</option>
          <option value="5">Within 5 km</option>
          <option value="10">Within 10 km</option>
        </select>

        <select name="status" value={filters.status} onChange={handleFilterChange}>
          <option value="available">Available</option>
          <option value="claimed">Claimed</option>
          <option value="expired">Expired</option>
        </select>
      </div>

      <div className="map-donations-grid">
        {userLocation && (
          <div className="map-section">
            <MapComponent
              center={[userLocation.lat, userLocation.lng]}
              zoom={13}
              donations={donations}
              height="500px"
            />
          </div>
        )}

        <div className="donations-list">
          {donations.length === 0 ? (
            <p className="no-donations">No donations found</p>
          ) : (
            donations.map(donation => (
              <div key={donation.id} className="donation-card">
                <div className="donation-header">
                  <h3>{donation.food_type}</h3>
                  <span className={`badge ${donation.food_category}`}>
                    {donation.food_category}
                  </span>
                </div>
                <p><strong>Quantity:</strong> {donation.quantity} {donation.unit}</p>
                <p><strong>Serves:</strong> {donation.enough_for} people</p>
                <p><strong>Donor:</strong> {donation.donor_name}</p>
                <p><strong>Distance:</strong> {donation.distance ? `${donation.distance.toFixed(1)} km` : 'N/A'}</p>
                
                {donation.status === 'available' && (
                  <button 
                    onClick={() => handleClaimFood(donation.id)}
                    className="btn-claim"
                  >
                    Claim This Food
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default ReceiverMap
