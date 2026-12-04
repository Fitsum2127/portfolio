import "dotenv/config";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl:
    process.env.DB_SSL === "true"
      ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
      : undefined,
  waitForConnections: true,
  connectionLimit: 10,
});

export async function getSettings() {
  const [rows] = await pool.query("SELECT setting_key, setting_value FROM settings");
  return Object.fromEntries(rows.map((r) => [r.setting_key, r.setting_value || ""]));
}

export default pool;