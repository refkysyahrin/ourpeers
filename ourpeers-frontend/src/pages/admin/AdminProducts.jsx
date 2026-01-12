import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Pencil, Trash, Plus } from "lucide-react";

function AdminProducts() {
  const [products, setProducts] = useState([]);

  // Ambil data saat halaman dibuka
  const fetchProducts = () => {
    axios
      .get("http://localhost:3000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Gagal ambil data:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fungsi Hapus Produk
  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus produk ini?")) {
      try {
        await axios.delete(`http://localhost:3000/api/products/${id}`);
        fetchProducts(); // Refresh data setelah dihapus
      } catch (error) {
        alert("Gagal menghapus produk. Cek console untuk detail.");
      }
    }
  };

  return (
    <div className="p-6 md:p-10 font-sans text-slate-800 bg-slate-50 min-h-screen">
      {/* Header Halaman */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-brand-navy">Kelola Produk</h1>
        <Link
          to="/admin/products/add"
          className="bg-brand-lime text-brand-navy font-bold px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-lime-500 transition shadow-lg"
        >
          <Plus size={20} /> Tambah Produk
        </Link>
      </div>

      {/* Tabel Produk */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-brand-navy text-white">
            <tr>
              <th className="p-4 w-24">Foto</th>
              <th className="p-4">Nama Produk</th>
              <th className="p-4">Harga</th>
              <th className="p-4 w-20 text-center">Stok</th>
              <th className="p-4 text-center w-32">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  {/* Kolom Foto (Sudah diperbaiki jadi gambar_url) */}
                  <td className="p-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden border border-gray-200">
                      {item.gambar_url ? (
                        <img
                          src={`http://localhost:3000/uploads/${item.gambar_url}`}
                          alt={item.nama_produk}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/64?text=Error";
                          }} // Fallback jika gambar rusak
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 font-medium">
                          No Pic
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="p-4 font-bold text-brand-navy">
                    {item.nama_produk}
                  </td>
                  <td className="p-4 font-medium text-green-600">
                    Rp {item.harga.toLocaleString("id-ID")}
                  </td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold ${
                        item.stok > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.stok}
                    </span>
                  </td>

                  {/* Tombol Aksi */}
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <Link
                        to={`/admin/products/edit/${item.id}`}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                        title="Hapus"
                      >
                        <Trash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-8 text-center text-gray-500">
                  Belum ada produk. Silakan tambah produk baru.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProducts;
