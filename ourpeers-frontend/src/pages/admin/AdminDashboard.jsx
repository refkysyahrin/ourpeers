import { Link } from "react-router-dom";
import { Package, ShoppingCart, ArrowRight } from "lucide-react";

function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-navy mb-2">
        Selamat Datang, Admin!
      </h1>
      <p className="text-gray-500 mb-8">
        Ini adalah pusat kontrol toko Ourpeers Konveksi Anda.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Card Produk */}
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-blue-100 text-blue-600 rounded-full">
              <Package size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Produk</h2>
              <p className="text-gray-400 text-sm">Kelola katalog barang</p>
            </div>
          </div>
          <p className="text-gray-600 mb-6">
            Tambah produk baru, edit harga, atau update stok barang jualan Anda
            disini.
          </p>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-2 text-brand-navy font-bold hover:text-brand-lime transition"
          >
            Ke Halaman Produk <ArrowRight size={18} />
          </Link>
        </div>

        {/* Card Pesanan */}
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-green-100 text-green-600 rounded-full">
              <ShoppingCart size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Pesanan</h2>
              <p className="text-gray-400 text-sm">Cek order masuk</p>
            </div>
          </div>
          <p className="text-gray-600 mb-6">
            Lihat pesanan yang masuk dari pelanggan dan update status pengiriman
            mereka.
          </p>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-2 text-brand-navy font-bold hover:text-brand-lime transition"
          >
            Ke Halaman Pesanan <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
