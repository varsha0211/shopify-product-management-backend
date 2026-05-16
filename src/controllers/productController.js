import {
  fetchAllProductsService,
  getPriceHistoryService,
  getSingleProductService,
  updateProductPriceService,
} from "../services/productService.js";

export const getProducts = async (req, res) => {
  try {
    const products = await fetchAllProductsService();
    res.status(200).json({
      success: true,
      products,
      message: "All products fetched successfully",
    });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: err.message,
    });
  }
};

export const getProductDetails = async (req, res) => {
  try {
    const decodedId = decodeURIComponent(req.params.productId);
    const product = await getSingleProductService(decodedId);
    res.status(200).json({
      success: true,
      product,
      message: "Price details fetched successfully",
    });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch product Details",
      error: err.message,
    });
  }
};

export const updateProductPrice = async (req, res) => {
  try {
    const decodedVariantId = decodeURIComponent(req.params.variantId);
    const { productId, title, oldPrice, newPrice } = req.body;
    const updateProduct = await updateProductPriceService({
      productId,
      variantId: decodedVariantId,
      title,
      oldPrice,
      newPrice,
    });
    res.status(200).json({
      success: true,
      updateProduct,
      message: "Price updated successfully",
    });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({
      success: false,
      message: "Failed to update product price",
      error: err.message,
    });
  }
};

export const getProductPriceHistiry = async (req, res) => {
  try {
    const decodedId = decodeURIComponent(req.params.productId);
    const priceHistory = await getPriceHistoryService(decodedId);
    res.status(200).json({
      success: true,
      priceHistory,
      message: "Price history fetched successfully",
    });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({
      success: false,
      message: "Failed to get price history",
      error: err.message,
    });
  }
};
