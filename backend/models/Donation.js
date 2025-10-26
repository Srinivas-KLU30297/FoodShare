import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const Donation = sequelize.define('Donation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  donor_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  quantity: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  unit: {
    type: DataTypes.ENUM('kg', 'units', 'servings'),
    allowNull: false
  },
  enough_for: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Number of people this can feed'
  },
  food_image: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: false
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: false
  },
  location_address: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('available', 'claimed', 'completed'),
    defaultValue: 'available'
  }
}, {
  timestamps: true,
  tableName: 'donations'
})

export default Donation
