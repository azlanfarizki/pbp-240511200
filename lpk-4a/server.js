const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Tangani payload JSON yang tidak valid agar tetap mengembalikan respons JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  next(err);
});

// Data in-memory
let items = [
  { id: 1, nama: "Laptop", harga: 8000000 },
  { id: 2, nama: "Mouse", harga: 150000 }
];

let nextId = 3;

// GET semua
app.get("/api/items", (req, res) => {
  res.json({ sukses: true, data: items });
});

// GET by id
app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
  }
  res.json({ sukses: true, data: item });
});

// POST
app.post("/api/items", (req, res) => {
  const { nama, harga } = req.body || {};
  if (!nama || (typeof nama === "string" && !nama.trim()) || harga === undefined || harga === null || harga === "") {
    return res.status(400).json({ sukses: false, pesan: "nama dan harga wajib diisi" });
  }
  const hargaNum = Number(harga);
  if (Number.isNaN(hargaNum) || hargaNum < 0) {
    return res.status(400).json({ sukses: false, pesan: "harga harus berupa angka valid (>= 0)" });
  }
  const baru = { id: nextId++, nama: String(nama).trim(), harga: hargaNum };
  items.push(baru);
  res.status(201).json({ sukses: true, data: baru });
});

// PUT
app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
  }
  const { nama, harga } = req.body || {};
  if (nama !== undefined) {
    if (typeof nama !== "string" || !nama.trim()) {
      return res.status(400).json({ sukses: false, pesan: "nama tidak boleh kosong" });
    }
    item.nama = nama.trim();
  }
  if (harga !== undefined) {
    const hargaNum = Number(harga);
    if (harga === null || harga === "" || Number.isNaN(hargaNum) || hargaNum < 0) {
      return res.status(400).json({ sukses: false, pesan: "harga harus berupa angka valid (>= 0)" });
    }
    item.harga = hargaNum;
  }
  res.json({ sukses: true, data: item });
});

// DELETE
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = items.some(i => i.id === id);
  if (!exists) {
    return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
  }
  items = items.filter(i => i.id !== id);
  res.json({ sukses: true, pesan: "Item berhasil dihapus" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
