import { useState } from "react"; // Import useState untuk menu mobile
import { Link } from "react-router-dom";
import {
  Target,
  Heart,
  ShieldCheck,
  Users,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

function About() {
  // State untuk Mengatur Menu Mobile (Buka/Tutup)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Konfigurasi Kontak
  const whatsappNumber = "6281234567890";
  const message =
    "Halo Ourpeers Konveksi, saya ingin konsultasi tentang pemesanan custom.";
  const instagramUrl = "https://instagram.com/ourpeers.id";
  const facebookUrl = "https://facebook.com/ourpeers";

  return (
    <div className="font-sans text-slate-800 bg-white">
      {/* === NAVBAR RESPONSIF === */}
      <nav className="fixed w-full bg-white shadow-sm z-50 top-0 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link
              to="/"
              className="text-xl md:text-2xl font-bold text-brand-navy flex items-center z-50"
            >
              Ourpeers <span className="text-brand-lime ml-1">Konveksi</span>
            </Link>

            {/* Menu Desktop (Hidden di HP) */}
            <div className="hidden md:flex space-x-8 text-gray-600 font-medium items-center">
              <Link to="/" className="hover:text-brand-lime transition">
                Beranda
              </Link>
              <Link to="/products" className="hover:text-brand-lime transition">
                Produk
              </Link>
              <Link to="/about" className="text-brand-lime font-bold">
                Tentang Kami
              </Link>
              <Link to="/status" className="hover:text-brand-lime transition">
                Cek Status
              </Link>
              <Link
                to="/products"
                className="bg-brand-lime text-brand-navy font-bold px-6 py-2 rounded-lg hover:bg-lime-500 transition shadow-lg"
              >
                Pesan Sekarang
              </Link>
            </div>

            {/* Tombol Hamburger (Muncul HANYA di HP) */}
            <button
              className="md:hidden text-brand-navy focus:outline-none z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Dropdown Menu Mobile */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl py-6 px-6 flex flex-col space-y-4 animate-fade-in-down">
              <Link
                to="/"
                className="text-gray-600 font-medium hover:text-brand-lime"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Beranda
              </Link>
              <Link
                to="/products"
                className="text-gray-600 font-medium hover:text-brand-lime"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Produk
              </Link>
              <Link
                to="/about"
                className="text-brand-lime font-bold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Tentang Kami
              </Link>
              <Link
                to="/status"
                className="text-gray-600 font-medium hover:text-brand-lime"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Cek Status
              </Link>
              <Link
                to="/products"
                className="bg-brand-lime text-brand-navy font-bold px-6 py-3 rounded-lg text-center shadow-md hover:bg-lime-500 transition"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pesan Sekarang
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* === HERO SECTION (Responsive Padding & Text) === */}
      <header className="bg-brand-navy pt-32 pb-16 md:pt-40 md:pb-24 px-6 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
            Tentang Ourpeers Konveksi
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto px-4">
            Partner terpercaya untuk kebutuhan konveksi custom Anda dengan
            mengutamakan kualitas dan transparansi.
          </p>
        </div>
      </header>

      {/* === STORY SECTION (Grid Stack di HP) === */}
      <section className="py-12 md:py-20 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Order: Tampil Kedua di HP, Pertama di Desktop? Default urutan HTML */}
          <div className="order-2 md:order-1">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-4 md:mb-6 leading-snug">
              Solusi Konveksi Custom yang{" "}
              <span className="text-brand-lime">Transparan</span> dan Terpercaya
            </h2>
            <p className="text-gray-600 text-sm md:text-base mb-4 leading-relaxed">
              <span className="font-bold text-brand-navy">
                Ourpeers Konveksi
              </span>{" "}
              adalah platform pemesanan konveksi online yang menghubungkan Anda
              langsung dengan tim produksi kami. Kami bukan sekadar perantara;
              kami mengelola seluruh proses produksi untuk memastikan kualitas
              terbaik.
            </p>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
              Kami lahir dari kebutuhan akan layanan konveksi yang jujur, dengan
              harga yang masuk akal, khususnya untuk komunitas, organisasi
              mahasiswa, UMKM, dan perusahaan.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-brand-navy font-bold border-b-2 border-brand-lime pb-1 hover:text-brand-lime transition text-sm md:text-base"
            >
              Lihat Katalog Kami <ArrowRight size={18} />
            </Link>
          </div>

          {/* Gambar: Tinggi disesuaikan untuk HP */}
          <div className="order-1 md:order-2 h-64 md:h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-gray-100 relative group">
            <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition duration-500 z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1632&auto=format&fit=crop"
              alt="Tim Ourpeers sedang berkolaborasi"
              className="w-full h-full object-cover scale-100 group-hover:scale-110 transition duration-700 ease-in-out"
            />
          </div>
        </div>
      </section>

      {/* === VISI & MISI (Grid Stack) === */}
      <section className="py-12 md:py-20 bg-slate-50">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Visi */}
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-brand-lime/20 rounded-lg flex items-center justify-center text-brand-navy mb-4">
              <Target size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-brand-navy mb-3">
              Visi Kami
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Menjadi platform konveksi online terdepan di Indonesia yang
              dikenal karena integritas, kualitas produk, dan kemudahan akses.
            </p>
          </div>
          {/* Misi */}
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-brand-lime/20 rounded-lg flex items-center justify-center text-brand-navy mb-4">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-brand-navy mb-3">
              Misi Kami
            </h3>
            <ul className="space-y-3">
              {[
                "Menghadirkan transparansi penuh dalam harga.",
                "Menggunakan bahan berkualitas tinggi & modern.",
                "Pelayanan pelanggan yang responsif dan solutif.",
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3 text-gray-600 text-sm">
                  <CheckCircle
                    size={18}
                    className="text-brand-lime flex-shrink-0 mt-0.5"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* === NILAI KAMI (Grid 1 -> 3 Kolom) === */}
      <section className="py-12 md:py-20 container mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-2">
          Nilai-Nilai Utama
        </h2>
        <p className="text-gray-500 mb-8 md:mb-12 max-w-xl mx-auto text-sm md:text-base">
          Prinsip yang menjadi fondasi layanan kami.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="p-6 md:p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition bg-white group">
            <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 md:mb-6 bg-lime-50 rounded-full flex items-center justify-center text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-navy transition">
              <ShieldCheck size={28} className="md:w-8 md:h-8" />
            </div>
            <h3 className="font-bold text-lg text-brand-navy mb-2 md:mb-3">
              Integritas
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Jujur mengenai bahan, proses, dan harga. Tidak ada biaya
              tersembunyi.
            </p>
          </div>
          <div className="p-6 md:p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition bg-white group">
            <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 md:mb-6 bg-lime-50 rounded-full flex items-center justify-center text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-navy transition">
              <Users size={28} className="md:w-8 md:h-8" />
            </div>
            <h3 className="font-bold text-lg text-brand-navy mb-2 md:mb-3">
              Pelanggan
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Kepuasan Anda adalah prioritas. Kami mendengarkan kebutuhan custom
              Anda.
            </p>
          </div>
          <div className="p-6 md:p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition bg-white group">
            <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 md:mb-6 bg-lime-50 rounded-full flex items-center justify-center text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-navy transition">
              <Heart size={28} className="md:w-8 md:h-8" />
            </div>
            <h3 className="font-bold text-lg text-brand-navy mb-2 md:mb-3">
              Kualitas
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Setiap produk melalui quality control ketat untuk hasil terbaik.
            </p>
          </div>
        </div>
      </section>

      {/* === FOOTER RESPONSIF === */}
      <footer className="bg-brand-navy text-white py-12 md:py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
            Siap Mewujudkan Seragam Impian?
          </h2>
          <p className="text-slate-300 mb-6 md:mb-8 max-w-lg mx-auto text-sm md:text-base">
            Konsultasikan kebutuhan Anda sekarang. Tim kami siap membantu dari
            desain hingga produksi.
          </p>

          {/* Tombol Stack di HP */}
          <div className="flex flex-col md:flex-row justify-center gap-4 w-full md:w-auto">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                message
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-brand-navy font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition shadow-md flex items-center justify-center gap-2 w-full md:w-auto"
            >
              Hubungi via WhatsApp
            </a>
            <Link
              to="/products"
              className="bg-brand-lime text-brand-navy font-bold px-8 py-3 rounded-lg hover:bg-lime-500 transition shadow-lg shadow-lime-500/20 flex items-center justify-center w-full md:w-auto"
            >
              Lihat Katalog & Pesan
            </Link>
          </div>

          <div className="mt-12 md:mt-16 pt-8 border-t border-slate-700 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; 2026 Ourpeers Konveksi. All rights reserved.</p>
            <div className="flex gap-6">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-lime transition font-medium"
              >
                Instagram
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-lime transition font-medium"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;
