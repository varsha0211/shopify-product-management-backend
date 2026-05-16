import express from "express";
import {
  getProductDetails,
  getProductPriceHistiry,
  getProducts,
  updateProductPrice,
} from "../controllers/productController.js";
import validate from "../middlewares/validate.js";
import { updatePriceValidator } from "../validators/productValidation.js";

const router = express.Router();

// fetch all products: GET /api/products
router.get("/", getProducts);

// fetch Product Details: GET /api/products/:productId
router.get("/:productId", getProductDetails);

// Update Product Price: PUT /api/products/:variantId
router.put("/:variantId", validate(updatePriceValidator), updateProductPrice);

// Get price history:  /api/products/history/:productId
router.get("/price/history/:productId", getProductPriceHistiry);

export default router;
