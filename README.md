# Kayana Souvenir — Landing Page

Landing page single-page statis (HTML + CSS + JS vanilla, tanpa build step) untuk jualan souvenir custom dengan closing via WhatsApp. Dibangun dari PRD "Landing Page Souvenir v1.0".

## Struktur

```
souvenir/
├── index.html          # seluruh markup halaman
├── styles/
│   ├── tokens.css      # warna, font, spacing (ubah brand di sini)
│   └── main.css        # styling komponen
├── js/
│   └── main.js         # nomor WA, daftar produk, filter, lightbox, FAQ
├── assets/img/         # foto produk + hero (di-generate via fal.ai)
└── gen_assets.py       # script regenerate gambar (butuh FAL_KEY)
```

## Cara edit (tanpa ngoding banyak)

| Mau ubah | Edit di |
|----------|---------|
| Nomor WhatsApp | `js/main.js` -> `CONFIG.waNumber` (format `62...`, tanpa `+`) |
| Pesan WA otomatis | `js/main.js` -> `CONFIG.waBaseMessage` |
| Daftar/harga produk | `js/main.js` -> array `PRODUCTS` |
| Warna brand | `styles/tokens.css` -> `--color-accent` dst |
| Teks hero, keunggulan, testimoni, FAQ | `index.html` |
| Foto produk | ganti file di `assets/img/` (nama sama, rasio 1:1) |

## Jalankan lokal

```bash
python3 -m http.server 4399
# buka http://localhost:4399
```

## Deploy (gratis)

Drag folder ini ke Netlify Drop (app.netlify.com/drop) atau `vercel deploy`. Tidak perlu konfigurasi build.

## Catatan PRD

- P0 lengkap: hero+CTA, galeri 8 produk (harga "mulai dari"), tombol WA floating, pesan WA pre-filled per produk, mobile responsive, kontak jelas.
- P1: testimoni, keunggulan, FAQ accordion, filter kategori.
- Sebelum live, isi Open Question PRD: nomor WA asli (OQ1), produk & kategori asli (OQ2), kebijakan harga (OQ3). Pasang tracking GA4 (R11) untuk ukur click-to-WA.

## Produksi (opsional, untuk skor PageSpeed lebih tinggi)

- Self-host font Plus Jakarta Sans (sekarang via Google Fonts CDN).
- Konversi gambar ke WebP/AVIF dan resize sesuai ukuran tampil.
