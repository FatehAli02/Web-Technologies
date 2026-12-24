require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./data/products.json");

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    const insertedProducts = await Product.insertMany(products);
    const totalProducts = await Product.countDocuments();

    console.log(`Inserted ${insertedProducts.length} products.`);
    console.log(`Products in collection: ${totalProducts}`);

    if (insertedProducts.length !== 10 || totalProducts !== 10) {
      throw new Error(`Expected exactly 10 products, found ${totalProducts}.`);
    }
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  }
};

seedProducts();
