// File: pages/products/id.js
import ProductDetail from "../../components/ProductDetail";
import { fetchAllProductIds, fetchProductById } from "../../lib/contentful";

export default function ProductDetailPage({ product }) {
  if (!product) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Product not found</h2>
        <a className="back" href="/products">
          &larr; Back to Products
        </a>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <a className="back" href="/products">
        &larr; Back to Products
      </a>
      <ProductDetail product={product} />
    </div>
  );
}

// Fetch product IDs to pre-render
export async function getStaticPaths() {
  const ids = await fetchAllProductIds();
  const paths = ids.map((id) => ({ params: { id } }));

  return {
    paths,
    fallback: "blocking", // Generate missing pages on demand
  };
}

// Fetch product data for each page
export async function getStaticProps({ params }) {
  try {
    const product = await fetchProductById(params.id);

    if (!product) {
      return { props: { product: null }, revalidate: 10 };
    }

    return {
      props: { product },
      revalidate: 60, // Regenerate every 60 seconds
    };
  } catch (err) {
    console.error("Error fetching product:", err);
    return { props: { product: null }, revalidate: 10 };
  }
}
