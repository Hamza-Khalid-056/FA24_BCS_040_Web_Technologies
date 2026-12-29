const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q, T, SHIPPING } = require("../config");

const router = express.Router();

// Cart page
router.get("/", async (req, res, next) => {
  try {
    const cart = req.session.cart || [];
    // one query for all products in the cart
    const products = await Product.find({ _id: { $in: cart.map((i) => i.productId) } });

    const items = cart
      .map((i) => {
        const product = products.find((p) => p.id === i.productId);
        return product && { product, qty: i.qty, lineTotal: product.price * i.qty };
      })
      .filter(Boolean);

    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const shipping = subtotal >= T ? 0 : SHIPPING;

    res.render("cart", {
      title: "Your Cart",
      bodyClass: "bg-black text-white",
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      remaining: T - subtotal,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/add/:id", async (req, res, next) => {
  try {
    const back = req.get("Referrer") || "/";
    const { id } = req.params;
    const product = mongoose.isObjectIdOrHexString(id) ? await Product.findById(id) : null;

    if (!product || product.stock < 1) {
      req.flash("error", product ? `${product.name} is out of stock` : "Product not found");
      return res.redirect(back);
    }

    // cards send no quantity, so it is 1
    const qty = Number(req.body.quantity || 1);
    if (!Number.isInteger(qty) || qty < 1) {
      req.flash("error", "Quantity must be a whole number of 1 or more");
      return res.redirect(back);
    }

    const cart = req.session.cart || [];
    const item = cart.find((i) => i.productId === id);
    const newQty = (item ? item.qty : 0) + qty;
    const limit = Math.min(Q, product.stock);

    if (newQty > limit) {
      req.flash("error", `You can only have ${limit} of ${product.name} in your cart`);
      return res.redirect(back);
    }

    if (item) item.qty = newQty;
    else cart.push({ productId: id, qty });
    req.session.cart = cart;

    req.flash("success", `${product.name} added to cart`);
    res.redirect(back); // post/redirect/get
  } catch (err) {
    next(err);
  }
});

module.exports = router;
