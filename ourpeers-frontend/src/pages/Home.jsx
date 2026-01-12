import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom"; // Import Link
import { CheckCircle, DollarSign, Eye } from "lucide-react";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((res) => setProducts(res.data)) // Ambil data, nanti kita batasi tampilannya di bawah
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="font-sans text-slate-800">
      {/* === NAVBAR === */}
      <nav className="fixed w-full bg-white shadow-sm z-50 top-0 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-brand-navy flex items-center">
            Ourpeers <span className="text-brand-lime ml-1">Konveksi</span>
          </div>
          <div className="hidden md:flex space-x-8 text-gray-600 font-medium">
            <Link to="/" className="text-brand-lime font-semibold">
              Beranda
            </Link>

            {/* LINK KE HALAMAN KATALOG BARU */}
            <Link to="/products" className="hover:text-brand-lime transition">
              Produk
            </Link>

            <Link to="/about" className="hover:text-brand-lime transition">
              Tentang Kami
            </Link>
            <Link to="/status" className="hover:text-brand-lime transition">
              Cek Status
            </Link>
          </div>

          {/* TOMBOL PESAN SEKARANG -> KE HALAMAN KATALOG */}
          <Link
            to="/products"
            className="bg-brand-lime text-brand-navy font-bold px-6 py-2 rounded-lg hover:bg-lime-500 transition shadow-lg"
          >
            Pesan Sekarang
          </Link>
        </div>
      </nav>

      {/* === HERO SECTION === */}
      <header className="bg-brand-navy pt-40 pb-32 px-6 text-white">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Solusi Profesional <br /> Pemesanan Konveksi <br /> Custom Online
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed max-w-lg">
              Bukan marketplace. Kami kelola produksi secara langsung,
              transparan dan terpercaya.
            </p>

            {/* TOMBOL MULAI PESAN -> KE HALAMAN KATALOG */}
            <Link
              to="/products"
              className="inline-block mt-4 bg-brand-lime text-brand-navy font-bold px-8 py-3 rounded-lg text-lg hover:bg-lime-500 transition shadow-xl"
            >
              Mulai Pesan
            </Link>
          </div>
          <div className="hidden md:block"></div>
        </div>
      </header>

      {/* === FITUR === */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-brand-navy mb-2">
            Mengapa Memilih Ourpeers?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="p-10 border border-gray-100 rounded-2xl shadow-lg bg-white">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full border-2 border-brand-lime text-brand-lime">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-navy">
                Custom Mudah
              </h3>
              <p className="text-gray-500 text-sm">
                Proses pemesanan custom yang mudah dan cepat.
              </p>
            </div>
            <div className="p-10 border border-gray-100 rounded-2xl shadow-lg bg-white">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full border-2 border-brand-lime text-brand-lime">
                <DollarSign size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-navy">
                Transparansi Harga
              </h3>
              <p className="text-gray-500 text-sm">
                Harga jelas tanpa biaya tersembunyi.
              </p>
            </div>
            <div className="p-10 border border-gray-100 rounded-2xl shadow-lg bg-white">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full border-2 border-brand-lime text-brand-lime">
                <Eye size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-navy">
                Produksi Terpantau
              </h3>
              <p className="text-gray-500 text-sm">
                Pantau status pesanan secara real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* === PRODUK UNGGULAN (Preview Katalog) === */}
      <section id="produk" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-navy mb-2">
              Produk Unggulan Kami
            </h2>
            <p className="text-gray-500">
              Beberapa pilihan produk terbaik kami
            </p>
          </div>

          {/* Tampilkan Maksimal 3 Produk Saja di Home */}
          <div className="grid md:grid-cols-3 gap-8">
            {products.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition border border-gray-100 flex flex-col"
              >
                <div className="h-64 bg-gray-200 overflow-hidden flex items-center justify-center">
                  {/* Ubah item.gambar menjadi item.gambar_url */}
                  {item.gambar_url ? (
                    <img
                      src={`http://localhost:3000/uploads/${item.gambar_url}`}
                      alt={item.nama_produk}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <span className="text-gray-400 font-medium">
                      Foto Produk
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-brand-navy mb-1">
                    {item.nama_produk}
                  </h3>
                  <p className="text-xs text-gray-400 mb-4">Mulai dari</p>
                  <div className="text-2xl font-bold text-brand-lime mb-6">
                    Rp {item.harga.toLocaleString("id-ID")}
                  </div>

                  <Link
                    to={`/product/${item.id}`}
                    className="mt-auto w-full bg-brand-navy text-white font-medium py-3 rounded-lg hover:bg-slate-800 transition text-center block"
                  >
                    Detail & Custom
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* TOMBOL LIHAT SEMUA -> KE HALAMAN KATALOG */}
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block border-2 border-brand-navy text-brand-navy font-bold px-8 py-3 rounded-lg hover:bg-brand-navy hover:text-white transition"
            >
              Lihat Semua Produk
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-navy text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <p>© 2026 Ourpeers Konveksi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
