import mysql from "mysql2/promise";
import crypto from "crypto";
import { INITIAL_TICKETS } from "./data";

const DB_HOST = process.env.MYSQL_HOST || "127.0.0.1";
const DB_PORT = Number(process.env.MYSQL_PORT || 3306);
const DB_USER = process.env.MYSQL_USER || "root";
const DB_PASSWORD = process.env.MYSQL_PASSWORD || "";
const DB_NAME = process.env.MYSQL_DATABASE || "sigap_kota";

let initialized = false;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  if (stored.includes(":")) {
    const [salt, key] = stored.split(":");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    return crypto.timingSafeEqual(Buffer.from(key, "hex"), Buffer.from(derived, "hex"));
  }
  // Fallback untuk hash SHA-256 lama dari database.sql
  const sha = crypto.createHash("sha256").update(password).digest("hex");
  return sha === stored;
}

export async function getDb() {
  if (!initialized) {
    const conn = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
    });

    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await conn.query(`USE \`${DB_NAME}\``);
    await conn.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        identifier VARCHAR(50) NOT NULL UNIQUE,
        name VARCHAR(120) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role ENUM('ADMIN', 'WARGA') NOT NULL DEFAULT 'WARGA',
        nip VARCHAR(50) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS tickets (
        id VARCHAR(32) PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        category VARCHAR(80) NOT NULL,
        category_code VARCHAR(40) NOT NULL,
        opd VARCHAR(120) NOT NULL,
        status ENUM('Baru', 'Terverifikasi', 'Diproses', 'Selesai') NOT NULL DEFAULT 'Baru',
        urgency VARCHAR(40) NOT NULL DEFAULT 'Tinggi',
        location VARCHAR(255) NOT NULL,
        kecamatan VARCHAR(80) NOT NULL DEFAULT 'Kedaton',
        coords VARCHAR(60) NOT NULL,
        reporter VARCHAR(120) NOT NULL,
        reporter_nik VARCHAR(32) NOT NULL,
        sla_remaining VARCHAR(60) NOT NULL DEFAULT '24 Jam Tersisa',
        supporters INT NOT NULL DEFAULT 1,
        description TEXT NOT NULL,
        image_before TEXT NOT NULL,
        image_after TEXT NULL,
        rating INT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const defaultAdminHash = hashPassword("admin123");
    await conn.query(
      `INSERT IGNORE INTO users (identifier, name, password_hash, role, nip) VALUES (?, ?, ?, 'ADMIN', ?)`,
      ["admin", "Administrator SIGAP KOTA", defaultAdminHash, "19920415 201503 1 004"]
    );

    const [ticketCountRows] = await conn.query<mysql.RowDataPacket[]>(
      "SELECT COUNT(*) AS cnt FROM tickets"
    );
    if (Number(ticketCountRows[0]?.cnt || 0) === 0) {
      for (const t of INITIAL_TICKETS) {
        await conn.query(
          `INSERT IGNORE INTO tickets (id, title, category, category_code, opd, status, urgency, location, kecamatan, coords, reporter, reporter_nik, sla_remaining, supporters, description, image_before, image_after, rating)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            t.id,
            t.title,
            t.category,
            t.categoryCode,
            t.opd,
            t.status,
            t.urgency,
            t.location,
            t.kecamatan,
            t.coords,
            t.reporter,
            t.reporterNik,
            t.slaRemaining,
            t.supporters,
            t.description,
            t.imageBefore,
            t.imageAfter || null,
            t.rating || null,
          ]
        );
      }
    }

    await conn.end();
    initialized = true;
  }

  return mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
  });
}
