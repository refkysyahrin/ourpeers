import { useState, useEffect } from "react";
import axios from "axios";
import { Package, Truck, CheckCircle, Clock, AlertCircle } from "lucide-react";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loadingId, setLoadingId] = useState(null); // Untuk loading per tombol

  // Ambil data pesanan
  const fetchOrders = () => {
    axios
      .get("http://localhost:3000/api/admin/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Gagal ambil data:", err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Fungsi Update Status
  const updateStatus = async (id, newStatus) => {
    setLoadingId(id); // Set loading di baris yang diklik
    try {
      console.log(`Mengupdate Order ${id} ke status: ${newStatus}`);

      await axios.put(`http://localhost:3000/api/admin/orders/${id}`, {
        status: newStatus,
      });

      // Refresh data setelah sukses
      fetchOrders();
    } catch (error) {
      console.error("Error Update:", error);
      alert(
        "Gagal mengupdate status. Cek apakah ID Order valid atau Backend berjalan."
      );
    } finally {
      setLoadingId(null);
    }
  };

  // Helper untuk Warna & Label Status
  const getStatusBadge = (status) => {
    // Normalisasi status (jika null/undefined jadi 'menunggu')
    const s = status ? status.toLowerCase() : "menunggu";

    switch (s) {
      case "selesai":
        return (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
            <CheckCircle size={12} /> Selesai
          </span>
        );
      case "siap":
        return (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
            <Truck size={12} /> Siap Dikirim
          </span>
        );
      case "diproses":
        return (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
            <Package size={12} /> Diproses
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-500">
            <Clock size={12} /> Menunggu
          </span>
        );
    }
  };

  return (
    <div className="p-6 md:p-10 font-sans text-slate-800 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold text-brand-navy mb-8">
        Kelola Pesanan Masuk
      </h1>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-brand-navy text-white">
            <tr>
              <th className="p-4 whitespace-nowrap">Order ID</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status Saat Ini</th>
              <th className="p-4 text-center">Aksi (Update Status)</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  {/* Kolom ID */}
                  <td className="p-4 font-mono font-bold text-brand-navy">
                    {order.id}
                  </td>

                  {/* Kolom Harga */}
                  <td className="p-4 font-medium text-green-600">
                    Rp{" "}
                    {order.grand_total
                      ? order.grand_total.toLocaleString("id-ID")
                      : "0"}
                  </td>

                  {/* Kolom Status (Badge) */}
                  <td className="p-4">{getStatusBadge(order.status)}</td>

                  {/* Kolom Tombol Aksi */}
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      {/* Tombol Diproses */}
                      <button
                        onClick={() => updateStatus(order.id, "diproses")}
                        disabled={loadingId === order.id}
                        className={`px-3 py-1 rounded text-xs font-bold transition border border-yellow-200 
                            ${
                              order.status === "diproses"
                                ? "bg-yellow-500 text-white cursor-default"
                                : "bg-yellow-50 text-yellow-700 hover:bg-yellow-200"
                            }
                         `}
                      >
                        Proses
                      </button>

                      {/* Tombol Siap */}
                      <button
                        onClick={() => updateStatus(order.id, "siap")}
                        disabled={loadingId === order.id}
                        className={`px-3 py-1 rounded text-xs font-bold transition border border-blue-200 
                            ${
                              order.status === "siap"
                                ? "bg-blue-600 text-white cursor-default"
                                : "bg-blue-50 text-blue-700 hover:bg-blue-200"
                            }
                         `}
                      >
                        Siap
                      </button>

                      {/* Tombol Selesai */}
                      <button
                        onClick={() => updateStatus(order.id, "selesai")}
                        disabled={loadingId === order.id}
                        className={`px-3 py-1 rounded text-xs font-bold transition border border-green-200 
                            ${
                              order.status === "selesai"
                                ? "bg-green-600 text-white cursor-default"
                                : "bg-green-50 text-green-700 hover:bg-green-200"
                            }
                         `}
                      >
                        Selesai
                      </button>
                    </div>
                    {loadingId === order.id && (
                      <span className="text-[10px] text-gray-400 block text-center mt-1">
                        Mengupdate...
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="p-8 text-center text-gray-500 flex flex-col items-center"
                >
                  <AlertCircle size={32} className="mb-2 opacity-50" />
                  Belum ada pesanan masuk.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminOrders;
