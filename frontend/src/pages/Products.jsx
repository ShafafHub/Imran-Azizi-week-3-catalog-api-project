import { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  const loadProducts = () => {
    api.get("/products").then(res => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Products</h1>
        <Link to="/products/create" className="btn">Add Product</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onRefresh={loadProducts} />
        ))}
      </div>
    </div>
  );
}