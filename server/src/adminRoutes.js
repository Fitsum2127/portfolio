import { Router } from "express";
import pool, { getSettings } from "./db.js";
import { upload } from "./middleware.js";
import { deleteImage } from "./cloudinary.js";

const router = Router();

// generic CRUD for skills / projects / services
function crud(table, fields, withImage = false) {
  const r = Router();
  const mw = withImage ? [upload.single("image")] : [];
  const val = (f, v) => (f === "sort_order" ? Number(v) || 0 : v ?? "");

  r.get("/", async (req, res, next) => {
    try {
      const [rows] = await pool.query(`SELECT * FROM ${table} ORDER BY sort_order, id`);
      res.json(rows);
    } catch (e) {
      next(e);
    }
  });

  r.post("/", ...mw, async (req, res, next) => {
    try {
      const cols = [...fields];
      const vals = fields.map((f) => val(f, req.body[f]));
      if (withImage && req.file) {
        cols.push("image");
        vals.push(req.file.url);
      }
      const [result] = await pool.execute(
        `INSERT INTO ${table} (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`,
        vals
      );
      res.status(201).json({ id: result.insertId });
    } catch (e) {
      next(e);
    }
  });

  r.put("/:id", ...mw, async (req, res, next) => {
    try {
      const cols = fields.filter((f) => req.body[f] !== undefined);
      const vals = cols.map((f) => val(f, req.body[f]));
      let oldImage = "";
      if (withImage && req.file) {
        const [rows] = await pool.execute(`SELECT image FROM ${table} WHERE id = ?`, [req.params.id]);
        oldImage = rows[0]?.image || "";
        cols.push("image");
        vals.push(req.file.url);
      }
      if (!cols.length) return res.json({ ok: true });
      await pool.execute(
        `UPDATE ${table} SET ${cols.map((c) => `${c} = ?`).join(",")} WHERE id = ?`,
        [...vals, req.params.id]
      );
      if (oldImage) deleteImage(oldImage);
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  });

  r.delete("/:id", async (req, res, next) => {
    try {
      let oldImage = "";
      if (withImage) {
        const [rows] = await pool.execute(`SELECT image FROM ${table} WHERE id = ?`, [req.params.id]);
        oldImage = rows[0]?.image || "";
      }
      await pool.execute(`DELETE FROM ${table} WHERE id = ?`, [req.params.id]);
      if (oldImage) deleteImage(oldImage);
      res.json({ ok: true });
    } catch (e) {
      next(e);
    }
  });

  return r;
}

router.use("/skills", crud("skills", ["name", "icon", "description", "sort_order"]));
router.use("/projects", crud("projects", ["title", "description", "link", "sort_order"], true));
router.use("/services", crud("services", ["title", "description", "icon", "sort_order"]));

// settings (hero text + contact info)
const KEYS = ["site_title", "hero_first", "hero_last", "hero_intro", "phone", "email", "telegram", "whatsapp", "linkedin", "github", "address"];

async function saveSetting(key, value) {
  await pool.execute(
    "INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)",
    [key, value]
  );
}

router.get("/settings", async (req, res, next) => {
  try {
    res.json(await getSettings());
  } catch (e) {
    next(e);
  }
});

router.put("/settings", async (req, res, next) => {
  try {
    for (const k of KEYS) {
      if (req.body[k] !== undefined) await saveSetting(k, String(req.body[k]));
    }
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

// hero image
router.post("/settings/hero-image", upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Please choose an image file" });
    const old = (await getSettings()).hero_image;
    const url = req.file.url;
    await saveSetting("hero_image", url);
    deleteImage(old);
    res.json({ hero_image: url });
  } catch (e) {
    next(e);
  }
});

// site icon (favicon): add / change / delete
router.post("/settings/favicon", upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Please choose an image file" });
    const old = (await getSettings()).favicon;
    const url = req.file.url;
    await saveSetting("favicon", url);
    deleteImage(old);
    res.json({ favicon: url });
  } catch (e) {
    next(e);
  }
});

router.delete("/settings/favicon", async (req, res, next) => {
  try {
    const old = (await getSettings()).favicon;
    await saveSetting("favicon", "");
    deleteImage(old);
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

// messages inbox
router.get("/messages", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM messages ORDER BY created_at DESC");
    res.json(rows);
  } catch (e) {
    next(e);
  }
});

router.patch("/messages/:id/read", async (req, res, next) => {
  try {
    await pool.execute("UPDATE messages SET is_read = 1 WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

router.delete("/messages/:id", async (req, res, next) => {
  try {
    await pool.execute("DELETE FROM messages WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

export default router;