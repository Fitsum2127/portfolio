import "dotenv/config";
import express from "express";
import cors from "cors";
import routes from "./routes.js";
import adminRoutes from "./adminRoutes.js";
import { auth, uploadsDir } from "./middleware.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use("/uploads", express.static(uploadsDir));
app.use("/api", routes);
app.use("/api/admin", auth, adminRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === "MulterError") return res.status(400).json({ error: err.message });
  res.status(500).json({ error: "Server error" });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));