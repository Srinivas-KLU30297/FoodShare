import React, { useState } from 'react'
import axios from 'axios'
import { useNotification } from '../context/NotificationContext'
import './RatingModal.css'

const RatingModal = ({ donation, onClose }) => {
  const { addNotification } = useNotification()
  const [stars, setStars] = useState(0)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const token = localStorage.getItem('accessToken')
      await axios.post('http://localhost:5000/api/ratings', {
        donor_id: donation.donor_id,
        donation_id: donation.id,
        stars,
        comment
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })

      addNotification('Rating submitted successfully!', 'success')
      onClose()
    } catch (error) {
      addNotification(error.response?.data?.error || 'Failed to submit rating', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3>Rate Your Experience</h3>
        <p className="donation-name">Food: {donation.food_type}</p>

        <form onSubmit={handleSubmit}>
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map(star => (
              <span
                key={star}
                className={`star ${star <= stars ? 'filled' : ''}`}
                onClick={() => setStars(star)}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Share your feedback (optional)"
            rows="4"
          />

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-submit" 
              disabled={stars === 0 || loading}
            >
              {loading ? 'Submitting...' : 'Submit Rating'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RatingModal
