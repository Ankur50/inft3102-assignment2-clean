import { fetchProducts } from "../../lib/contentful";
import { ProductProvider } from "../../context/ProductContext";
import ProductList from "../../components/ProductList";
import Pagination from "../../components/Pagination";

const PAGE_SIZE = 10;

export default function ProductsPage({ items, total, page }) {
  return (
    <ProductProvider initialProducts={items} total={total} pageSize={PAGE_SIZE}>
      <h2>Products</h2>
      <ProductList />
      <Pagination />
      <style jsx>{`
        h2 { margin-bottom: 1rem; }
      `}</style>
    </ProductProvider>
  );
}

export async function getStaticProps() {
  const res = await fetchProducts({ limit: PAGE_SIZE, skip: 0 });
  return {
    props: { items: res.items, total: res.total, page: 1 },
    revalidate: 60
  };
}
