import { useRouter } from "next/router";
import { useProducts } from "../context/ProductContext";

export default function Pagination() {
  const router = useRouter();
  const { currentPage, totalPages } = useProducts();

  const go = (page) => {
    const p = Math.min(Math.max(1, page), totalPages);
    router.push(`/products?page=${p}`);
  };

  return (
    <div className="pagination">
      <button onClick={() => go(currentPage - 1)} disabled={currentPage <= 1}>&laquo; Prev</button>
      <span>Page {currentPage} of {totalPages}</span>
      <button onClick={() => go(currentPage + 1)} disabled={currentPage >= totalPages}>Next &raquo;</button>
    </div>
  );
}
