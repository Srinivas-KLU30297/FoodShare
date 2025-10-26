import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const DonatePage = () => {
  const [form, setForm] = useState({ description: '', quantity: '', unit: 'plates', enough_for: '', location_address: '', food_image: null })
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleFileChange = (e) => setForm({ ...form, food_image: e.target.files[0] })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v))
      await axios.post('http://localhost:5000/api/donations', fd, { headers: { Authorization: `Bearer ${token}` } })
      alert('Donation created!'); navigate('/dashboard')
    } catch (err) { alert('Failed: ' + (err.response?.data?.error || err.message)) }
  }

  return (
    <main style={{ background: '#F7FDF7', minHeight: '100vh', padding: '60px 0' }}>
      <div style={{ maxWidth: 540, margin: '0 auto', background: 'white', borderRadius: 22, boxShadow: '0 8px 30px #d8ecc6', padding: 40 }}>
        <h1 style={{ fontWeight: 900, fontSize: '1.8rem', color: '#388E3C', marginBottom: 30 }}>Donate Food</h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <label>
            <span>Description</span>
            <textarea required name="description" value={form.description} onChange={handleChange}
              placeholder="Describe the food..." style={{ borderRadius: 12, padding: 12 }}/>
          </label>
          <div style={{ display: 'flex', gap: 16 }}>
            <label style={{ flex: 1 }}>
              <span>Quantity</span>
              <input required type="number" name="quantity" value={form.quantity} onChange={handleChange}
                style={{ borderRadius: 12, padding: 10, width: '100%' }}/>
            </label>
            <label style={{ flex: 1 }}>
              <span>Unit</span>
              <select name="unit" value={form.unit} onChange={handleChange}
                style={{ borderRadius: 12, padding: 10, width: '100%' }}>
                <option value="plates">plates</option>
                <option value="boxes">boxes</option>
                <option value="kg">kg</option>
                <option value="liters">liters</option>
                <option value="servings">servings</option>
              </select>
            </label>
          </div>
          <label>
            <span>Enough For (people)</span>
            <input required type="number" name="enough_for" value={form.enough_for} onChange={handleChange}
              style={{ borderRadius: 12, padding: 10 }}/>
          </label>
          <label>
            <span>Location Address</span>
            <input required name="location_address" value={form.location_address} onChange={handleChange}
              style={{ borderRadius: 12, padding: 10 }}/>
          </label>
          <label>
            <span>Food Image</span>
            <input type="file" name="food_image" onChange={handleFileChange}
              style={{ background: 'transparent', padding: 10, borderRadius: 12 }}/>
          </label>
          <button type="submit" style={{
            marginTop: 14,
            background: '#388E3C',
            color: 'white',
            border: 'none',
            borderRadius: 24,
            padding: '16px',
            fontSize: 17,
            fontWeight: 700
          }}>Donate</button>
        </form>
      </div>
    </main>
  )
}

export default DonatePage
