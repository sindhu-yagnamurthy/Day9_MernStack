console.log("=== THIS IS MY ECOMMERCE BACKEND ===");
const express = require("express");
const cors = require("cors");

const userRoutes = require("./routers/user.route");
const productRoutes = require("./routers/product.route");
const orderRoutes = require("./routers/orders.route");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

module.exports = app;