const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, // public id, e.g. "SG5"
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  color: String,
  image: String,
  description: String,
  features: [String],
});

module.exports = mongoose.model("Product", productSchema);
