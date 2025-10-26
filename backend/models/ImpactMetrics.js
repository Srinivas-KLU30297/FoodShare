import { DataTypes } from 'sequelize'

export default (sequelize) => {
  const ImpactMetric = sequelize.define('ImpactMetric', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    total_donations: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    total_weight: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    people_fed: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    co2_saved: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    }
  }, {
    tableName: 'impact_metrics',
    timestamps: true
  })

  return ImpactMetric
}
