const express = require("express");
const path = require("path");
const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");

const app = express();

app.use(logger);
app.use(express.json({ limit: "20kb" }));

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "API route not found" }));

// Frontend + images are served by the same server, so the browser needs no CORS setup.
const frontendDir = process.env.FRONTEND_DIR || path.join(__dirname, "..", "frontend");
const mediaDir = process.env.MEDIA_DIR || path.join(__dirname, "..", "..", "Material_For_Website");
app.use("/Material_For_Website", express.static(mediaDir));
app.use(express.static(frontendDir));

// Error-handling middleware
app.use((err, req, res, next) => {
  if (err.status >= 400 && err.status < 500) {
    const message = err.type === "entity.parse.failed" ? "Invalid JSON body" : err.message;
    return res.status(err.status).json({ error: message });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
