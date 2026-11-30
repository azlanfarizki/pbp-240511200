require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();
app.use(express.json());

// Tangani payload JSON yang tidak valid agar tetap mengembalikan respons JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  next(err);
});

app.use("/api/items", itemsRouter);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
      console.log("✅ MongoDB terhubung");
      app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));
    })
    .catch(err => {
      console.error("❌ Gagal koneksi MongoDB:", err.message);
      process.exit(1);
    });
}

module.exports = app;
