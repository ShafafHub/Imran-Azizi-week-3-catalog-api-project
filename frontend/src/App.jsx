import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import CreateProduct from "./pages/CreateProduct";
import CreateCategory from "./pages/CreateCategory";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* <Route path="/" element={<Dashboard />} /> */}
          <Route path="/" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/products/create" element={<CreateProduct />} />
          <Route path="/categories/create" element={<CreateCategory />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}