import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CreateProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    categoryId: "",
  });

  const [categories, setCategories] = useState([]);

  // ✅ Load categories from backend
  useEffect(() => {
    const loadCategories = async () => {
      const res = await api.get("/categories");
      setCategories(res.data);
    };
    loadCategories();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/products", {
      name: form.name,
      price: Number(form.price),
      categoryId: form.categoryId,
    });

    alert("Product Created");
  };

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded-xl shadow max-w-md">
      <h2 className="text-lg font-bold mb-4">Create Product</h2>

      {/* Product Name */}
      <input
        className="input mb-3"
        placeholder="Product Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      {/* Price */}
      <input
        type="number"
        className="input mb-3"
        placeholder="Price"
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      {/* Category Select */}
      <select
        className="input mb-3"
        value={form.categoryId}
        onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
      >
        <option value="">Select Category</option>

        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <button className="btn">Create Product</button>
    </form>
  );
}