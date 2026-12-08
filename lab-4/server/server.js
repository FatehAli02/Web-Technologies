const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 120000,
  },
  {
    id: 2,
    name: "Smartphone",
    price: 65000,
  },
  {
    id: 3,
    name: "Headphones",
    price: 5000,
  },
  {
    id: 4,
    name: "Keyboard",
    price: 2500,
  },
  {
    id: 5,
    name: "Mouse",
    price: 1500,
  },
];

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
