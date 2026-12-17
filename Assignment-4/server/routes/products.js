const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

const toPublic = p => ({
  id: p.slug,
  name: p.name,
  price: p.price,
  category: p.category,
  color: p.color,
  image: p.image,
  description: p.description,
  features: p.features,
});

// GET /api/products  (optional ?category=mouse)
router.get("/", async (req, res, next) => {
  try {
    const filter = req.query.category ? { category: String(req.query.category) } : {};
    const products = await Product.find(filter);
    res.status(200).json(products.map(toPublic));
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.id });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.status(200).json(toPublic(product));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
