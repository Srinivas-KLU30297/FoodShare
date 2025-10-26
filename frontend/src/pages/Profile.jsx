import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNotification } from '../context/NotificationContext'
import '../styles/profile.css'

const Profile = () => {
  const { user } = useAuth()
  const { addNotification } = useNotification()
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    mobile_number: user?.mobile_number || '',
    donor_type: user?.donor_type || 'Individual'
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addNotification('Profile updated successfully!', 'success')
  }

  if (!user) return <div>Please login to view profile</div>

  return (
    <div className="profile-container">
      <h2>My Profile</h2>
      <form onSubmit={handleSubmit} className="profile-form">
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Mobile Number</label>
          <input type="text" name="mobile_number" value={formData.mobile_number} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Donor Type</label>
          <select name="donor_type" value={formData.donor_type} onChange={handleChange}>
            <option value="Individual">Individual</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Organization">Organization</option>
            <option value="College">College</option>
          </select>
        </div>
        <button type="submit" className="btn-submit">Update Profile</button>
      </form>
    </div>
  )
}

export default Profile
