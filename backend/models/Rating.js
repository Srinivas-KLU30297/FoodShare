import { DataTypes } from 'sequelize'

export default (sequelize) => {
  const Rating = sequelize.define('Rating', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    donor_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    receiver_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    donation_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    stars: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5
      }
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'ratings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  })

  return Rating
}
