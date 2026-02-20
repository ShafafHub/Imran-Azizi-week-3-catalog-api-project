import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";

export default function Categories() {
  const [cats, setCats] = useState([]);

  const loadCategories = () => {
    api.get("/categories").then((res) => setCats(res.data));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Categories</h1>
        <Link to="/categories/create" className="btn">
          Add Category
        </Link>
      </div>

      <div className="bg-white shadow rounded p-4 space-y-2">
        {cats.map((c) => (
          <CategoryCard key={c.id} category={c} onRefresh={loadCategories} />
        ))}
      </div>
    </div>
  );
}