// Makes the cart count and flash messages available to every view
module.exports = function locals(req, res, next) {
  const cart = req.session.cart || [];
  res.locals.cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  res.locals.flash = {
    success: req.flash("success"), // reading a message also removes it
    error: req.flash("error"),
  };
  next();
};
