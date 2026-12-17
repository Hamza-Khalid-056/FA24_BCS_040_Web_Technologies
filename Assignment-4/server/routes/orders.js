const express = require("express");
const requireAuth = require("../middleware/auth");
const Product = require("../models/Product");
const Order = require("../models/Order");
const { validateShipping } = require("../validators");

const router = express.Router();

// POST /api/orders  (protected)
// Body: { items: [{ productId, qty }], shipping: { name, email, phone, address } }
// Prices are read from the database, never from the client.
router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { items, shipping } = req.body || {};

    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ error: "Cart must contain between 1 and 50 items" });
    }
    const badItem = items.find(
      i => !i || typeof i.productId !== "string" || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 99
    );
    if (badItem) {
      return res.status(400).json({ error: "Each item needs a productId and a quantity from 1 to 99" });
    }
    const shipErrors = validateShipping(shipping);
    if (shipErrors.length) return res.status(400).json({ error: shipErrors[0], errors: shipErrors });

    const ids = [...new Set(items.map(i => i.productId))];
    const products = await Product.find({ slug: { $in: ids } });
    const bySlug = new Map(products.map(p => [p.slug, p]));

    const missing = ids.filter(id => !bySlug.has(id));
    if (missing.length) {
      return res.status(400).json({ error: "Unknown product: " + missing.join(", ") });
    }

    const lines = items.map(i => {
      const p = bySlug.get(i.productId);
      return { productId: p.slug, name: p.name, price: p.price, qty: i.qty };
    });
    const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);

    const clean = {
      name: shipping.name.trim(),
      email: shipping.email.trim().toLowerCase(),
      phone: shipping.phone.trim(),
      address: shipping.address.trim(),
    };

    const order = await Order.create({ user: req.userId, items: lines, total, shipping: clean });
    res.status(201).json({
      order: {
        id: String(order._id),
        items: lines,
        total,
        shipping: clean,
        status: order.status || "placed",
        createdAt: order.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
