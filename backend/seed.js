const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://janapatigandhi99:64x2Q11jrClLfDvY@cluster0.guycaxy.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ Connection error:", err));

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
});

const Product = mongoose.model("Product", productSchema);

async function seed() {
  await Product.deleteMany({}); // clear old data
  await Product.insertMany([
    { name: "iPhone 15", price: 80000, category: "Mobiles" },
    { name: "Samsung Galaxy S23", price: 75000, category: "Mobiles" },
    { name: "MacBook Air", price: 120000, category: "Laptops" },
  ]);
  console.log("✅ Seeded products into MongoDB Atlas");
  mongoose.connection.close();
}

seed();
