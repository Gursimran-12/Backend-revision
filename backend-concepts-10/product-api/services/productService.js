const Product = require("../models/productModel");
const AppError = require("../utils/appError");

const createProduct = async (data) => {
  return await Product.create(data);
};

const getProducts = async (query) => {
  const { search, category, page, limit } = query;

  const filter = {};

  if (search) {
    filter.name = {
      $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), // \., \^...
      $options: "i"
    };
  }

  if (category) {
    filter.category = category.toLowerCase();
  }

  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .skip(skip)
      .limit(limit),

    Product.countDocuments(filter)
  ]);

  return {
    products,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

const getProductById = async (productId) => {
  const product = await Product.findById(productId);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
};

const updateProduct = async (productId, data) => {
  const product = await Product.findByIdAndUpdate(
    productId,
    data,
    {
      new: true,
      runValidators: true
    }
  );

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
};

const deleteProduct = async (productId) => {
  const product = await Product.findByIdAndDelete(productId);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};