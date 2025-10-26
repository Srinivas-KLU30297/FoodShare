import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const DonateFood = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  const [formData, setFormData] = useState({
    description: '',
    quantity: '',
    unit: 'kg',
    enough_for: '',
    food_image: '',
    latitude: '',
    longitude: '',
    location_address: ''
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
      const token = localStorage.getItem('accessToken')
      await axios.post('http://localhost:5000/api/donations/create', formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      alert('Food donation posted successfully!')
      navigate('/dashboard')
    } catch (error) {
      alert('Error posting donation')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F5F5F5' }}>
      
      {/* Navigation */}
      <nav style={{
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '20px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '32px' }}>🍊</span>
            <h2 style={{ color: '#1DB88E', margin: 0, fontSize: '24px', fontWeight: '700' }}>
              Food Share
            </h2>
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'none',
              border: '2px solid #1DB88E',
              color: '#1DB88E',
              padding: '10px 24px',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            ← Back to Dashboard
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ 
            fontSize: '2.5rem',
            fontWeight: '700',
            color: '#2D3748',
            marginBottom: '8px'
          }}>
            Donate Food 🍽️
          </h1>
          <p style={{ color: '#718096', fontSize: '18px' }}>
            Help reduce food waste by sharing surplus food with those in need
          </p>
        </div>

        {/* Form Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}>
          
          <form onSubmit={handleSubmit}>
            
            {/* Description */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block',
                marginBottom: '8px',
                color: '#2D3748',
                fontWeight: '600',
                fontSize: '14px'
              }}>
                Food Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Describe the food you're donating..."
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #E0E0E0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontFamily: 'Inter, sans-serif',
                  resize: 'vertical'
                }}
              />
            </div>

            {/* Quantity & Unit */}
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: '2fr 1fr',
              gap: '16px',
              marginBottom: '24px'
            }}>
              <div>
                <label style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2D3748',
                  fontWeight: '600',
                  fontSize: '14px'
                }}>
                  Quantity *
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  placeholder="Enter quantity"
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '2px solid #E0E0E0',
                    borderRadius: '12px',
                    fontSize: '16px'
                  }}
                />
              </div>
              <div>
                <label style={{ 
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2D3748',
                  fontWeight: '600',
                  fontSize: '14px'
                }}>
                  Unit *
                </label>
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '2px solid #E0E0E0',
                    borderRadius: '12px',
                    fontSize: '16px',
                    cursor: 'pointer'
                  }}
                >
                  <option value="kg">kg</option>
                  <option value="units">units</option>
                  <option value="servings">servings</option>
                </select>
              </div>
            </div>

            {/* Enough For */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block',
                marginBottom: '8px',
                color: '#2D3748',
                fontWeight: '600',
                fontSize: '14px'
              }}>
                Enough For (number of people) *
              </label>
              <input
                type="number"
                name="enough_for"
                value={formData.enough_for}
                onChange={handleChange}
                required
                placeholder="How many people can this feed?"
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #E0E0E0',
                  borderRadius: '12px',
                  fontSize: '16px'
                }}
              />
            </div>

            {/* Location */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block',
                marginBottom: '8px',
                color: '#2D3748',
                fontWeight: '600',
                fontSize: '14px'
              }}>
                Pickup Location *
              </label>
              <input
                type="text"
                name="location_address"
                value={formData.location_address}
                onChange={handleChange}
                required
                placeholder="Enter pickup address"
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #E0E0E0',
                  borderRadius: '12px',
                  fontSize: '16px'
                }}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #1DB88E, #10B981)',
                color: 'white',
                border: 'none',
                padding: '18px',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: '700',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 12px rgba(29, 184, 142, 0.3)',
                transition: 'all 0.3s'
              }}
            >
              {loading ? 'Posting...' : '🎉 Post Donation'}
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default DonateFood
