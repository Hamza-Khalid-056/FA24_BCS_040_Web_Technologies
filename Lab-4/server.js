const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Hardcoded data (a real database comes in Assignment 4)
const products = [
  { id: 1, name: "SG5 Wireless Gaming Mouse", price: 8700, category: "mouse" },
  {
    id: 2,
    name: "R77 Ultra Dock Dual Mode Wireless Gaming Mouse",
    price: 7700,
    category: "mouse",
  },
  {
    id: 3,
    name: "R80 Plus 2.4G Wireless Gaming Mouse",
    price: 6500,
    category: "mouse",
  },
  {
    id: 4,
    name: "R73 Pro Dual Mode Wireless Gaming Mouse",
    price: 9700,
    category: "mouse",
  },
  {
    id: 5,
    name: "G260 Virtual 7.1 Surround Sound USB Gaming Headset",
    price: 5500,
    category: "headphone",
  },
  {
    id: 6,
    name: "MR720 Naraka RGB Gaming Wireless Headset",
    price: 7200,
    category: "headphone",
  },
];

// The one and only API route
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

// Serves public/index.html (the fetching page) from the same origin, so no CORS setup is needed.
// This is static file serving, not an API route.
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`API:  http://localhost:${PORT}/api/products`);
});
