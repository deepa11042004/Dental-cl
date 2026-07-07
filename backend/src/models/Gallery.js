const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store smile transformation images linked to treatments.
const Gallery = sequelize.define(
  "Gallery",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    title: { type: DataTypes.STRING(200), allowNull: false },
    before_image: { type: DataTypes.TEXT, allowNull: true },
    after_image: { type: DataTypes.TEXT, allowNull: true },
    treatment_id: { type: DataTypes.CHAR(255), allowNull: false },
    admin_id: { type: DataTypes.CHAR(255), allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "gallery",
  }
);

module.exports = Gallery;
