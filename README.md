# BreadLogic: Sistem Pendukung Keputusan Toko Roti UMKM

Aplikasi web untuk Tugas Soal 1. Satu kasus (toko roti UMKM) diselesaikan dengan empat metode:

| Metode | Kategori | Kegunaan |
|---|---|---|
| Korelasi & Regresi Linear | Pendukung keputusan | Pengaruh biaya promo terhadap penjualan |
| Exponential Smoothing | Model runtun waktu | Ramalan penjualan periode berikutnya |
| Simple Additive Weighting (SAW) | Pendukung keputusan | Peringkat prioritas restock produk |
| Iterative Dichotomiser 3 (ID3) | Pohon keputusan | Kondisi toko ramai atau sepi |

> Dataset di folder `data/` adalah **data ilustrasi**. Ganti dengan data riil bila diperlukan, atau unggah CSV langsung dari aplikasi.

## Teknologi

- Backend: Python 3.10+ dan Flask (seluruh perhitungan ada di sini)
- Frontend: React 18 dan Vite
- Data: berkas CSV

## Struktur Folder

```
breadlogic/
├── README.md
├── data/                       # dataset CSV
│   ├── penjualan_promo.csv     # bulan, biaya promo, penjualan
│   ├── produk_saw.csv          # produk, penjualan, margin, sisa stok
│   └── kondisi_toko_id3.csv    # Hari, Cuaca, Promo, Ramai
├── backend/
│   ├── app.py                  # API Flask
│   ├── requirements.txt
│   └── methods/
│       ├── regression.py       # korelasi dan regresi
│       ├── smoothing.py        # exponential smoothing
│       ├── saw.py              # simple additive weighting
│       └── id3.py              # pohon keputusan ID3
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx, App.jsx, api.js, styles.css
        └── components/         # Panel, Regresi, Smoothing, Saw, Id3
```

## Cara Menjalankan

Prasyarat: Python 3.10+ dan Node.js 18+.

**1. Backend (terminal pertama)**

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

API berjalan di `http://127.0.0.1:5000`.

**2. Frontend (terminal kedua)**

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. Permintaan `/api` otomatis diteruskan ke Flask.

**Mode produksi (satu server):** jalankan `npm run build` di folder `frontend`, lalu `python app.py` di folder `backend`. Flask akan menyajikan hasil build di `http://127.0.0.1:5000`.

## Endpoint API

| Method | Path | Isi permintaan |
|---|---|---|
| GET | `/api/datasets` | (tanpa) membaca isi CSV di `data/` |
| POST | `/api/regresi` | `x`, `y`, `prediksi` |
| POST | `/api/smoothing` | `data`, `alpha` |
| POST | `/api/saw` | `items`, `bobot` |
| POST | `/api/id3` | `header`, `rows`, `kasus` |

## Hasil dengan Data Contoh

- Regresi: r = 0,9983; Y = 90,84 + 30,55X; prediksi promo 4 juta = 213,04 unit
- Exponential Smoothing (α = 0,7): MAPE 6,85%; ramalan periode 13 = 198,68
- SAW: peringkat 1 Roti Tawar (V = 0,7686)
- ID3: akar Promo (gain 0,4764); kasus Weekend, Hujan, tanpa promo diprediksi Tidak ramai

## Hosting ke GitHub

```bash
git init
git add .
git commit -m "BreadLogic: SPK toko roti UMKM"
git branch -M main
git remote add origin https://github.com/<username>/breadlogic.git
git push -u origin main
```
