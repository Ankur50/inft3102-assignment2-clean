import { fetchProducts } from "../../lib/contentful";

export default async function handler(req, res) {
  const page = parseInt(req.query.page || "1", 10);
  const limit = parseInt(req.query.limit || "10", 10);
  const skip = (page - 1) * limit;
  try {
    const data = await fetchProducts({ limit, skip });
    res.status(200).json({ items: data.items, total: data.total, page, limit });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
}
