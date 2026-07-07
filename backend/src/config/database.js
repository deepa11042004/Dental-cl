const { Sequelize } = require("sequelize");
const env = require("./env");

// Single shared Sequelize instance used by every model in the app.
const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: "mysql",
  logging: env.nodeEnv === "development" ? console.log : false,
  define: {
    freezeTableName: true, // never pluralize/alter table names — schema is fixed
    timestamps: false,
  },
});

module.exports = sequelize;
