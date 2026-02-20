import { useState } from "react";
import api from "../api/axios";

export default function CategoryCard({ category, onRefresh }) {
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState(category.name);

  // Delete category
  const deleteCategory = async () => {
    if (!confirm("Delete this category?")) return;
    await api.delete(`/categories/${category.id}`);
    onRefresh();
  };

  // Update category
  const updateCategory = async (e) => {
    e.preventDefault();
    await api.put(`/categories/${category.id}`, { name });
    setEditOpen(false);
    onRefresh();
  };

  return (
    <>
      {/* Category Row */}
      <div className="flex justify-between items-center border-b py-2">
        <span className="font-medium">{category.name}</span>

        <div className="flex gap-3 text-sm">
          <button onClick={() => setViewOpen(true)} className="text-blue-600">
            View
          </button>
          <button onClick={() => setEditOpen(true)} className="text-green-600">
            Edit
          </button>
          <button onClick={deleteCategory} className="text-red-600">
            Delete
          </button>
        </div>
      </div>

      {/* ===== VIEW MODAL ===== */}
      {viewOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h2 className="font-bold text-lg mb-3">Category Details</h2>
            <p><b>ID:</b> {category.id}</p>
            <p><b>Name:</b> {category.name}</p>

            <button onClick={() => setViewOpen(false)} className="btn w-full mt-4">
              Close
            </button>
          </div>
        </div>
      )}

      {/* ===== EDIT MODAL ===== */}
      {editOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <form onSubmit={updateCategory} className="bg-white p-6 rounded-xl w-80">
            <h2 className="font-bold text-lg mb-3">Edit Category</h2>

            <input
              className="input mb-3"
              value={name}
              onChange={(e) => setName(e.target.value)}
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