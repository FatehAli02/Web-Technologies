require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./data/products.json");

const importProducts = async () => {
  try {
    await connectDB();

    const operations = products.map((product) => ({
      updateOne: {
        filter: { id: product.id },
        update: { $set: product },
        upsert: true,
      },
    }));

    const result = await Product.bulkWrite(operations);

    console.log("Products imported successfully!");
    console.log("Products in source file:", products.length);
    console.log("Inserted:", result.upsertedCount);
    console.log("Updated:", result.modifiedCount);

    const totalProducts = await Product.countDocuments();
    console.log("Total products in database:", totalProducts);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Product import failed:", error.message);

    await mongoose.connection.close();
    process.exit(1);
  }
};

importProducts();
