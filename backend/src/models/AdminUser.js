const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store CRM login users.
const AdminUser = sequelize.define(
  "AdminUser",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    full_name: { type: DataTypes.STRING(200), allowNull: false },
    email: { type: DataTypes.STRING(254), allowNull: false, unique: true },
    password_hash: { type: DataTypes.TEXT, allowNull: false },
    role: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "admin" },
    status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "active" },
    last_login: { type: DataTypes.STRING(255), allowNull: true },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
    created_patients_by_admin_id: { type: DataTypes.CHAR(255), allowNull: true },
  },
  {
    tableName: "admin_users",
  }
);

module.exports = AdminUser;
