import { sequelize } from '../models/index.js'

export const claimDonation = async (req, res) => {
  try {
    const { donationId } = req.body

    const donation = await Donation.findByPk(donationId)
    if (!donation) {
      return res.status(404).json({ error: 'Donation not found' })
    }

    if (donation.status !== 'available') {
      return res.status(400).json({ error: 'Donation is no longer available' })
    }

    const existingClaim = await Claim.findOne({
      where: { donation_id: donationId, receiver_id: req.user.id }
    })

    if (existingClaim) {
      return res.status(400).json({ error: 'You have already claimed this donation' })
    }

    const claim = await Claim.create({
      donation_id: donationId,
      receiver_id: req.user.id,
      status: 'pending'
    })

    await donation.update({ status: 'claimed' })

    const donorData = await User.findByPk(donation.donor_id)
    const receiverData = await User.findByPk(req.user.id)

    // Emit socket event to donor
    req.app.get('io').emit(`donationClaimed:${donation.donor_id}`, {
      donation: donation.toJSON(),
      receiver: {
        id: receiverData.id,
        full_name: receiverData.full_name,
        mobile_number: receiverData.mobile_number
      }
    })

    res.json({ message: 'Donation claimed successfully', claim })
  } catch (error) {
    console.error('Claim donation error:', error)
    res.status(500).json({ error: 'Failed to claim donation' })
  }
}

export const getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.findAll({
      where: { receiver_id: req.user.id },
      include: [
        {
          model: Donation,
          as: 'donation',
          include: [{ model: User, as: 'donor', attributes: ['full_name', 'mobile_number', 'donor_type'] }]
        }
      ],
      order: [['claimed_at', 'DESC']]
    })

    res.json({ claims })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch claims' })
  }
}
