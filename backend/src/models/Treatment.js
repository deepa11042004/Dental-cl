const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store treatment information for website display and appointment booking.
const Treatment = sequelize.define(
  "Treatment",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    treatment_name: { type: DataTypes.STRING(200), allowNull: false },
    short_description: { type: DataTypes.TEXT, allowNull: true },
    admin_id: { type: DataTypes.CHAR(255), allowNull: true },
    full_description: { type: DataTypes.TEXT, allowNull: true },
    treatment_image: { type: DataTypes.TEXT, allowNull: true },
    duration: { type: DataTypes.STRING(50), allowNull: true },
    price: { type: DataTypes.DECIMAL(12, 2), allowNull: true },
    status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "active" },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "treatments",
  }
);

module.exports = Treatment;
