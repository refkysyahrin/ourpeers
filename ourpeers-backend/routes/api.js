const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// === IMPORT CONTROLLERS ===
// Pastikan menggunakan '../' karena controller ada di folder sebelah (parent)
const productController = require("../controllers/productController");
const orderController = require("../controllers/orderController");

// === IMPORT MIDDLEWARE ===
const checkApiKey = require("../middleware/auth");

// === KONFIGURASI UPLOAD GAMBAR ===
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Pastikan folder 'uploads' sudah dibuat di root
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage: storage });

// ================= ROUTES =================

// === ROUTE PRODUK ===
router.get("/products", productController.getProducts);
router.get("/products/:id", productController.getProductById); // Baru: Ambil 1 produk
// Tambahkan upload.single('gambar') agar bisa upload foto
router.post("/products", upload.single("gambar"), productController.addProduct);
router.put(
  "/products/:id",
  upload.single("gambar"),
  productController.updateProduct
); // Baru: Edit
router.delete("/products/:id", productController.deleteProduct); // Baru: Hapus

// === ROUTE ORDER ===
router.post("/checkout", orderController.createOrder);

router.get("/orders/:id", orderController.getOrderById);
// ... route lain ...
router.get("/admin/orders", orderController.getAllOrders); // Baru: Admin list order
router.put("/admin/orders/:id", orderController.updateOrderStatus); // Baru: Update status

// POST: Upload Bukti Transfer (Protected & Upload File)
router.post(
  "/confirm-payment",
  checkApiKey,
  upload.single("bukti_img"),
  orderController.uploadBukti
);

module.exports = router;
