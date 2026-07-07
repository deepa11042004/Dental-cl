const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store patient reviews; optionally reference Patients.
const Testimonial = sequelize.define(
  "Testimonial",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    patient_name: { type: DataTypes.STRING(200), allowNull: false },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 },
    },
    admin_id: { type: DataTypes.CHAR(255), allowNull: true },
    review_text: { type: DataTypes.TEXT, allowNull: true },
    patient_image: { type: DataTypes.TEXT, allowNull: true },
    treatment_received: { type: DataTypes.STRING(200), allowNull: true },
    patient_id: { type: DataTypes.CHAR(255), allowNull: true },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "testimonials",
  }
);

module.exports = Testimonial;
