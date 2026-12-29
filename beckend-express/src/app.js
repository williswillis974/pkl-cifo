const express = require("express");
const app = express();
const PORT = 3000;
const assetRoutes = require("./routes/asset.routes");

// Logger middleware
app.use((req, res, next) => {
  const waktu = new Date().toISOString();
  console.log(`[${waktu}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server REST API Inventaris Sekolah aktif.");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server berjalan normal" });
});

app.use(assetRoutes);

// 404 untuk route yang tidak terdaftar
app.use((req, res) => {
  res.status(404).json({
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});