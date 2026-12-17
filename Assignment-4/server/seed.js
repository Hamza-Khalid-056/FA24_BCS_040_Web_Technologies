require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { connectDB, mongoose } = require("./db");
const Product = require("./models/Product");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bloody_gaming";

(async () => {
  try {
    await connectDB(MONGO_URI);
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "products.json"), "utf8"));
    await Product.deleteMany({});
    await Product.insertMany(data.map(({ id, ...rest }) => ({ slug: id, ...rest })));
    console.log(`Seeded ${data.length} products`);
  } catch (err) {
    console.error("Seeding failed: " + err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
