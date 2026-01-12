import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Package,
  ShoppingCart,
  LayoutDashboard,
  LogOut,
  Home,
} from "lucide-react";

function AdminLayout() {
  const location = useLocation();

  // Fungsi untuk mengecek menu mana yang aktif
  const isActive = (path) =>
    location.pathname.startsWith(path)
      ? "bg-brand-lime text-brand-navy font-bold"
      : "text-slate-300 hover:bg-slate-800 hover:text-white";

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* === SIDEBAR (MENU KIRI) === */}
      <aside className="w-64 bg-brand-navy text-white flex flex-col fixed h-full shadow-xl z-10">
        {/* Header Sidebar */}
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            Admin <span className="text-brand-lime">Panel</span>
          </h2>
        </div>

        {/* Menu Links */}
        <nav className="flex-1 p-4 space-y-2">
          {/* Menu Dashboard (Ringkasan) */}
          <Link
            to="/admin"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              location.pathname === "/admin"
                ? "bg-brand-lime text-brand-navy font-bold"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          {/* Menu Produk */}
          <Link
            to="/admin/products"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive(
              "/admin/products"
            )}`}
          >
            <Package size={20} />
            Kelola Produk
          </Link>

          {/* Menu Pesanan */}
          <Link
            to="/admin/orders"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive(
              "/admin/orders"
            )}`}
          >
            <ShoppingCart size={20} />
            Kelola Pesanan
          </Link>
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-slate-700 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition"
          >
            <Home size={20} />
            Lihat Website
          </Link>
          <div className="px-4 py-2 text-xs text-slate-500 text-center">
            &copy; 2026 Ourpeers Admin
          </div>
        </div>
      </aside>

      {/* === KONTEN KANAN (Isi Halaman) === */}
      <main className="flex-1 ml-64 p-8">
        {/* Outlet ini akan diganti otomatis dengan halaman Produk/Order/Form */}
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
