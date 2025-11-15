import { createClient } from "contentful";

export const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_CDA_TOKEN
});

export const fetchProducts = async ({ limit = 10, skip = 0 } = {}) => {
  const entries = await client.getEntries({
    content_type: "product",
    order: ["fields.title"],
    limit,
    skip
  });
  return entries;
};

export const fetchProductById = async (id) => {
  const entry = await client.getEntry(id);
  return entry;
};

export const fetchAllProductIds = async () => {
  const entries = await client.getEntries({ content_type: "product", select: "sys.id" });
  return entries.items.map((it) => it.sys.id);
};
