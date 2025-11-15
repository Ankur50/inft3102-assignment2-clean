import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductContext";

export default function ProductList() {
  const { products } = useProducts();
  if (!products?.length) return <p>No products found.</p>;
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.sys.id} product={p} />
      ))}
    </div>
  );
}
