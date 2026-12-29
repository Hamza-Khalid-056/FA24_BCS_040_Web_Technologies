const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q } = require("../config");

const router = express.Router();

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
