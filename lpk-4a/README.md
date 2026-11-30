# LKP 4A — RESTful API Sederhana dengan Express.js

**Mata Kuliah:** Pemrograman Berbasis Platform (Pertemuan 6)  
**Topik:** Back-End dengan Express.js  
**Tujuan:** Membangun RESTful API dengan endpoint CRUD lengkap (`GET`, `POST`, `PUT`, `DELETE`) menggunakan array _in-memory_.

---

## Struktur Folder

```text
lpk-4a/
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── server.js
└── screenshots/
    ├── 1-get-all.png
    ├── 2-get-by-id.png
    ├── 3-post-item.png
    ├── 4-put-item.png
    └── 5-delete-item.png
```

---

## Cara Instalasi & Menjalankan

1. Masuk ke folder `lpk-4a`:
   ```bash
   cd lpk-4a
   ```
2. Install dependency (`express` dan `nodemon`):
   ```bash
   npm install
   ```
3. Jalankan server dalam mode development (auto-reload dengan `nodemon`):
   ```bash
   npm run dev
   ```
   Atau jalankan dalam mode standar:
   ```bash
   npm start
   ```
4. Server berjalan di: `http://localhost:3000`

---

## Data Awal (In-Memory)

Saat server pertama kali dijalankan, array `items` berisi 2 data awal:

```json
[
  { "id": 1, "nama": "Laptop", "harga": 8000000 },
  { "id": 2, "nama": "Mouse", "harga": 150000 }
]
```

> Catatan: Karena data disimpan di memori (_in-memory array_), data akan kembali ke kondisi awal setiap kali server di-restart.

---

## Dokumentasi Endpoint API

**Base URL:** `http://localhost:3000`

| Method   | Endpoint         | Fungsi                                 | Status Sukses |
| :------- | :--------------- | :------------------------------------- | :------------ |
| `GET`    | `/api/items`     | Mengambil semua data item              | `200 OK`      |
| `GET`    | `/api/items/:id` | Mengambil 1 data item berdasarkan `id` | `200 OK`      |
| `POST`   | `/api/items`     | Menambahkan item baru                  | `201 Created` |
| `PUT`    | `/api/items/:id` | Memperbarui data item berdasarkan `id` | `200 OK`      |
| `DELETE` | `/api/items/:id` | Menghapus item berdasarkan `id`        | `200 OK`      |

### 1. GET `/api/items` — Ambil Semua Item

- **URL:** `http://localhost:3000/api/items`
- **Method:** `GET`
- **Response `200 OK`:**
  ```json
  {
    "sukses": true,
    "data": [
      { "id": 1, "nama": "Laptop", "harga": 8000000 },
      { "id": 2, "nama": "Mouse", "harga": 150000 }
    ]
  }
  ```

### 2. GET `/api/items/:id` — Ambil Item Berdasarkan ID

- **URL:** `http://localhost:3000/api/items/1`
- **Method:** `GET`
- **Response `200 OK`:**
  ```json
  {
    "sukses": true,
    "data": { "id": 1, "nama": "Laptop", "harga": 8000000 }
  }
  ```
- **Response `404 Not Found` (jika `id` tidak ada):**
  ```json
  {
    "sukses": false,
    "pesan": "Item tidak ditemukan"
  }
  ```

### 3. POST `/api/items` — Tambah Item Baru

- **URL:** `http://localhost:3000/api/items`
- **Method:** `POST`
- **Header:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "nama": "Keyboard",
    "harga": 300000
  }
  ```
- **Response `201 Created`:**
  ```json
  {
    "sukses": true,
    "data": { "id": 3, "nama": "Keyboard", "harga": 300000 }
  }
  ```
- **Response `400 Bad Request` (jika `nama` atau `harga` kosong/tidak valid):**
  ```json
  {
    "sukses": false,
    "pesan": "nama dan harga wajib diisi"
  }
  ```

### 4. PUT `/api/items/:id` — Update Data Item

- **URL:** `http://localhost:3000/api/items/1`
- **Method:** `PUT`
- **Header:** `Content-Type: application/json`
- **Request Body** (boleh kirim `nama`, `harga`, atau keduanya):
  ```json
  {
    "harga": 7500000
  }
  ```
- **Response `200 OK`:**
  ```json
  {
    "sukses": true,
    "data": { "id": 1, "nama": "Laptop", "harga": 7500000 }
  }
  ```
- **Response `404 Not Found`:**
  ```json
  {
    "sukses": false,
    "pesan": "Item tidak ditemukan"
  }
  ```

### 5. DELETE `/api/items/:id` — Hapus Item

- **URL:** `http://localhost:3000/api/items/2`
- **Method:** `DELETE`
- **Response `200 OK`:**
  ```json
  {
    "sukses": true,
    "pesan": "Item berhasil dihapus"
  }
  ```
- **Response `404 Not Found`:**
  ```json
  {
    "sukses": false,
    "pesan": "Item tidak ditemukan"
  }
  ```

---

## Daftar HTTP Status Code

| Code  | Makna                 | Keterangan Penggunaan                         |
| :---- | :-------------------- | :-------------------------------------------- |
| `200` | OK                    | Request `GET`, `PUT`, `DELETE` berhasil       |
| `201` | Created               | Request `POST` berhasil membuat data baru     |
| `400` | Bad Request           | Input tidak valid / field wajib kosong        |
| `404` | Not Found             | Item dengan `id` yang diminta tidak ditemukan |
| `500` | Internal Server Error | Terjadi kesalahan pada server                 |

---

## Panduan Pengujian (Postman / curl)

Skenario uji sesuai Langkah 4 modul:

1. `GET http://localhost:3000/api/items`
2. `GET http://localhost:3000/api/items/1`
3. `POST http://localhost:3000/api/items` dengan body `{ "nama": "Keyboard", "harga": 300000 }`
4. `PUT http://localhost:3000/api/items/1` dengan body `{ "harga": 7500000 }`
5. `DELETE http://localhost:3000/api/items/2`

Atau via `curl` (Bash):

```bash
# a. GET semua
curl http://localhost:3000/api/items

# b. GET by id
curl http://localhost:3000/api/items/1

# c. POST
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"nama":"Keyboard","harga":300000}'

# d. PUT
curl -X PUT http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"harga":7500000}'

# e. DELETE
curl -X DELETE http://localhost:3000/api/items/2
```

---

## Hasil Pengujian (Screenshot Postman)

1. **GET semua items (`GET /api/items`)**  
   ![GET semua](./screenshots/1-get-all.png)
2. **GET item by id (`GET /api/items/1`)**  
   ![GET by id](./screenshots/2-get-by-id.png)
3. **POST tambah item (`POST /api/items`)**  
   ![POST item](./screenshots/3-post-item.png)
4. **PUT update item (`PUT /api/items/1`)**  
   ![PUT item](./screenshots/4-put-item.png)
5. **DELETE item (`DELETE /api/items/2`)**  
   ![DELETE item](./screenshots/5-delete-item.png)

---

## Checklist Luaran & Pengumpulan (Modul LKP 4A)

- [x] Project Express (`package.json`, `server.js`, `.gitignore`)
- [x] Dokumentasi API (`README.md`)
- [x] Jalankan `npm install` dan `npm run dev`
- [x] 5 screenshot hasil pengujian di Postman (`screenshots/1-get-all.png` s.d. `5-delete-item.png`)
- [ ] Commit & push ke repository GitHub:
  ```bash
  git add lpk-4a/
  git commit -m "LKP 4A: REST API Express dengan CRUD in-memory"
  git push
  ```
