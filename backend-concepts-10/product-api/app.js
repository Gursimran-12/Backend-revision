const express = require("express");

const productRoutes = require("./routes/productRoutes");
const notFound = require("./middleware/notFoundMiddleware");
const errorHandler = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-Commerce Inventory Management API"
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use(notFound);

app.use(errorHandler);

module.exports = app;