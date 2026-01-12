const db = require("../config/db");

// 1. Ambil Semua Produk
exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products ORDER BY id DESC", (err, results) => {
    if (err) {
      console.error("Error Get Products:", err);
      return res.status(500).json(err);
    }
    res.json(results);
  });
};

// 2. Ambil 1 Produk (Detail)
exports.getProductById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM products WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("Error Get Product By ID:", err);
      return res.status(500).json(err);
    }
    if (result.length === 0)
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.json(result[0]);
  });
};

// 3. Tambah Produk Baru (UPDATE)
exports.addProduct = (req, res) => {
  // Ambil data baru: bahan, warna, keunggulan
  const { nama, harga, stok, deskripsi, bahan, warna, keunggulan } = req.body;
  const gambar = req.file ? req.file.filename : null;

  // Query INSERT diperbarui
  const sql =
    "INSERT INTO products (nama_produk, harga, stok, deskripsi, bahan, warna, keunggulan, gambar_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

  const hargaInt = parseInt(String(harga).replace(/[^0-9]/g, "")) || 0;
  const stokInt = parseInt(String(stok).replace(/[^0-9]/g, "")) || 0;

  db.query(
    sql,
    [nama, hargaInt, stokInt, deskripsi, bahan, warna, keunggulan, gambar],
    (err, result) => {
      if (err) {
        console.error("Error Add Product:", err);
        return res
          .status(500)
          .json({ message: "Gagal menambah produk", error: err.sqlMessage });
      }
      res.json({ message: "Produk berhasil ditambah", id: result.insertId });
    }
  );
};

// 4. Update Produk (UPDATE)
exports.updateProduct = (req, res) => {
  const { id } = req.params;
  // Ambil data baru
  const { nama, harga, stok, deskripsi, bahan, warna, keunggulan } = req.body;

  const hargaInt = parseInt(String(harga).replace(/[^0-9]/g, "")) || 0;
  const stokInt = parseInt(String(stok).replace(/[^0-9]/g, "")) || 0;

  let sql;
  let params;

  if (req.file) {
    // Jika update gambar
    sql =
      "UPDATE products SET nama_produk=?, harga=?, stok=?, deskripsi=?, bahan=?, warna=?, keunggulan=?, gambar_url=? WHERE id=?";
    params = [
      nama,
      hargaInt,
      stokInt,
      deskripsi,
      bahan,
      warna,
      keunggulan,
      req.file.filename,
      id,
    ];
  } else {
    // Jika tidak update gambar
    sql =
      "UPDATE products SET nama_produk=?, harga=?, stok=?, deskripsi=?, bahan=?, warna=?, keunggulan=? WHERE id=?";
    params = [nama, hargaInt, stokInt, deskripsi, bahan, warna, keunggulan, id];
  }

  db.query(sql, params, (err, result) => {
    if (err) {
      console.error("❌ SQL Error:", err);
      return res
        .status(500)
        .json({ message: "Gagal update database", error: err.sqlMessage });
    }
    res.json({ message: "Produk berhasil diupdate" });
  });
};
// 5. Hapus Produk
exports.deleteProduct = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM products WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("Error Delete Product:", err);
      return res.status(500).json(err);
    }
    res.json({ message: "Produk berhasil dihapus" });
  });
};
