import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import pool, { getSettings } from "./db.js";

const router = Router();

const mailer = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

router.get("/portfolio", async (req, res, next) => {
  try {
    const [skills] = await pool.query("SELECT * FROM skills ORDER BY sort_order, id");
    const [projects] = await pool.query("SELECT * FROM projects ORDER BY sort_order, id");
    const [services] = await pool.query("SELECT * FROM services ORDER BY sort_order, id");
    const settings = await getSettings();
    res.json({ skills, projects, services, settings });
  } catch (e) {
    next(e);
  }
});

router.post("/contact", async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || "") || !message?.trim()) {
      return res.status(400).json({ error: "Name, valid email and message are required." });
    }
    await pool.execute(
      "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)",
      [name.trim(), email.trim(), (subject || "").trim(), message.trim()]
    );

    // optional email to admin
    if (mailer) {
      const settings = await getSettings();
      const to = process.env.NOTIFY_EMAIL || settings.email;
      if (to) {
        mailer
          .sendMail({
            from: process.env.SMTP_USER,
            to,
            replyTo: email,
            subject: `New message: ${subject || "(no subject)"}`,
            text: `From: ${name} <${email}>\n\n${message}`,
          })
          .catch((err) => console.error("Mail error:", err.message));
      }
    }

    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
});

router.post("/auth/login", async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const [rows] = await pool.execute("SELECT * FROM admins WHERE username = ?", [username || ""]);
    const admin = rows[0];
    if (!admin || !(await bcrypt.compare(password || "", admin.password_hash))) {
      return res.status(401).json({ error: "Wrong username or password" });
    }
    const token = jwt.sign({ id: admin.id, username: admin.username }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.json({ token });
  } catch (e) {
    next(e);
  }
});

export default router;