import React, { useEffect, useState } from 'react'
import { getImpactStats } from '../services/donationService'
import '../styles/dashboard.css'

const ImpactStats = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await getImpactStats()
      setStats(response.metrics)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading impact statistics...</div>
  if (!stats) return <div className="error">Failed to load statistics</div>

  return (
    <div className="impact-container">
      <div className="impact-header">
        <h1>Your Impact Dashboard 🌟</h1>
        <p>See the difference you're making in the community</p>
      </div>

      <div className="impact-stats-grid">
        <div className="impact-card">
          <div className="impact-icon">🍱</div>
          <div className="impact-content">
            <h2>{stats.total_donations}</h2>
            <p>Total Donations</p>
            <span className="impact-description">Food items shared</span>
          </div>
        </div>

        <div className="impact-card">
          <div className="impact-icon">⚖️</div>
          <div className="impact-content">
            <h2>{parseFloat(stats.total_food_kg).toFixed(2)} kg</h2>
            <p>Total Food Donated</p>
            <span className="impact-description">Weight of food saved</span>
          </div>
        </div>

        <div className="impact-card">
          <div className="impact-icon">👥</div>
          <div className="impact-content">
            <h2>{stats.total_people_fed}</h2>
            <p>People Fed</p>
            <span className="impact-description">Lives touched</span>
          </div>
        </div>

        <div className="impact-card highlight">
          <div className="impact-icon">🌍</div>
          <div className="impact-content">
            <h2>{parseFloat(stats.carbon_saved_kg).toFixed(2)} kg</h2>
            <p>CO₂ Emissions Saved</p>
            <span className="impact-description">Environmental impact</span>
          </div>
        </div>
      </div>

      <div className="impact-details">
        <div className="impact-section">
          <h3>🌱 Environmental Impact</h3>
          <div className="impact-metric">
            <p>By donating food instead of wasting it, you've prevented <strong>{parseFloat(stats.carbon_saved_kg).toFixed(2)} kg of CO₂</strong> emissions from entering the atmosphere.</p>
            <p className="impact-comparison">
              That's equivalent to:
            </p>
            <ul>
              <li>🚗 Driving {(parseFloat(stats.carbon_saved_kg) * 4.5).toFixed(0)} km in a car</li>
              <li>🌳 Planting {Math.ceil(parseFloat(stats.carbon_saved_kg) / 20)} trees</li>
              <li>💡 Powering a home for {(parseFloat(stats.carbon_saved_kg) / 10).toFixed(1)} days</li>
            </ul>
          </div>
        </div>

        <div className="impact-section">
          <h3>🤝 Social Impact</h3>
          <div className="impact-metric">
            <p>You've helped feed <strong>{stats.total_people_fed} people</strong> who needed it most.</p>
            <p>Your {stats.total_donations} donations have made a real difference in reducing hunger in your community.</p>
          </div>
        </div>

        <div className="impact-section">
          <h3>♻️ Waste Reduction</h3>
          <div className="impact-metric">
            <p>You've prevented <strong>{parseFloat(stats.total_food_kg).toFixed(2)} kg of food</strong> from going to waste.</p>
            <p>This represents significant savings in resources used to produce this food including water, energy, and labor.</p>
          </div>
        </div>
      </div>

      <div className="impact-achievements">
        <h3>🏆 Achievements</h3>
        <div className="achievements-grid">
          {stats.total_donations >= 1 && (
            <div className="achievement-badge">
              <span className="badge-icon">🌟</span>
              <p>First Donation</p>
            </div>
          )}
          {stats.total_donations >= 5 && (
            <div className="achievement-badge">
              <span className="badge-icon">⭐</span>
              <p>5 Donations</p>
            </div>
          )}
          {stats.total_donations >= 10 && (
            <div className="achievement-badge">
              <span className="badge-icon">💫</span>
              <p>10 Donations</p>
            </div>
          )}
          {stats.total_people_fed >= 50 && (
            <div className="achievement-badge">
              <span className="badge-icon">👏</span>
              <p>Fed 50+ People</p>
            </div>
          )}
          {parseFloat(stats.carbon_saved_kg) >= 100 && (
            <div className="achievement-badge">
              <span className="badge-icon">🌍</span>
              <p>Eco Warrior</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ImpactStats
