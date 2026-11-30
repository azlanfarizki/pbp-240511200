# LKP 4B — Integrasi API Express dengan MongoDB Atlas

**Mata Kuliah:** Pemrograman Berbasis Platform (Pertemuan 7)  
**Topik:** Integrasi Database (MongoDB & Mongoose)  
**Tujuan:** Mengintegrasikan server Express.js dengan database MongoDB menggunakan ODM Mongoose agar data tersimpan secara persisten.

---

## Struktur Folder

```text
lpk-4b/
├── .env                  # JANGAN di-commit ke Git!
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── server.js
├── models/
│   └── Item.js
├── routes/
│   └── items.js
└── screenshots/
    ├── 1-post-item.png
    ├── 2-get-all.png
    ├── 3-get-by-id.png
    ├── 4-put-item.png
    ├── 5-delete-item.png
    └── 6-mongodb-atlas.png
```

---

## Langkah 1 — Setup MongoDB Atlas

1. Daftar / login di [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Buat cluster **Free Tier (M0)**.
3. Pada menu **Database Access**, buat database user & password.
4. Pada menu **Network Access**, whitelist IP `0.0.0.0/0` (untuk development).
5. Klik **Connect → Drivers**, lalu salin connection string:
   ```text
   mongodb+srv://<user>:<pass>@cluster.mongodb.net/pbp_db
   ```

---

## Langkah 2 — Instalasi & Konfigurasi

1. Masuk ke folder `lpk-4b`:
   ```bash
   cd lpk-4b
   ```
2. Install dependencies (`express`, `mongoose`, `dotenv`, dan `nodemon`):
   ```bash
   npm install
   ```
3. Buka file `.env` dan isi dengan connection string MongoDB Atlas Anda:
   ```env
   MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/pbp_db
   PORT=3000
   ```
   > **Penting:** File `.env` sudah didaftarkan di `.gitignore` agar kredensial database tidak ikut ter-commit ke GitHub.

4. Jalankan server:
   ```bash
   npm run dev
   ```
   Jika berhasil, terminal akan menampilkan:
   ```text
   ✅ MongoDB terhubung
   🚀 Server: http://localhost:3000
   ```

---

## Schema & Model (`models/Item.js`)

| Field | Tipe | Aturan Validasi | Default |
| :--- | :--- | :--- | :--- |
| `nama` | `String` | Wajib diisi (`"Nama wajib diisi"`) | — |
| `harga` | `Number` | Wajib diisi, minimal `0` (`"Harga tidak boleh negatif"`) | — |
| `kategori` | `String` | Opsional | `"umum"` |
| `createdAt` | `Date` | Otomatis dari opsi `{ timestamps: true }` | Waktu dibuat |
| `updatedAt` | `Date` | Otomatis dari opsi `{ timestamps: true }` | Waktu diubah |

---

## Dokumentasi Endpoint API

**Base URL:** `http://localhost:3000`

| Method | Endpoint | Fungsi | Status Sukses |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/items` | Mengambil semua item (urut terbaru) | `200 OK` |
| `GET` | `/api/items/:id` | Mengambil 1 item berdasarkan `_id` MongoDB | `200 OK` |
| `POST` | `/api/items` | Menambah item baru ke MongoDB | `201 Created` |
| `PUT` | `/api/items/:id` | Memperbarui item berdasarkan `_id` | `200 OK` |
| `DELETE` | `/api/items/:id` | Menghapus item berdasarkan `_id` | `200 OK` |

### 1. GET `/api/items` — Ambil Semua Item

- **Response `200 OK`:**
  ```json
  {
    "sukses": true,
    "jumlah": 1,
    "data": [
      {
        "_id": "66501234abcd5678ef901234",
        "nama": "Laptop",
        "harga": 8000000,
        "kategori": "umum",
        "createdAt": "2026-11-30T05:00:00.000Z",
        "updatedAt": "2026-11-30T05:00:00.000Z",
        "__v": 0
      }
    ]
  }
  ```
- **Response `500 Internal Server Error`:**
  ```json
  {
    "sukses": false,
    "pesan": "<pesan error server>"
  }
  ```

### 2. GET `/api/items/:id` — Ambil Item Berdasarkan `_id`

- **Response `200 OK`:**
  ```json
  {
    "sukses": true,
    "data": {
      "_id": "66501234abcd5678ef901234",
      "nama": "Laptop",
      "harga": 8000000,
      "kategori": "umum",
      "createdAt": "2026-11-30T05:00:00.000Z",
      "updatedAt": "2026-11-30T05:00:00.000Z",
      "__v": 0
    }
  }
  ```
- **Response `404 Not Found`:**
  ```json
  { "sukses": false, "pesan": "Tidak ditemukan" }
  ```
- **Response `400 Bad Request` (format ObjectId salah):**
  ```json
  { "sukses": false, "pesan": "ID tidak valid" }
  ```

### 3. POST `/api/items` — Tambah Item Baru

- **Header:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "nama": "Laptop",
    "harga": 8000000,
    "kategori": "elektronik"
  }
  ```
- **Response `201 Created`:**
  ```json
  {
    "sukses": true,
    "data": {
      "_id": "66501234abcd5678ef901234",
      "nama": "Laptop",
      "harga": 8000000,
      "kategori": "elektronik",
      "createdAt": "2026-11-30T05:00:00.000Z",
      "updatedAt": "2026-11-30T05:00:00.000Z",
      "__v": 0
    }
  }
  ```
- **Response `400 Bad Request` (gagal validasi Mongoose, mis. `nama` kosong atau `harga < 0`):**
  ```json
  {
    "sukses": false,
    "pesan": "Item validation failed: ..."
  }
  ```

### 4. PUT `/api/items/:id` — Update Item

- **Header:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "harga": 7500000
  }
  ```
- **Response `200 OK`:** mengembalikan dokumen terbaru (`{ new: true, runValidators: true }`).
- **Response `404 Not Found`:** `{ "sukses": false, "pesan": "Tidak ditemukan" }`
- **Response `400 Bad Request`:** `{ "sukses": false, "pesan": "<pesan validasi/cast error>" }`

### 5. DELETE `/api/items/:id` — Hapus Item

- **Response `200 OK`:**
  ```json
  { "sukses": true, "pesan": "Berhasil dihapus" }
  ```
- **Response `404 Not Found`:**
  ```json
  { "sukses": false, "pesan": "Tidak ditemukan" }
  ```
- **Response `400 Bad Request`:**
  ```json
  { "sukses": false, "pesan": "ID tidak valid" }
  ```

---

## Panduan Pengujian (Postman)

Urutan pengujian sesuai Langkah 7 modul:

1. `POST /api/items` (buat item `Laptop`) — salin nilai `_id` hasil response.
2. `GET /api/items` — pastikan `jumlah` dan `data` tampil, serta terdapat `_id`, `createdAt`, dan `updatedAt`.
3. `GET /api/items/:id` — gunakan `_id` dari hasil POST.
4. `PUT /api/items/:id` — ubah harga item menjadi `7500000`.
5. **Uji Persistensi:** Restart server (`rs` di nodemon atau `Ctrl+C` lalu `npm run dev`), panggil `GET /api/items` lagi dan pastikan data tetap ada.
6. Buka **MongoDB Atlas → Data Explorer / Browse Collections** untuk memastikan dokumen tersimpan pada collection `items` di database `pbp_db`.
7. `DELETE /api/items/:id` — hapus item berdasarkan `_id`.

---

## Hasil Pengujian (Screenshot Postman & MongoDB Atlas)

1. **POST tambah item (`POST /api/items`)**  
   ![POST item](./screenshots/1-post-item.png)
2. **GET semua items (`GET /api/items`)**  
   ![GET semua](./screenshots/2-get-all.png)
3. **GET item by `_id` (`GET /api/items/:id`)**  
   ![GET by id](./screenshots/3-get-by-id.png)
4. **PUT update item (`PUT /api/items/:id`)**  
   ![PUT item](./screenshots/4-put-item.png)
5. **DELETE item (`DELETE /api/items/:id`)**  
   ![DELETE item](./screenshots/5-delete-item.png)
6. **MongoDB Atlas (`Cluster0 > pbp_db > items`)**  
   ![MongoDB Atlas](./screenshots/6-mongodb-atlas.png)

---

## Checklist Luaran & Pengumpulan (Modul LKP 4B)

- [x] Project Express + Mongoose (`package.json`, `server.js`, `models/Item.js`, `routes/items.js`, `.gitignore`, `.env`)
- [x] Dokumentasi (`README.md`)
- [x] Koneksi MongoDB Atlas via `.env` dan `npm run dev` (`✅ MongoDB terhubung`)
- [x] 5 screenshot pengujian Postman + 1 screenshot MongoDB Atlas (`screenshots/`)
- [ ] Pastikan `.env` **tidak** ter-stage, lalu commit & push ke GitHub:
  ```bash
  git status
  git add lpk-4b/
  git commit -m "LKP 4B: Integrasi REST API Express dengan MongoDB Atlas"
  git push
  ```
