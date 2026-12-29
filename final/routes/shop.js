const express = require("express");
const router = express.Router();

// Home page
router.get("/", (req, res) => {
  res.render("index", { title: "Bloody Gaming", bodyClass: "" });
});

// Product page (data from MongoDB comes in Task 3)
router.get("/products/:id", (req, res) => {
  res.render("product", { title: "Product", bodyClass: "bg-black text-white" });
});

module.exports = router;
