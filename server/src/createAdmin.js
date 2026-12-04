import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "./db.js";

const u = process.env.ADMIN_USER;
const p = process.env.ADMIN_PASS;

if (!u || !p) {
  console.log("Set ADMIN_USER and ADMIN_PASS in .env first.");
  process.exit(1);
}

const hash = await bcrypt.hash(p, 10);
await pool.execute(
  "INSERT INTO admins (username, password_hash) VALUES (?, ?) ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)",
  [u, hash]
);
console.log("Admin ready:", u);
process.exit(0);