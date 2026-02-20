import { useState } from "react";
import api from "../api/axios";

export default function CreateCategory() {
  const [name, setName] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/categories", { name });
    alert("Category Created");
  };

  return (
    <form onSubmit={submit} className="bg-white p-6 shadow rounded max-w-md">
      <h2 className="font-bold mb-3">Create Category</h2>
      <input className="input mb-3" placeholder="Category Name"
        onChange={e => setName(e.target.value)} />
      <button className="btn">Create</button>
    </form>
  );
}