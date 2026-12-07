# LayarKit — Website Etalase

Website satu halaman untuk menjual UI kit Figma dan menerima request desain UI custom.
Dibuat dengan HTML, CSS, dan JavaScript biasa: tidak perlu install apa pun, tidak perlu "build",
tidak ada backend. Semua order dan request masuk ke WhatsApp **0859-7462-6340**.

## Isi folder

```
LayarKit/
├── index.html        ← isi halaman (teks, harga, gambar, form request)
├── style.css         ← tampilan & warna
├── script.js         ← NOMOR WHATSAPP, isi pesan, link sosmed, efek 3D & scroll
├── 404.html          ← halaman "tidak ditemukan" (dipakai otomatis oleh Vercel/Netlify/hosting)
├── vercel.json       ← pengaturan Vercel (alamat rapi, cache gambar, header keamanan)
├── robots.txt        ← izin untuk mesin pencari (Google)
├── .gitignore        ← file yang tidak ikut ke GitHub
├── .vscode/          ← pengaturan VS Code (rekomendasi ekstensi Live Server)
├── README.md         ← panduan ini
└── assets/
    ├── logo.svg               ← logo lengkap (ikon + tulisan LayarKit)
    ├── logo-mark.svg          ← ikon logo saja
    ├── favicon.svg            ← ikon tab browser (sama dengan logo-mark)
    ├── apple-touch-icon.png   ← ikon saat disimpan di layar HP
    ├── og-image.png           ← gambar saat link dibagikan (1200×630)
    └── img/                   ← gambar produk (masih placeholder)
```

## Logo

Logo LayarKit: layar HP gelap berisi huruf **L** bergradasi kuning-oranye dengan kilau putih,
dan lapisan oranye di belakangnya (melambangkan "kit"/lapisan desain). Tulisan "Layar" hitam,
"Kit" cokelat-amber.

- `assets/logo.svg` — untuk footer, dokumen, atau media sosial (bisa diperbesar tanpa pecah).
- `assets/logo-mark.svg` — ikon saja; cocok untuk foto profil Instagram/WhatsApp Business.
  Untuk foto profil berformat PNG, buka file SVG di browser lalu screenshot, atau pakai
  `assets/apple-touch-icon.png` (180×180).
- Warna logo: hitam `#1F1D1B`, kuning `#FCD34D`, oranye `#FB923C`, teks "Kit" `#B45309`.

**Melihat hasilnya di komputer:** klik dua kali `index.html` agar terbuka di Chrome/Edge.
Catatan: panel pratinjau di beberapa editor/aplikasi menampilkan file sebagai gambar diam tanpa
JavaScript, sehingga menu, demo HP, efek 3D, dan tombol tidak bisa dipencet di sana. Di browser
biasa dan setelah di-upload, semuanya berfungsi.

---

## 1. Nomor WhatsApp (sudah diisi: 0859-7462-6340)

Nomor disimpan di bagian paling atas `script.js`:

```js
const WHATSAPP = {
  nomor: "6285974626340",
  pesan: {
    order: "Halo LayarKit, saya mau order {produk}{harga}. Bagaimana cara pembayarannya?",
    kabari: "Halo LayarKit, tolong kabari saya saat {produk} sudah rilis ya.",
    tanya: "Halo LayarKit, saya mau tanya tentang UI kit.",
    request: "Halo LayarKit, saya mau request UI custom."
  }
};
```

- **Ganti nomor:** tulis dalam format internasional, tanpa `+`, tanpa `0` di depan, tanpa spasi.
  Contoh `0812-3456-7890` → `"6281234567890"`. Ganti juga `6285974626340` di `index.html`
  (Ctrl+H → Replace All), karena dipakai sebagai cadangan bila JavaScript mati, dan nomor yang
  tertulis `0859-7462-6340` di teks halaman.
- **Isi pesan** boleh diubah. `{produk}` dan `{harga}` diisi otomatis dari halaman.

Yang tersambung ke WhatsApp: tombol "Order via WhatsApp", tombol bulat di pojok kanan bawah,
"Kabari saya" di kartu segera hadir, form Request UI, link di FAQ, dan footer.

## 2. Form "Request UI" (desain sesuai kemauan pembeli)

Bagian **Request UI** berisi form: nama, jenis aplikasi, platform (HP/website/keduanya),
perkiraan jumlah layar, kapan dibutuhkan, gaya/warna, budget, cerita kebutuhan, dan link referensi.
Saat tombol **Kirim request via WhatsApp** ditekan, isi form disusun menjadi satu pesan rapi lalu
WhatsApp terbuka ke nomor Anda; pembeli tinggal menekan kirim. Data **tidak disimpan** di website.

