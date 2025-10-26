export const calculateCarbonSaved = (foodKg) => {
  // Average CO2 emissions per kg of food waste is ~2.5 kg CO2
  const CO2_PER_KG = 2.5
  return (foodKg * CO2_PER_KG).toFixed(2)
}

export const convertToKg = (quantity, unit) => {
  if (unit === 'kg') return parseFloat(quantity)
  if (unit === 'servings') return parseFloat(quantity) * 0.5 // Assume 0.5kg per serving
  if (unit === 'units') return parseFloat(quantity) * 0.3 // Assume 0.3kg per unit
  return 0
}

export const updateImpactMetrics = async (ImpactMetrics, userId, donation) => {
  const foodKg = convertToKg(donation.quantity, donation.unit)
  const carbonSaved = calculateCarbonSaved(foodKg)

  const [metrics] = await ImpactMetrics.findOrCreate({
    where: { user_id: userId },
    defaults: {
      user_id: userId,
      total_donations: 0,
      total_food_kg: 0,
      total_people_fed: 0,
      carbon_saved_kg: 0
    }
  })

  await metrics.update({
    total_donations: metrics.total_donations + 1,
    total_food_kg: parseFloat(metrics.total_food_kg) + foodKg,
    total_people_fed: metrics.total_people_fed + donation.enough_for,
    carbon_saved_kg: parseFloat(metrics.carbon_saved_kg) + parseFloat(carbonSaved)
  })

  return metrics
}
