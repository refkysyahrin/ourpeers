import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Halaman User
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import CustomOrder from "./pages/CustomOrder";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import CheckStatus from "./pages/CheckStatus";
import About from "./pages/About";
import Products from "./pages/Products";

// Halaman Admin
import AdminLayout from "./pages/admin/AdminLayout"; // <--- Layout Baru
import AdminDashboard from "./pages/admin/AdminDashboard"; // <--- Dashboard Baru
import AdminProducts from "./pages/admin/AdminProducts";
import AdminProductForm from "./pages/admin/AdminProductForm";
import AdminOrders from "./pages/admin/AdminOrders";

function App() {
  return (
    <Router>
      <Routes>
        {/* === AREA USER === */}
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/custom/:id" element={<CustomOrder />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/status" element={<CheckStatus />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />

        {/* === AREA ADMIN (NESTED ROUTE) === */}
        {/* Semua route di dalam sini akan memiliki Sidebar otomatis */}
        <Route path="/admin" element={<AdminLayout />}>
          {/* Dashboard Utama */}
          <Route index element={<AdminDashboard />} />

          {/* Kelola Produk */}
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/add" element={<AdminProductForm />} />
          <Route path="products/edit/:id" element={<AdminProductForm />} />

          {/* Kelola Order */}
          <Route path="orders" element={<AdminOrders />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
