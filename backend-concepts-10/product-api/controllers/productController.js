const productService = require("../services/productService");
const asyncHandler = require("../utils/asyncHandler");

const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(
    req.validated.body
  );

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    data: product
  });
});

const getProducts = asyncHandler(async (req, res) => {
  const result = await productService.getProducts(
    req.validated.query
  );

  res.status(200).json({
    success: true,
    message: "Products retrieved successfully",
    data: result.products,
    pagination: result.pagination
  });
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(
    req.validated.params.productId
  );

  res.status(200).json({
    success: true,
    message: "Product retrieved successfully",
    data: product
  });
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(
    req.validated.params.productId,
    req.validated.body
  );

  res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: product
  });
});

const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(
    req.validated.params.productId
  );

  res.status(200).json({
    success: true,
    message: "Product deleted successfully"
  });
});

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};