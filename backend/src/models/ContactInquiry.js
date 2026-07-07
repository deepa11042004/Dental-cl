const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store contact form submissions from the website.
const ContactInquiry = sequelize.define(
  "ContactInquiry",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    name: { type: DataTypes.STRING(200), allowNull: false },
    email: { type: DataTypes.STRING(254), allowNull: true },
    admin_id: { type: DataTypes.CHAR(255), allowNull: true },
    phone: { type: DataTypes.STRING(30), allowNull: true },
    subject: { type: DataTypes.STRING(200), allowNull: true },
    message: { type: DataTypes.TEXT, allowNull: false },
    inquiry_status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "new" },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "contact_inquiries",
  }
);

module.exports = ContactInquiry;
