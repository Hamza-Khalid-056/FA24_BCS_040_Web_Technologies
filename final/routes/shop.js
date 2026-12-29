const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// Home page
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find();
    res.render("index", { title: "Bloody Gaming", bodyClass: "", products });
  } catch (err) {
    next(err);
  }
});

// Product page
router.get("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = mongoose.isObjectIdOrHexString(id) ? await Product.findById(id) : null;

    if (!product) {
      return res.status(404).render("404", {
        title: "Product not found",
        bodyClass: "bg-black text-white",
        heading: "Product not found",
      });
    }

    res.render("product", { title: product.name, bodyClass: "bg-black text-white", product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
