const express = require("express");
const cors = require("cors");
const path = require("path"); // Tambahan agar path folder lebih aman
require("dotenv").config();

// Load koneksi database agar langsung tersambung saat start
require("./config/db");

// Import Routes (Pastikan path ini ./routes/api)
const apiRoutes = require("./routes/api");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Agar folder uploads bisa diakses browser (untuk lihat gambar bukti)
// Menggunakan path.join(__dirname) agar lebih stabil
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routing API
app.use("/api", apiRoutes);

// Jalankan Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server Ourpeers jalan di Port ${PORT}`);
});
