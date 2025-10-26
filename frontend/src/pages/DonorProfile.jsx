import React, { useState, useEffect } from 'react'
import { getProfile, updateProfile } from '../services/donationService'
import { useNotification } from '../context/NotificationContext'
import '../styles/profile.css'

const DonorProfile = () => {
  const { addNotification } = useNotification()
  const [profile, setProfile] = useState(null)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({})
  const [imagePreview, setImagePreview] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await getProfile()
      setProfile(response.user)
      setFormData({
        full_name: response.user.full_name,
        mobile_number: response.user.mobile_number,
        donor_type: response.user.donor_type,
        type_name: response.user.type_name || ''
      })
    } catch (error) {
      addNotification('Failed to load profile', 'error')
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleImageChange = (e) => {
    const file = e.target.files
    if (file) {
      setFormData({ ...formData, profile_picture: file })
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = new FormData()
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key])
      })

      await updateProfile(data)
      addNotification('Profile updated successfully!', 'success')
      setEditing(false)
      fetchProfile()
    } catch (error) {
      addNotification('Failed to update profile', 'error')
    }
  }

  if (!profile) return <div className="loading">Loading...</div>

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-image-container">
            <img
              src={imagePreview || profile.profile_picture || 'https://via.placeholder.com/150'}
              alt="Profile"
              className="profile-image"
            />
            {editing && (
              <label className="image-upload-label">
                <input type="file" accept="image/*" onChange={handleImageChange} hidden />
                📷 Change Photo
              </label>
            )}
          </div>
          <h2>{profile.full_name}</h2>
          <p className="profile-email">{profile.email}</p>
        </div>

        {!editing ? (
          <div className="profile-info">
            <div className="info-row">
              <label>Mobile Number:</label>
              <span>{profile.mobile_number}</span>
            </div>
            <div className="info-row">
              <label>Donor Type:</label>
              <span>{profile.donor_type}</span>
            </div>
            {profile.type_name && (
              <div className="info-row">
                <label>{profile.donor_type} Name:</label>
                <span>{profile.type_name}</span>
              </div>
            )}
            <div className="info-row">
              <label>Role:</label>
              <span className="role-badge">{profile.role}</span>
            </div>
            <button onClick={() => setEditing(true)} className="btn-primary">
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile_number"
                value={formData.mobile_number}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Donor Type</label>
              <select name="donor_type" value={formData.donor_type} onChange={handleChange} required>
                <option value="Organization">Organization</option>
                <option value="Restaurant">Restaurant</option>
                <option value="College">College</option>
                <option value="University">University</option>
                <option value="Individual">Individual</option>
                <option value="NGO">NGO</option>
              </select>
            </div>

            {formData.donor_type !== 'Individual' && (
              <div className="form-group">
                <label>{formData.donor_type} Name</label>
                <input
                  type="text"
                  name="type_name"
                  value={formData.type_name}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn-primary">Save Changes</button>
              <button type="button" onClick={() => setEditing(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default DonorProfile
