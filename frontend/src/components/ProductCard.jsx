import { useState } from "react";
import api from "../api/axios";

export default function ProductCard({ product, onRefresh }) {
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({
    name: product.name,
    price: product.price,
    categoryId: product.categoryId,
  });

  // ✅ Delete product
  const deleteProduct = async () => {
    if (!confirm("Are you sure?")) return;
    await api.delete(`/products/${product.id}`);
    onRefresh();
  };

  // ✅ Update product
  const updateProduct = async (e) => {
    e.preventDefault();
    await api.put(`/products/${product.id}`, {
      name: form.name,
      price: Number(form.price),
      categoryId: form.categoryId,
    });
    setEditOpen(false);
    onRefresh();
  };

  return (
    <>
      {/* Product Card */}
      <div className="bg-white p-4 rounded-xl shadow hover:shadow-xl transition">
        <h2 className="font-bold text-lg">{product.name}</h2>
        <p className="text-gray-500">${product.price}</p>

        <div className="flex gap-2 mt-3">
          <button onClick={() => setViewOpen(true)} className="text-sm text-blue-600">
            View
          </button>
          <button onClick={() => setEditOpen(true)} className="text-sm text-green-600">
            Edit
          </button>
          <button onClick={deleteProduct} className="text-sm text-red-600">
            Delete
          </button>
        </div>
      </div>

      {/* ================= VIEW MODAL ================= */}
      {viewOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="font-bold text-lg mb-3">Product Details</h2>
            <p><b>Name:</b> {product.name}</p>
            <p><b>Price:</b> ${product.price}</p>
            <p><b>Category ID:</b> {product.categoryId}</p>

            <button onClick={() => setViewOpen(false)} className="btn mt-4 w-full">
              Close
            </button>
          </div>
        </div>
      )}

      {/* ================= EDIT MODAL ================= */}
      {editOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <form onSubmit={updateProduct} className="bg-white p-6 rounded-xl w-96">
            <h2 className="font-bold text-lg mb-3">Edit Product</h2>

            <input
              className="input mb-3"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="input mb-3"
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />

            <input
              className="input mb-3"
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            />

            <div className="flex gap-2">
              <button className="btn w-full">Update</button>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg w-full"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}