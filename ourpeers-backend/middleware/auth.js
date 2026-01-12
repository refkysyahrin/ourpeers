const checkApiKey = (req, res, next) => {
  const key = req.headers["x-api-key"];
  // Cek apakah kunci yang dikirim Frontend sama dengan di .env
  if (!key || key !== process.env.API_SECRET) {
    return res.status(403).json({ message: "Akses Ditolak! API Key Salah." });
  }
  next();
};

module.exports = checkApiKey;
