import PriceHistory from "../models/priceHistory.js";
import shopify from "./shopifyService.js";

export const fetchAllProductsService = async () => {
  const query = `
    {
      products(first: 20) {
        edges {
          node {
            id
            title
            description
            variants(first: 1) {
              edges {
                node {
                  id
                  price
                }
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                }
              }
            }
          }
        }
      }
    }
    `;

  const response = await shopify.post("", { query });

  return {
    data: response.data.data.products.edges,
    count: response.data.data.products.edges.length,
  };
};

export const getSingleProductService = async (productId) => {
  const query = `
    query getProduct($id: ID!) {
      product(id: $id) {
        id
        title
        description
        descriptionHtml
        vendor
        productType
        tags
        status
        createdAt
        updatedAt
        images(first: 5) {
          edges {
            node {
              url
            }
          }
        }
        variants(first: 10) {
          edges {
            node {
              id
              title
              price
              sku
            }
          }
        }
      }
    }
    `;

  const variables = { id: productId };
  const response = await shopify.post("", { query, variables });
  return response.data.data.product;
};

/** 
1. Save old price in MongoDB
2. Keep only 5 history records
3. Update Shopify variant price
4. Return updated response
*/
export const updateProductPriceService = async ({
  productId,
  variantId,
  title,
  oldPrice,
  newPrice,
}) => {
  // SAVE OLD PRICE
  let existingProduct = await PriceHistory.findOne({ productId });
  if (!existingProduct) {
    existingProduct = new PriceHistory({
      productId,
      title,
      history: [],
    });
  }
  // ADD OLD PRICE TO START
  existingProduct.history.unshift({ price: oldPrice });

  // KEEP ONLY LAST 5
  existingProduct.history = existingProduct.history.slice(0, 5);
  await existingProduct.save();

  const mutation = `
    mutation productVariantsBulkUpdate(
    $productId: ID!,
    $variants: [ProductVariantsBulkInput!]!
    ) {
        productVariantsBulkUpdate(
            productId: $productId,
            variants: $variants
        ) {
            productVariants {
            id
            price
        }
        userErrors {
            field
            message
        }
    }
    }`;

  const variables = {
    productId,

    variants: [
      {
        id: variantId,
        price: newPrice,
      },
    ],
  };

  const response = await shopify.post("", {
    query: mutation,
    variables,
  });

  return response.data.data.productVariantsBulkUpdate;
};

export const getPriceHistoryService = async (productId) => {
  const history = await PriceHistory.findOne({ productId });
  return history;
};
