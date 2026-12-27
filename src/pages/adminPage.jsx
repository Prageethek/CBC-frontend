import { Link, Routes, Route } from "react-router-dom";
import AdminProductPage from "./admin/productsPage";
import AddProductPage from "./admin/addProductPage";
import EditProductPage from "./admin/editproductPage";

export default function AdminPage() {
  return (
    <div className="h-screen w-full flex ">
      <div className="h-full w-[300px] flex flex-col">
        <Link to="/admin/products">products</Link>
        <Link to="/admin/users">users</Link>
        <Link to="/admin/orders">orders</Link>
        <Link to="/admin/reviews">reviews</Link>
        <Link to="/admin/add-product">reviews</Link>
      </div>
      <div className="h-full w-[calc(100%-300px)]">
        <Routes path="/">
          <Route path="/products" element={<AdminProductPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/users" element={<h1>users</h1>} />
          <Route path="/orders" element={<h1>orders</h1>} />
          <Route path="/reviews" element={<h1>reviews</h1>} />
          <Route path="/edit-product" element={<EditProductPage />} />
        </Routes>
      </div>
    </div>
  );
}
