import { useState } from "react";
import axios from "axios";
import { Search, ArrowLeft, Package, Truck, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

function CheckStatus() {
  const [inputId, setInputId] = useState("");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = async () => {
    if (!inputId) return;

    setLoading(true);
    setError("");
    setOrder(null);

    try {
      // 1. Panggil API Backend (Real Database)
      const res = await axios.get(
        `http://localhost:3000/api/orders/${inputId}`
      );
      const data = res.data;

      // 2. Format Data dari Database agar sesuai tampilan
      setOrder({
        id: data.id,
        status: data.status, // 'menunggu', 'diproses', 'siap', 'selesai'
        total_price: data.grand_total, // Pastikan nama kolom di DB 'grand_total'
        date: new Date(data.created_at).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        // Jika Anda menyimpan detail item di database, bisa diambil juga
        // Untuk sekarang kita beri nama umum
        product_name: "Pesanan Konveksi",
      });

      setLoading(false);
    } catch (err) {
      console.error(err);
      // Tampilkan error jika ID tidak ditemukan
      setError(
        "Pesanan tidak ditemukan. Pastikan Nomor Pesanan (Order ID) Anda benar."
      );
      setLoading(false);
    }
  };

  // Helper untuk menentukan lebar Progress Bar berdasarkan status
  const getProgressWidth = (status) => {
    switch (status) {
      case "selesai":
        return "100%";
      case "siap":
        return "50%";
      case "diproses":
        return "10%";
      default:
        return "5%"; // Untuk status 'menunggu_bayar'
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-white min-h-screen">
      {/* NAVBAR */}
      <nav className="fixed w-full bg-white shadow-sm z-50 top-0 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-brand-navy flex items-center">
            Ourpeers <span className="text-brand-lime ml-1">Konveksi</span>
          </div>
          <Link
            to="/"
            className="text-gray-500 hover:text-brand-lime font-medium flex items-center gap-2"
          >
            <ArrowLeft size={18} /> Kembali
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-6 pt-32 pb-20">
        <h1 className="text-3xl font-bold text-center text-brand-navy mb-8">
          Cek Status Pesanan
        </h1>

        {/* INPUT PENCARIAN */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-4 p-2 bg-white border border-gray-300 rounded-xl shadow-sm focus-within:border-brand-lime focus-within:ring-2 focus-within:ring-lime-100 transition">
            <input
              type="text"
              placeholder="Masukkan Nomor Pesanan (Contoh: 15 atau INV-...)"
              className="flex-grow p-3 outline-none rounded-lg text-slate-700 font-medium"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheck()}
            />
            <button
              onClick={handleCheck}
              disabled={loading}
              className="bg-brand-lime text-brand-navy font-bold px-8 py-3 rounded-lg hover:bg-lime-500 transition shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                "Mencari..."
              ) : (
                <>
                  <Search size={20} /> Cek Status
                </>
              )}
            </button>
          </div>
          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-600 text-center rounded-lg border border-red-100 font-medium">
              {error}
            </div>
          )}
        </div>

        {/* HASIL PENCARIAN (Tampil jika data order ditemukan) */}
        {order && (
          <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden animate-fade-in-up">
            {/* Header Detail */}
            <div className="p-8 border-b border-gray-100 flex flex-wrap justify-between items-end gap-4 bg-slate-50">
              <div>
                <h2 className="text-2xl font-bold text-brand-navy mb-1">
                  {order.product_name}
                </h2>
                <p className="text-gray-500 text-sm">
                  Nomor Pesanan:{" "}
                  <span className="font-mono font-bold text-brand-navy text-lg">
                    #{order.id}
                  </span>
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Dipesan pada: {order.date}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">Total Pembayaran</p>
                <p className="text-3xl font-bold text-brand-lime">
                  Rp {order.total_price.toLocaleString("id-ID")}
                </p>
              </div>
            </div>

            {/* Status Timeline */}
            <div className="p-8">
              <h3 className="font-bold text-brand-navy mb-8 text-center text-lg">
                Lacak Posisi Pesanan
              </h3>

              <div className="relative flex justify-between items-center mb-8 px-4 md:px-12">
                {/* Garis Abu-abu (Background) */}
                <div className="absolute left-0 top-1/2 w-full h-2 bg-gray-100 -z-10 rounded-full"></div>

                {/* Garis Hijau (Progress) */}
                <div
                  className="absolute left-0 top-1/2 h-2 bg-brand-lime -z-10 transition-all duration-1000 ease-out rounded-full"
                  style={{ width: getProgressWidth(order.status) }}
                ></div>

                {/* Step 1: Dalam Proses */}
                <div className="flex flex-col items-center bg-white px-2">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-4 transition-colors duration-500 ${
                      ["diproses", "siap", "selesai"].includes(order.status)
                        ? "border-brand-lime bg-lime-50 text-brand-lime"
                        : "border-gray-200 bg-white text-gray-300"
                    }`}
                  >
                    <Package size={28} />
                  </div>
                  <p
                    className={`text-sm font-bold mt-3 ${
                      ["diproses", "siap", "selesai"].includes(order.status)
                        ? "text-brand-navy"
                        : "text-gray-400"
                    }`}
                  >
                    Diproses
                  </p>
                </div>

                {/* Step 2: Siap Dikirim */}
                <div className="flex flex-col items-center bg-white px-2">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-4 transition-colors duration-500 ${
                      ["siap", "selesai"].includes(order.status)
                        ? "border-brand-lime bg-lime-50 text-brand-lime"
                        : "border-gray-200 bg-white text-gray-300"
                    }`}
                  >
                    <Truck size={28} />
                  </div>
                  <p
                    className={`text-sm font-bold mt-3 ${
                      ["siap", "selesai"].includes(order.status)
                        ? "text-brand-navy"
                        : "text-gray-400"
                    }`}
                  >
                    Siap Dikirim
                  </p>
                </div>

                {/* Step 3: Selesai */}
                <div className="flex flex-col items-center bg-white px-2">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-4 transition-colors duration-500 ${
                      order.status === "selesai"
                        ? "border-brand-lime bg-lime-50 text-brand-lime"
                        : "border-gray-200 bg-white text-gray-300"
                    }`}
                  >
                    <CheckCircle size={28} />
                  </div>
                  <p
                    className={`text-sm font-bold mt-3 ${
                      order.status === "selesai"
                        ? "text-brand-navy"
                        : "text-gray-400"
                    }`}
                  >
                    Selesai
                  </p>
                </div>
              </div>

              {/* Info Tambahan */}
              <div className="mt-10 bg-blue-50 border border-blue-100 rounded-xl p-5 flex gap-4 items-start">
                <span className="text-2xl">ℹ️</span>
                <div>
                  <p className="font-bold text-blue-900 text-sm">
                    Informasi Pesanan
                  </p>
                  <p className="text-blue-800 text-sm mt-1">
                    Tim kami akan menghubungi Anda melalui WhatsApp untuk
                    konfirmasi pengiriman atau pengambilan barang jika status
                    sudah <b>Siap Dikirim</b>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckStatus;