- Pilihan "Jenis aplikasi" bisa ditambah/diubah di `index.html` (cari `rq-jenis`).
- Nama & "Ceritakan kebutuhanmu" wajib diisi; sisanya opsional.
- Kalimat pembuka pesan: `WHATSAPP.pesan.request` di `script.js`.

## 3. Link Instagram, TikTok, email

Di `script.js`, bagian `const LINKS`. Sekarang masih kosong (`""`), jadi **tidak ditampilkan** di
website. Begitu diisi, link otomatis muncul di footer. Contoh:

```js
const LINKS = {
  instagram: "https://instagram.com/layarkit",
  tiktok: "https://www.tiktok.com/@layarkit",
  email: "halo@layarkit.id"
};
```

## 4. Harga

Saat ini harga ANTRIIN UI Kit ditulis **"Tanya via WhatsApp"**. Untuk memasang harga, buka
`index.html`, cari `Tanya via WhatsApp` (ada **2 tempat**, ditandai komentar `HARGA (1 dari 2)` dan
`HARGA (2 dari 2)`), lalu ganti dengan mis. `Rp149.000`. Bila berisi angka, harga otomatis ikut
masuk ke pesan order WhatsApp.

## 5. Mengganti gambar preview

Semua gambar sekarang masih placeholder (bertuliskan "PLACEHOLDER") di `assets/img/`.

| File sekarang | Dipakai di | Ukuran disarankan |
|---|---|---|
| `antriin-dashboard.svg` | Preview dashboard admin | 1280×800 px (16:10) |
| `antriin-layar-1.svg` s/d `-3.svg` | Preview layar HP | 360×780 px (9:19,5) |
| `katalog-antriin.svg` | Sampul kartu katalog | 800×560 px |
| `katalog-kasir.svg`, `katalog-laundry.svg` | Kartu "Segera hadir" | 800×560 px |

Langkah:

