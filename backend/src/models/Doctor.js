const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store doctor information for the clinic website and appointment booking.
const Doctor = sequelize.define(
  "Doctor",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    name: { type: DataTypes.STRING(200), allowNull: false },
    specialization: { type: DataTypes.STRING(200), allowNull: false },
    admin_id: { type: DataTypes.CHAR(255), allowNull: true },
    qualification: { type: DataTypes.STRING(200), allowNull: true },
    experience_years: { type: DataTypes.INTEGER, allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    profile_image: { type: DataTypes.TEXT, allowNull: true },
    email: { type: DataTypes.STRING(254), allowNull: true, unique: true },
    phone: { type: DataTypes.STRING(30), allowNull: true, unique: true },
    status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "active" },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "doctors",
  }
);

module.exports = Doctor;
