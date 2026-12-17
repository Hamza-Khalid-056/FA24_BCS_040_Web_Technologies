require("dotenv").config();

if (!process.env.JWT_SECRET) {
  console.error("Missing JWT_SECRET. Copy .env.example to .env and set a value.");
  process.exit(1);
}

const app = require("./app");
const { connectDB } = require("./db");
const Product = require("./models/Product");

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bloody_gaming";

(async () => {
  try {
    await connectDB(MONGO_URI);
  } catch (err) {
    console.error("Could not connect to MongoDB: " + err.message);
    console.error("Is MongoDB running, and is MONGO_URI in .env correct?");
    process.exit(1);
  }

  if ((await Product.countDocuments()) === 0) {
    console.warn("No products in the database yet. Run:  npm run seed");
  }

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
})();
