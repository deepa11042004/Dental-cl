const app = require("./app");
const env = require("./config/env");
const { sequelize } = require("./models");

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully.");

    app.listen(env.port, () => {
      console.log(`Dental Clinic CRM API running on port ${env.port} [${env.nodeEnv}]`);
    });
  } catch (err) {
    console.error("Failed to start the server:", err);
    process.exit(1);
  }
}

start();
