const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store website content and clinic-wide settings. Expected to hold a single row.
const WebsiteSettings = sequelize.define(
  "WebsiteSettings",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    clinic_name: { type: DataTypes.STRING(200), allowNull: false },
    clinic_address: { type: DataTypes.TEXT, allowNull: true },
    clinic_phone: { type: DataTypes.STRING(30), allowNull: true },
    clinic_email: { type: DataTypes.STRING(254), allowNull: true },
    whatsapp_number: { type: DataTypes.STRING(30), allowNull: true },
    google_map_link: { type: DataTypes.TEXT, allowNull: true },
    about_us_content: { type: DataTypes.TEXT, allowNull: true },
    logo: { type: DataTypes.TEXT, allowNull: true },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
    updated_by_admin_id: { type: DataTypes.CHAR(255), allowNull: true },
  },
  {
    tableName: "website_settings",
  }
);

module.exports = WebsiteSettings;
