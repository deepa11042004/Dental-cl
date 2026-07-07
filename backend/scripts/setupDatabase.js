// One-time bootstrap: creates the database if missing and applies the fixed schema
// from public/db_schema so nobody has to run SQL by hand.
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
const env = require("../src/config/env");

const SCHEMA_FILE = path.join(__dirname, "..", "..", "public", "db_schema", "clinic os-1783333729.sql");

async function main() {
  const schemaSql = fs.readFileSync(SCHEMA_FILE, "utf8");

  const connection = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    multipleStatements: true,
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${env.db.name}\``);
  await connection.query(`USE \`${env.db.name}\``);
  await connection.query(schemaSql);

  console.log(`Database "${env.db.name}" is ready and schema has been applied.`);
  await connection.end();
}

main().catch((err) => {
  console.error("Database setup failed:", err.message);
  process.exit(1);
});
