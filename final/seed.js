require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db");
const Product = require("./models/Product");

// P = (40 mod 5) + 8 = 8 products
const products = [
  {"name": "SG5 Wireless Gaming Mouse", "price": 8700, "category": "mouse", "image": "/Material_For_Website/SG5-wireless-Gaming-mouse.png", "description": "The SG5 wireless gaming mouse is designed for precision and comfort, featuring customizable buttons, adjustable DPI settings, and a sleek ergonomic design. It offers a seamless gaming experience with its responsive sensor and long-lasting battery life.", "stock": 10, "color": "Black", "features": ["Wavelink Connectivity", "Dual Mode Connectivity", "Alpha Sensor 20000 CPI", "Wireless Charging Dock", "RapidSnap Rebound Technology", "6-Level Adjustable CPI", "Dual Rebound Click Spring Flaps", "Relocated CPI Button for Better Gaming", "Dual Function Extension Dock", "TrueTap Response", "Wireless M-Esport Editor", "Anti-Slip Grip Tape"]},
  {"name": "R77 Ultra Dock Dual Mode Wireless Gaming Mouse", "price": 7700, "category": "mouse", "image": "/Material_For_Website/R77-Ultra-Dock-Dual-Mode-Wireless-Gaming-Mouse.png", "description": "A dual mode wireless gaming mouse with an ultra dock for charging between matches.", "stock": 10, "color": "Black", "features": ["Dual Mode Wireless", "Ultra Dock"]},
  {"name": "R80 Plus 2.4G Wireless Gaming Mouse", "price": 6500, "category": "mouse", "image": "/Material_For_Website/R80-Plus-2.4G-Wireless-Gaming-Mouse.png", "description": "A lightweight 2.4G wireless gaming mouse built for fast and stable everyday play.", "stock": 2, "color": "Black", "features": ["2.4G Wireless"]},
  {"name": "R73 Pro Dual Mode Wireless Gaming Mouse", "price": 9700, "category": "mouse", "image": "/Material_For_Website/R73-Pro-Dual-Mode-Wireless-Gaming-Mouse.png", "description": "A dual mode wireless gaming mouse made for accurate tracking and long sessions.", "stock": 10, "color": "Black", "features": ["Dual Mode Wireless"]},
  {"name": "G260 Virtual 7.1 Surround Sound USB Gaming Headset", "price": 5500, "category": "headphone", "image": "/Material_For_Website/G260-Virtual-7.1-Surround-Sound-USB-Gaming-Headset.png", "description": "A USB gaming headset with virtual 7.1 surround sound for clear positional audio.", "stock": 10, "color": "Black", "features": ["Virtual 7.1 Surround Sound", "USB Connection"]},
  {"name": "MR720 Naraka RGB Gaming Wireless Headset", "price": 7200, "category": "headphone", "image": "/Material_For_Website/MR720-Naraka-RGB-Gaming-Wireless-Headset.png", "description": "A Naraka edition wireless headset with RGB lighting and immersive sound.", "stock": 0, "color": "Black", "features": ["Naraka Edition", "RGB Lighting", "Wireless"]},
  {"name": "AT98 Alpha Optical Switch Mechanical Gaming Keyboard", "price": 9500, "category": "keyboard", "image": "/Material_For_Website/AT98-Alpha-Optical-Switch-Mechanical-Gaming-Keyboard-Bloody-Red.png", "description": "A mechanical gaming keyboard with optical switches in a Bloody Red finish.", "stock": 10, "color": "Red", "features": ["Optical Switches", "Mechanical Keys"]},
  {"name": "S98 BLMS Mechanical Gaming Keyboard", "price": 3900, "category": "keyboard", "image": "/Material_For_Website/S98-BLMS-Mechanical-Gaming-Keyboard.png", "description": "A mechanical gaming keyboard for players who want a solid typing feel on a budget.", "stock": 10, "color": "Black", "features": ["Mechanical Keys", "Gaming Layout"]},
];

async function seed() {
  await connectDB();
  try {
    await Product.deleteMany({}); // remove old ones, so re-running never duplicates
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
  } catch (err) {
    console.error("Seeding failed: " + err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
