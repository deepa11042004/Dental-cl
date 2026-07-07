const { DataTypes } = require("sequelize");
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../config/database");

// Store blog articles for the website.
const Blog = sequelize.define(
  "Blog",
  {
    id: { type: DataTypes.CHAR(255), primaryKey: true, defaultValue: () => uuidv4() },
    title: { type: DataTypes.STRING(250), allowNull: false },
    slug: { type: DataTypes.STRING(250), allowNull: false, unique: true },
    featured_image: { type: DataTypes.TEXT, allowNull: true },
    short_description: { type: DataTypes.TEXT, allowNull: true },
    content: { type: DataTypes.TEXT, allowNull: false },
    author_id: { type: DataTypes.CHAR(255), allowNull: false },
    publish_date: { type: DataTypes.DATEONLY, allowNull: true },
    status: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "draft" },
    created_at: { type: DataTypes.STRING(255), allowNull: false, defaultValue: () => new Date().toISOString() },
  },
  {
    tableName: "blogs",
  }
);

module.exports = Blog;
