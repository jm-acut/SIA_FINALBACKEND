const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// =====================
// TEMP DATABASE
// =====================

let users = [];
let carts = [];
let orders = [];

let products = [
  {
    id: 1,
    name: "Salad with Avocado",
    price: 420
  },
  {
    id: 2,
    name: "Salad Bowl",
    price: 390
  },
  {
    id: 3,
    name: "Cooked Food",
    price: 390
  },
  {
    id: 4,
    name: "Healthy Bowl",
    price: 190
  }
];

// =====================
// AUTH API
// =====================

// REGISTER
app.post("/api/register", (req, res) => {

  const { email, password, confirmPassword } = req.body;

  if (!email || !password || !confirmPassword) {
    return res.status(400).json({
      message: "Please fill all fields"
    });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({
      message: "Passwords do not match"
    });
  }

  const existingUser = users.find(user => user.email === email);

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists"
    });
  }

  const newUser = {
    id: Date.now(),
    email,
    password
  };

  users.push(newUser);

  res.status(201).json({
    message: "Account created successfully",
    user: newUser
  });
});

// LOGIN
app.post("/api/login", (req, res) => {

  const { email, password } = req.body;

  const user = users.find(
    user => user.email === email && user.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password"
    });
  }

  res.json({
    message: "Login successful",
    user
  });
});

// =====================
// PRODUCTS API
// =====================

// GET ALL PRODUCTS
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET SINGLE PRODUCT
app.get("/api/products/:id", (req, res) => {

  const product = products.find(
    product => product.id == req.params.id
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
});

// =====================
// CART API
// =====================

// ADD TO CART
app.post("/api/cart", (req, res) => {

  const item = req.body;

  carts.push(item);

  res.status(201).json({
    message: "Added to cart",
    carts
  });
});

// GET CART
app.get("/api/cart", (req, res) => {
  res.json(carts);
});

// DELETE CART ITEM
app.delete("/api/cart/:id", (req, res) => {

  const id = parseInt(req.params.id);

  carts = carts.filter(item => item.id !== id);

  res.json({
    message: "Item removed",
    carts
  });
});

// =====================
// ORDERS API
// =====================

// PLACE ORDER
app.post("/api/orders", (req, res) => {

  const {
    name,
    email,
    phone,
    address,
    items,
    total
  } = req.body;

  const order = {
    orderNumber: "ECO" + Date.now(),
    name,
    email,
    phone,
    address,
    items,
    total,
    status: "Pending"
  };

  orders.push(order);

  res.status(201).json({
    message: "Order placed successfully",
    order
  });
});

// GET ALL ORDERS
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

// UPDATE ORDER STATUS
app.put("/api/orders/:orderNumber", (req, res) => {

  const order = orders.find(
    order => order.orderNumber === req.params.orderNumber
  );

  if (!order) {
    return res.status(404).json({
      message: "Order not found"
    });
  }

  order.status = req.body.status;

  res.json({
    message: "Order updated",
    order
  });
});

// =====================
// SERVER
// =====================

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});