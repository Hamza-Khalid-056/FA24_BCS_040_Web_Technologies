require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const locals = require("./middleware/locals");
const requestLogger = require("./middleware/requestLogger");
const cartRoutes = require("./routes/cart");
const connectDB = require("./db");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(requestLogger); // first, so every request is timed
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 },
  })
);
app.use(flash());
app.use(locals);

app.use("/", shopRoutes);
app.use("/cart", cartRoutes);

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
