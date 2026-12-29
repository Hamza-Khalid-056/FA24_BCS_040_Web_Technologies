// Makes flash messages available to every view
module.exports = function locals(req, res, next) {
  res.locals.flash = {
    success: req.flash("success"),
    error: req.flash("error"),
  };
  next();
};
