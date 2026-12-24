const { z } = require("zod");

const productFields = {
  name: z.string()
    .trim()
    .min(2)
    .max(100),

  description: z.string()
    .trim()
    .max(1000)
    .optional(),

  price: z.number()
    .positive(),

  stock: z.number()
    .int()
    .min(0),

  category: z.string()
    .trim()
    .min(2)
    .max(50)
    .transform((value) => value.toLowerCase()),

  isActive: z.boolean().optional()
};

// Validation when creating a product
const createProductSchema = z.object({
  name: productFields.name,
  description: productFields.description,
  price: productFields.price,
  stock: productFields.stock,
  category: productFields.category,
  isActive: productFields.isActive
}).strict();

// Validation when updating a product
const updateProductSchema = z.object({
  name: productFields.name.optional(),
  description: productFields.description,
  price: productFields.price.optional(),
  stock: productFields.stock.optional(),
  category: productFields.category.optional(),
  isActive: productFields.isActive
})
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field must be provided"
    }
  );

// Checking the product ID
const productIdSchema = z.object({
  productId: z.string()
    .regex(/^[a-f\d]{24}$/i, "Invalid product ID")
}).strict();

// Checking search, filters and pagination
const productQuerySchema = z.object({
  search: z.string()
    .trim()
    .max(100)
    .optional(),

  category: z.string()
    .trim()
    .max(50)
    .optional(),

  page: z.coerce.number()
    .int()
    .min(1)
    .default(1),

  limit: z.coerce.number()
    .int()
    .min(1)
    .max(100)
    .default(10)
})
  .strict();

module.exports = {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
  productQuerySchema
};