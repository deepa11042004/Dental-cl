// Creates the initial admin login from ADMIN_EMAIL/ADMIN_PASSWORD in .env, if one
// doesn't already exist. Run with `npm run seed:admin` after `npm run setup:db`.
const bcrypt = require("bcryptjs");
const env = require("../src/config/env");
const { sequelize, AdminUser } = require("../src/models");

async function main() {
  if (!env.admin.email || !env.admin.password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in backend/.env before seeding.");
  }

  await sequelize.authenticate();

  const existing = await AdminUser.findOne({ where: { email: env.admin.email } });
  if (existing) {
    console.log(`Admin user "${env.admin.email}" already exists. Skipping.`);
    return;
  }

  const password_hash = await bcrypt.hash(env.admin.password, 10);

  await AdminUser.create({
    full_name: env.admin.fullName,
    email: env.admin.email,
    password_hash,
    role: "admin",
    status: "active",
  });

  console.log(`Admin user created: ${env.admin.email}`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seeding admin failed:", err.message);
    process.exit(1);
  });
