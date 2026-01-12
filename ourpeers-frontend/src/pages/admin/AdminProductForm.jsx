import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Save, Upload } from "lucide-react";

function AdminProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    nama: "",
    harga: "",
    stok: "",
    deskripsi: "",
    bahan: "",
    warna: "",
    keunggulan: "", // Field Baru
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3000/api/products/${id}`).then((res) => {
        const data = res.data;
        if (data) {
          setFormData({
            nama: data.nama_produk,
            harga: data.harga,
            stok: data.stok,
            deskripsi: data.deskripsi,
            // Tampilkan data jika ada, atau string kosong
            bahan: data.bahan || "",
            warna: data.warna || "",
            keunggulan: data.keunggulan || "",
          });
          if (data.gambar_url)
            setPreview(`http://localhost:3000/uploads/${data.gambar_url}`);
        }
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("nama", formData.nama);
    data.append("harga", String(formData.harga).replace(/[^0-9]/g, ""));
    data.append("stok", String(formData.stok).replace(/[^0-9]/g, ""));
    data.append("deskripsi", formData.deskripsi);

    // Kirim Data Baru
    data.append("bahan", formData.bahan);
    data.append("warna", formData.warna);
    data.append("keunggulan", formData.keunggulan);

    if (file) data.append("gambar", file);

    try {
      const url = id
        ? `http://localhost:3000/api/products/${id}`
        : "http://localhost:3000/api/products";
      const method = id ? axios.put : axios.post;
      await method(url, data);
      navigate("/admin/products");
    } catch (error) {
      alert("Gagal menyimpan produk.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans flex justify-center">
      <div className="w-full max-w-3xl bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <div className="flex items-center gap-4 mb-6 border-b pb-4">
          <Link
            to="/admin/products"
            className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            <ArrowLeft size={20} />
          </Link>
          <h2 className="text-2xl font-bold text-brand-navy">
            {id ? "Edit Produk" : "Tambah Produk"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-bold text-brand-navy mb-2">
                Nama Produk
              </label>
              <input
                type="text"
                className="w-full border p-3 rounded-lg"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-navy mb-2">
                Harga
              </label>
              <input
                type="number"
                className="w-full border p-3 rounded-lg"
                value={formData.harga}
                onChange={(e) =>
                  setFormData({ ...formData, harga: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-navy mb-2">
                Stok
              </label>
              <input
                type="number"
                className="w-full border p-3 rounded-lg"
                value={formData.stok}
                onChange={(e) =>
                  setFormData({ ...formData, stok: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-navy mb-2">
              Deskripsi
            </label>
            <textarea
              className="w-full border p-3 rounded-lg"
              rows="3"
              value={formData.deskripsi}
              onChange={(e) =>
                setFormData({ ...formData, deskripsi: e.target.value })
              }
            ></textarea>
          </div>

          {/* === INPUT DINAMIS === */}
          <div className="grid md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-dashed border-gray-300">
            <div className="col-span-2">
              <h3 className="font-bold text-brand-lime mb-2">Detail Katalog</h3>
              <p className="text-xs text-gray-400 mb-4">
                Pisahkan setiap item dengan tanda koma ( , ).
              </p>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Pilihan Bahan
              </label>
              <textarea
                className="w-full border p-2 rounded-lg text-sm"
                rows="3"
                placeholder="Contoh: Cotton 30s, Cotton 24s, Bamboo"
                value={formData.bahan}
                onChange={(e) =>
                  setFormData({ ...formData, bahan: e.target.value })
                }
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Pilihan Warna
              </label>
              <textarea
                className="w-full border p-2 rounded-lg text-sm"
                rows="3"
                placeholder="Contoh: Hitam, Putih, Merah Maroon, Navy"
                value={formData.warna}
                onChange={(e) =>
                  setFormData({ ...formData, warna: e.target.value })
                }
              ></textarea>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Daftar Keunggulan
              </label>
              <textarea
                className="w-full border p-2 rounded-lg text-sm"
                rows="2"
                placeholder="Contoh: Bahan adem, Jahitan rapi, Garansi 100%"
                value={formData.keunggulan}
                onChange={(e) =>
                  setFormData({ ...formData, keunggulan: e.target.value })
                }
              ></textarea>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-navy mb-2">
              Foto Produk
            </label>
            {preview && (
              <img
                src={preview}
                className="w-24 h-24 object-cover rounded-lg mb-2 border"
              />
            )}
            <input
              type="file"
              onChange={(e) => {
                setFile(e.target.files[0]);
                if (e.target.files[0])
                  setPreview(URL.createObjectURL(e.target.files[0]));
              }}
              className="w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-lime text-brand-navy font-bold py-3 rounded-lg hover:bg-lime-500 transition"
          >
            {loading ? "Menyimpan..." : "Simpan Produk"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminProductForm;
