import api from './api'

export const createDonation = async (formData) => {
  const response = await api.post('/donations', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
  return response.data
}

export const getAllDonations = async (status = 'available') => {
  const response = await api.get('/donations', { params: { status } })
  return response.data
}

export const getDonorDonations = async () => {
  const response = await api.get('/donations/my-donations')
  return response.data
}

export const getDonationById = async (id) => {
  const response = await api.get(`/donations/${id}`)
  return response.data
}

export const claimDonation = async (donationId) => {
  const response = await api.post('/receiver/claim', { donationId })
  return response.data
}

export const getProfile = async () => {
  const response = await api.get('/profile')
  return response.data
}

export const updateProfile = async (formData) => {
  const response = await api.put('/profile', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
  return response.data
}

export const getImpactStats = async () => {
  const response = await api.get('/profile/impact')
  return response.data
}
