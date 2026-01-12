import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Filter produk berdasarkan pencarian
  const filteredProducts = products.filter((item) =>
    item.nama_produk.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="font-sans text-slate-800 bg-gray-50 min-h-screen">
      {/* === NAVBAR === */}
      <nav className="fixed w-full bg-white shadow-sm z-50 top-0 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-bold text-brand-navy flex items-center"
          >
            Ourpeers <span className="text-brand-lime ml-1">Konveksi</span>
          </Link>
          <div className="hidden md:flex space-x-8 text-gray-600 font-medium">
            <Link to="/" className="hover:text-brand-lime transition">
              Beranda
            </Link>
            <Link to="/products" className="text-brand-lime font-bold">
              Produk
            </Link>
            <Link to="/about" className="hover:text-brand-lime transition">
              Tentang Kami
            </Link>
            <Link to="/status" className="hover:text-brand-lime transition">
              Cek Status
            </Link>
          </div>
          <Link
            to="/products"
            className="bg-brand-lime text-brand-navy font-bold px-6 py-2 rounded-lg hover:bg-lime-500 transition shadow-lg"
          >
            Pesan Sekarang
          </Link>
        </div>
      </nav>

      {/* === HEADER KATALOG === */}
      <div className="bg-brand-navy pt-32 pb-16 px-6 text-center text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Katalog Produk Lengkap
        </h1>
        <p className="text-slate-300 max-w-xl mx-auto mb-8">
          Temukan berbagai pilihan konveksi berkualitas untuk kebutuhan
          komunitas dan perusahaan Anda.
        </p>

        {/* Search Bar */}
        <div className="max-w-lg mx-auto relative">
          <input
            type="text"
            placeholder="Cari produk (misal: Kemeja, Kaos...)"
            className="w-full py-3 px-5 rounded-full text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-lime"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="absolute right-4 top-3 text-gray-400">
            <Search size={20} />
          </div>
        </div>
      </div>

      {/* === GRID PRODUK === */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col border border-gray-100 group"
              >
                {/* Gambar Produk */}
                <div className="h-60 w-full bg-gray-200 overflow-hidden flex items-center justify-center relative">
                  {item.gambar_url ? (
                    <img
                      src={`http://localhost:3000/uploads/${item.gambar_url}`}
                      alt={item.nama_produk}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <span className="text-gray-400 font-medium">No Image</span>
                  )}
                  {/* Badge Stok */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand-navy shadow-sm">
                    Stok: {item.stok}
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-brand-navy mb-1 line-clamp-1">
                    {item.nama_produk}
                  </h3>
                  <p className="text-xs text-gray-400 mb-3">Mulai dari</p>

                  <div className="text-xl font-bold text-brand-lime mb-4">
                    Rp {item.harga.toLocaleString("id-ID")}
                  </div>

                  <Link
                    to={`/product/${item.id}`}
                    className="mt-auto w-full bg-brand-navy text-white font-medium py-2 rounded-lg hover:bg-slate-800 transition text-center text-sm"
                  >
                    Detail & Custom
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500">
              <p className="text-xl font-bold mb-2">Produk tidak ditemukan</p>
              <p>
                Coba kata kunci lain atau hubungi kami untuk custom request.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-brand-navy text-white py-12 text-center border-t border-slate-700">
        <p>&copy; 2026 Ourpeers Konveksi. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Products;
