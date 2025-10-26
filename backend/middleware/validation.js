export const validateSignup = (req, res, next) => {
  const { full_name, mobile_number, email, password, donor_type } = req.body

  if (!full_name || full_name.trim().length < 2) {
    return res.status(400).json({ error: 'Full name is required (min 2 characters)' })
  }

  if (!mobile_number || !/^\d{10}$/.test(mobile_number)) {
    return res.status(400).json({ error: 'Valid 10-digit mobile number is required' })
  }

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email is required' })
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' })
  }

  if (!donor_type) {
    return res.status(400).json({ error: 'Donor type is required' })
  }

  next()
}

export const validateDonation = (req, res, next) => {
  const { description, quantity, unit, enough_for, latitude, longitude } = req.body

  if (!description || description.trim().length < 5) {
    return res.status(400).json({ error: 'Description is required (min 5 characters)' })
  }

  if (!quantity || parseFloat(quantity) <= 0) {
    return res.status(400).json({ error: 'Valid quantity is required' })
  }

  if (!['kg', 'units', 'servings'].includes(unit)) {
    return res.status(400).json({ error: 'Unit must be kg, units, or servings' })
  }

  if (!enough_for || parseInt(enough_for) <= 0) {
    return res.status(400).json({ error: 'Number of people to feed is required' })
  }

  if (!latitude || !longitude) {
    return res.status(400).json({ error: 'Location coordinates are required' })
  }

  next()
}
