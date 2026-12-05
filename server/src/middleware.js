import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { saveImage } from "./cloudinary.js";

// kept only so older code that imports it does not break
export const uploadsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../uploads");

export function auth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

const mem = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    file.mimetype.startsWith("image/") ? cb(null, true) : cb(new Error("Only image files are allowed")),
});

// after multer reads the file, send it to Cloudinary and put the final URL in req.file.url
async function toCloud(req, res, next) {
  try {
    if (req.file) req.file.url = await saveImage(req.file, "portfolio");
    next();
  } catch (e) {
    next(e);
  }
}

export const upload = {
  single: (field) => [mem.single(field), toCloud],
};