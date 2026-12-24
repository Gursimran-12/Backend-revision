
const express = require("express");

const router = express.Router();

const productController = require("../controllers/productController");
const validate = require("../middleware/validateMiddleware");

const authenticate = require("../middleware/authenticate");
const authorize = require("../middleware/authorize");

const {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
  productQuerySchema
} = require("../validators/productValidator");

// Add a new product - Admin only
router.post(
  "/",
  authenticate,
  authorize("admin"),
  validate(createProductSchema, "body"),
  productController.createProduct
);

// Get all products - Public
router.get(
  "/",
  validate(productQuerySchema, "query"),
  productController.getProducts
);

// Get an individual product - Public
router.get(
  "/:productId",
  validate(productIdSchema, "params"),
  productController.getProductById
);

// Update product details - Admin only
router.put(
  "/:productId",
  authenticate,
  authorize("admin"),
  validate(productIdSchema, "params"),
  validate(updateProductSchema, "body"),
  productController.updateProduct
);

// Delete a product - Admin only
router.delete(
  "/:productId",
  authenticate,
  authorize("admin"),
  validate(productIdSchema, "params"),
  productController.deleteProduct
);

module.exports = router;