1. Di Figma, pilih frame layar → panel kanan **Export** → pilih **PNG**, skala **2x** → Export.
2. Ubah ke **WebP** supaya ringan, mis. lewat [squoosh.app](https://squoosh.app) (gratis, di browser).
3. Simpan file di `assets/img/`, mis. `antriin-beranda.webp`.
4. Di `index.html`, cari `<img` yang ingin diganti, lalu ubah:
   - `src="assets/img/antriin-beranda.webp"`
   - untuk gambar galeri produk, ubah juga `href` pada `<a>` pembungkusnya (dipakai saat gambar diperbesar)
   - `width` dan `height` sesuai ukuran gambar asli
   - `alt="..."` → jelaskan isi gambar, dan **hapus tulisan "(gambar sementara)"**

Gambar Open Graph (`assets/og-image.png`) boleh diganti dengan desain sendiri, 1200×630 px, PNG/JPG.

## 6. Hal yang sebaiknya dicek / disesuaikan

- `[DOMAIN-ANDA]` di bagian `<head>` (Open Graph, tidak terlihat di halaman). Isi dengan alamat
  website setelah online, mis. `https://layarkit.netlify.app`, supaya logo & gambar muncul saat
  link dibagikan di WhatsApp/Facebook.
- FAQ **refund**: teksnya netral ("ketentuan refund dijelaskan saat order"). Sesuaikan bila Anda
  punya kebijakan pasti (cari komentar `SESUAIKAN` di `index.html`).
- Isi paket ("±15 layar aplikasi HP", dll.) sebaiknya dicocokkan dengan file Figma Anda.

## 7. Demo HP 3D & pita teks bergerak

- **Mockup HP 3D** di bagian atas berputar halus mengikuti scroll dan posisi kursor. Isinya demo
  yang bisa dipencet (Beranda → kategori → layanan → jadwal → nomor antrean, plus menu bawah).
  Saat kursor berada di atas HP, putarannya dikurangi supaya mudah dipencet.
  - Teks layar: `index.html` (cari `MOCKUP HP 3D`)
  - Daftar layanan & harga contoh: `script.js` (cari `SERVICES`) — hanya data contoh tampilan.
  - Kartu kecil yang melayang ("Format Figma", "Jadwal 13.00", "Antrean B-07"): cari `float-card`.
- **Pita teks besar** di bawah hero berjalan sendiri; makin cepat dan miring saat halaman di-scroll,
  dan arahnya ikut arah scroll. Teksnya bisa diubah di `index.html` (cari `PITA TEKS`).
- Semua gerakan mati otomatis bila pengguna mengaktifkan "kurangi gerakan" di perangkatnya.

---

## 8. Membuka & mengedit di VS Code

1. Buka VS Code → **File → Open Folder…** → pilih folder **`LayarKit`** → **Select Folder**.
   (Bila muncul pertanyaan "Do you trust the authors…", pilih **Yes, I trust the authors**.)
2. VS Code akan menawarkan ekstensi **Live Server** (pojok kanan bawah) → klik **Install**.
   Bila tidak muncul: tab Extensions (Ctrl+Shift+X) → cari "Live Server" (Ritwick Dey) → Install.
3. Klik kanan `index.html` → **Open with Live Server**. Website terbuka di
   `http://127.0.0.1:5500` dan otomatis ter-refresh setiap kali Anda menyimpan (Ctrl+S).
   Di sini semua tombol, demo HP, efek 3D, dan form bisa dicoba.

## 9. Online-kan di Vercel (gratis)

Vercel tidak perlu pengaturan build: website ini langsung jadi. Pilih salah satu cara.

### Cara A — lewat GitHub (disarankan, update otomatis)

1. Daftar/masuk **https://github.com** dan **https://vercel.com** (pilih "Continue with GitHub").
2. Di VS Code, buka tab **Source Control** (Ctrl+Shift+G) → klik **Publish to GitHub** →
   pilih **Publish to GitHub public repository** (atau private) → izinkan VS Code masuk ke GitHub.
   VS Code akan membuat repository dan mengunggah semua file.
3. Buka **https://vercel.com/new** → bagian **Import Git Repository** → pilih repository `LayarKit`
   → **Import**.
4. Di halaman pengaturan:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (biarkan)
   - **Build Command / Output Directory:** biarkan kosong
   → klik **Deploy**.
5. Setelah ±1 menit, website online di alamat seperti `https://layarkit.vercel.app`.
6. **Update website:** edit file di VS Code → simpan → di Source Control tulis pesan singkat →
   **Commit** → **Sync Changes**. Vercel otomatis memperbarui website dalam ±1 menit.

### Cara B — lewat Vercel CLI (butuh Node.js)

1. Install Node.js LTS dari **https://nodejs.org**.
2. Di VS Code buka **Terminal → New Terminal**, lalu jalankan `npx vercel` dan ikuti pertanyaannya
   (login, nama proyek, tekan Enter untuk pilihan bawaan).
3. Untuk versi final: `npx vercel --prod`.

### Setelah online

- Ganti `[DOMAIN-ANDA]` di `index.html` (bagian `<head>`, 2 tempat) dengan alamat Vercel Anda,
  mis. `layarkit.vercel.app`, lalu commit/deploy lagi. Ini membuat logo & gambar muncul saat link
  dibagikan di WhatsApp.
- Nama alamat bisa diganti: Vercel → proyek → **Settings → Domains**. Domain sendiri
  (mis. `layarkit.id`) juga bisa dipasang di sana.

## 10. Upload ke Netlify Drop (alternatif)

1. Buka **https://app.netlify.com/drop** dan masuk/daftar akun Netlify.
2. Seret (drag) **folder `LayarKit`** dari File Explorer ke kotak di halaman itu.
   Pastikan yang diseret adalah folder yang berisi `index.html` langsung di dalamnya.
3. Tunggu beberapa detik. Netlify memberi alamat seperti `https://nama-acak.netlify.app`.
4. Mengganti nama: **Site configuration → Change site name**.
5. Memperbarui website: buka situs di Netlify → tab **Deploys** → seret lagi folder `LayarKit`
   yang sudah diubah ke area "Drag and drop your site output folder here".

## 11. Upload ke hosting (folder `public_html`)

1. Masuk ke cPanel hosting Anda → **File Manager** → buka folder **`public_html`**.
2. Di komputer, buka folder `LayarKit`, pilih **isinya** (index.html, 404.html, robots.txt, style.css, script.js, folder assets),
   klik kanan → **Compress to ZIP**.
3. Di File Manager klik **Upload**, pilih file ZIP tadi.
4. Kembali ke `public_html`, klik kanan file ZIP → **Extract**. Hapus file ZIP setelah selesai.
5. Pastikan `index.html` berada **langsung** di `public_html` (bukan di `public_html/LayarKit/`),
   lalu buka domain Anda di browser.

Tips: bila tampilan belum berubah setelah upload ulang, tekan **Ctrl+F5**.

---

## Catatan teknis singkat

- Warna diatur lewat CSS variables di bagian atas `style.css` (`:root`).
  Latar putih (#FFFFFF), teks & tombol utama gelap (#1F1D1B), aksen hangat amber (#F59E0B untuk hiasan,
  #94570F untuk teks aksen). Website selalu tampil terang, juga di HP yang memakai mode gelap.
- Efek 3D dibuat dengan CSS (tanpa library), jadi ringan dan tidak butuh internet tambahan.
- Tanpa JavaScript halaman tetap bisa dibaca: menu tampil terbuka, tombol memakai `href` cadangan,
  gambar galeri terbuka sebagai file biasa, HP tampil miring diam dengan layar Beranda.
