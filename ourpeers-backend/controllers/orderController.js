// PERBAIKAN: Menggunakan '../' untuk mundur ke folder config
const db = require("../config/db");

// A. BUAT PESANAN BARU
exports.createOrder = (req, res) => {
  const { user_id, items, alamat, kurir } = req.body;
  const ONGKIR_FLAT = 15000;
  const orderId = `INV-${Date.now()}`;

  // 1. Hitung Total
  let totalBelanja = 0;
  // Cek apakah items ada dan berbentuk array
  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ message: "Item tidak valid" });
  }

  items.forEach((item) => (totalBelanja += item.harga * item.qty));
  const grandTotal = totalBelanja + ONGKIR_FLAT;

  // 2. Masukkan ke Tabel Orders
  const sqlOrder = `INSERT INTO orders (id, user_id, total_belanja, biaya_ongkir, grand_total, status, alamat_pengiriman, kurir_pengiriman) VALUES (?, ?, ?, ?, ?, 'menunggu_bayar', ?, ?)`;

  db.query(
    sqlOrder,
    [orderId, user_id, totalBelanja, ONGKIR_FLAT, grandTotal, alamat, kurir],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }

      // 3. Masukkan Item & KURANGI STOK
      items.forEach((item) => {
        // Masukkan ke order_items
        db.query(
          `INSERT INTO order_items (order_id, product_id, qty, harga_satuan, subtotal) VALUES (?, ?, ?, ?, ?)`,
          [orderId, item.id, item.qty, item.harga, item.harga * item.qty]
        );

        // Kurangi Stok
        db.query(`UPDATE products SET stok = stok - ? WHERE id = ?`, [
          item.qty,
          item.id,
        ]);
      });

      res.json({ message: "Order Berhasil", orderId, grandTotal });
    }
  );
};

// B. UPLOAD BUKTI TRANSFER
exports.uploadBukti = (req, res) => {
  const orderId = req.body.order_id;
  const filename = req.file ? req.file.filename : null;

  if (!filename) {
    return res
      .status(400)
      .json({ message: "File tidak ditemukan atau gagal upload" });
  }

  // Update status order
  const sql = `UPDATE orders SET bukti_transfer = ?, status = 'menunggu_konfirmasi' WHERE id = ?`;

  db.query(sql, [filename, orderId], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Bukti terupload. Admin akan segera memproses." });
  });
};

// ... kode createOrder dan uploadBukti yang lama biarkan saja ...

// TAMBAHAN ADMIN: Ambil Semua Order
exports.getAllOrders = (req, res) => {
  const sql = `SELECT * FROM orders ORDER BY created_at DESC`; // Pastikan ada kolom created_at atau urutkan by id
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// TAMBAHAN ADMIN: Update Status Order
exports.updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // status: 'diproses', 'dikirim', 'selesai'

  db.query(
    "UPDATE orders SET status = ? WHERE id = ?",
    [status, id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Status order diperbarui" });
    }
  );
};

// ... kode lainnya ...

// 4. Ambil Detail Order berdasarkan ID (Untuk Cek Status)
exports.getOrderById = (req, res) => {
  const { id } = req.params;

  // Kita ambil data order
  const sql = "SELECT * FROM orders WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error Get Order:", err);
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Pesanan tidak ditemukan" });
    }

    // Kirim data pesanan yang ditemukan
    res.json(result[0]);
  });
};
