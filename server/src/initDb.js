import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mysql from "mysql2/promise";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbName = process.env.DB_NAME || "portfolio_db";

const sql = fs
  .readFileSync(path.join(__dirname, "../database/schema.sql"), "utf8")
  .replace(/portfolio_db/g, dbName);

const conn = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl:
    process.env.DB_SSL === "true"
      ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
      : undefined,
  multipleStatements: true,
});

await conn.query(sql);
console.log(`Database "${dbName}" is ready.`);
await conn.end();