import { createContext, useContext, useMemo, useState } from "react";

const ProductContext = createContext(null);

export function ProductProvider({ initialProducts = [], total = 0, pageSize = 10, children }) {
  const [products, setProducts] = useState(initialProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const value = useMemo(() => ({
    products, setProducts, currentPage, setCurrentPage, total, totalPages, pageSize
  }), [products, currentPage, total, totalPages, pageSize]);

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export const useProducts = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
};
