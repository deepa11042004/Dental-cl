const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store appointment requests made by patients for doctors and treatments.
const Appointment = sequelize.define(
  "Appointment",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    patient_id: { type: DataTypes.CHAR(255), allowNull: false },
    doctor_id: { type: DataTypes.CHAR(255), allowNull: false },
    treatment_id: { type: DataTypes.CHAR(255), allowNull: false },
    appointment_date: { type: DataTypes.DATEONLY, allowNull: false },
    appointment_time: { type: DataTypes.TIME, allowNull: false },
    status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "pending" },
    remarks: { type: DataTypes.TEXT, allowNull: true },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "appointments",
  }
);

module.exports = Appointment;
