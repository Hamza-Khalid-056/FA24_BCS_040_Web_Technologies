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

    // drop products that were deleted from the database
    if (items.length < cart.length) {
      req.session.cart = items.map((item) => ({ productId: item.product.id, qty: item.qty }));
      res.locals.cartCount = items.reduce((sum, item) => sum + item.qty, 0);
      // add to res.locals so it shows on this page, not the next one
      res.locals.flash.error.push("A product in your cart is no longer available and was removed");
    }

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

// Change the quantity of one item
router.post("/update/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const cart = req.session.cart || [];
    const item = cart.find((i) => i.productId === id);
    if (!item) return res.redirect("/cart");

    const qty = Number(req.body.quantity);
    if (req.body.quantity === "" || !Number.isInteger(qty)) {
      req.flash("error", "Quantity must be a whole number");
      return res.redirect("/cart");
    }

    // 0 or less removes the item
    if (qty <= 0) {
      req.session.cart = cart.filter((i) => i.productId !== id);
      req.flash("success", "Item removed from cart");
      return res.redirect("/cart");
    }

    const product = await Product.findById(id);
    if (!product) return res.redirect("/cart"); // the cart page drops it and says so

    const limit = Math.min(Q, product.stock);
    if (qty > limit) {
      req.flash("error", `You can only have ${limit} of ${product.name} in your cart`);
      return res.redirect("/cart");
    }

    item.qty = qty;
    req.flash("success", `${product.name} quantity updated`);
    res.redirect("/cart");
  } catch (err) {
    next(err);
  }
});

router.post("/remove/:id", (req, res) => {
  req.session.cart = (req.session.cart || []).filter((i) => i.productId !== req.params.id);
  req.flash("success", "Item removed from cart");
  res.redirect("/cart");
});

router.post("/clear", (req, res) => {
  req.session.cart = [];
  req.flash("success", "Cart cleared");
  res.redirect("/cart");
});

module.exports = router;
