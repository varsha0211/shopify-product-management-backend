import axios from "axios";

const shopify = axios.create({
  baseURL: `https://${process.env.SHOPIFY_STORE}/admin/api/2026-04/graphql.json`,
  headers: {
    "X-Shopify-Access-Token": process.env.SHOPIFY_ACCESS_TOKEN,
    "Content-Type": "application/json",
  },
});

export default shopify;
