require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDB = require("./db");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", shopRoutes);

// Unknown URLs
app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found", bodyClass: "bg-black text-white", heading: "Page not found" });
});

// Error handler: four parameters, registered last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("500", { title: "Error", bodyClass: "bg-black text-white" });
});

// Start listening only after the database is connected
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
});
