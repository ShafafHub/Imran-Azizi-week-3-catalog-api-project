import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg p-6">
      <h1 className="text-xl font-bold mb-6">Catalog API Project </h1>

      <nav className="space-y-3">
        <Link to="/" className="block hover:text-blue-600">Products</Link>
        <Link to="/categories" className="block hover:text-blue-600">Categories</Link>
      </nav>
    </aside>
  );
}