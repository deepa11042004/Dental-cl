const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store patient details for CRM and appointment booking.
const Patient = sequelize.define(
  "Patient",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    patient_code: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    first_name: { type: DataTypes.STRING(150), allowNull: false },
    admin_id: { type: DataTypes.CHAR(255), allowNull: true },
    last_name: { type: DataTypes.STRING(150), allowNull: false },
    gender: { type: DataTypes.STRING(20), allowNull: true },
    date_of_birth: { type: DataTypes.DATEONLY, allowNull: true },
    phone: { type: DataTypes.STRING(30), allowNull: true, unique: true },
    email: { type: DataTypes.STRING(254), allowNull: true, unique: true },
    address: { type: DataTypes.TEXT, allowNull: true },
    medical_history: { type: DataTypes.TEXT, allowNull: true },
    allergies: { type: DataTypes.TEXT, allowNull: true },
    notes: { type: DataTypes.TEXT, allowNull: true },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "patients",
  }
);

module.exports = Patient;
