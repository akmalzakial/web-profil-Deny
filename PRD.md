# Website Profil Anggota DPRD

Versi: 1.0

---

# 1. Pendahuluan

## 1.1 Tujuan

Dokumen Software Requirements Specification (SRS) ini bertujuan untuk mendefinisikan kebutuhan fungsional dan non-fungsional dari Website Profil Anggota DPRD yang akan dikembangkan menggunakan Laravel, React, dan Tailwind CSS.

Website ini berfungsi sebagai media informasi publik, publikasi kegiatan anggota DPRD, penyampaian program kerja, dokumentasi kegiatan, serta sarana penyampaian aspirasi masyarakat.

---

## 1.2 Ruang Lingkup

Sistem yang akan dibangun meliputi:

* Website publik profil anggota DPRD
* Dashboard administrasi
* Manajemen berita
* Manajemen galeri
* Manajemen program kerja
* Manajemen profil
* Manajemen aspirasi masyarakat
* Manajemen dokumen publik
* Manajemen agenda kegiatan

---

## 1.3 Definisi

| Istilah       | Definisi                             |
| ------------- | ------------------------------------ |
| Admin         | Pengelola website                    |
| Visitor       | Pengunjung website                   |
| Aspirasi      | Masukan dari masyarakat              |
| Program Kerja | Program yang dijalankan anggota DPRD |
| Berita        | Publikasi kegiatan dan informasi     |

---

# 2. Deskripsi Umum

## 2.1 Perspektif Produk

Website merupakan sistem informasi berbasis web yang terdiri dari:

### Frontend

Digunakan oleh masyarakat untuk melihat informasi.

### Backend

Digunakan admin untuk mengelola konten website.

---

## 2.2 Karakteristik Pengguna

### Administrator

Hak akses:

* Login
* Mengelola profil
* Mengelola berita
* Mengelola galeri
* Mengelola program kerja
* Mengelola agenda
* Mengelola dokumen
* Melihat aspirasi masyarakat

### Pengunjung

Hak akses:

* Melihat informasi
* Mengirim aspirasi
* Menghubungi anggota dewan

---

# 3. Kebutuhan Fungsional

## FR-01 Login Administrator

### Deskripsi

Admin dapat masuk ke sistem menggunakan email dan password.

### Input

* Email
* Password

### Output

Dashboard admin.

---

## FR-02 Kelola Profil

Admin dapat:

* Menambah profil
* Mengubah profil
* Menghapus profil

Data yang dikelola:

* Nama
* Foto
* Jabatan
* Partai
* Biodata
* Visi
* Misi

---

## FR-03 Kelola Riwayat Pendidikan

Admin dapat:

* Menambah pendidikan
* Mengubah pendidikan
* Menghapus pendidikan

Data:

* Nama Institusi
* Jenjang
* Tahun Masuk
* Tahun Lulus

---

## FR-04 Kelola Riwayat Organisasi

Admin dapat mengelola data organisasi.

Data:

* Nama Organisasi
* Jabatan
* Tahun

---

## FR-05 Kelola Karir Politik

Admin dapat mengelola riwayat politik.

Data:

* Jabatan
* Instansi
* Periode

---

## FR-06 Kelola Banner

Admin dapat mengelola banner halaman utama.

Data:

* Gambar
* Judul
* Subtitle

---

## FR-07 Kelola Program Kerja

Admin dapat:

* Menambah program
* Mengubah program
* Menghapus program

Data:

* Judul
* Thumbnail
* Deskripsi

---

## FR-08 Kelola Berita

Admin dapat:

* Membuat berita
* Mengedit berita
* Menghapus berita
* Publish berita

Data:

* Judul
* Slug
* Thumbnail
* Konten
* Status Publish

---

## FR-09 Lihat Berita

Pengunjung dapat:

* Melihat daftar berita
* Mencari berita
* Membaca detail berita

---

## FR-10 Kelola Galeri

Admin dapat:

* Menambah foto
* Menambah video
* Menghapus galeri

Data:

* Judul
* File
* Deskripsi

---

## FR-11 Lihat Galeri

Pengunjung dapat:

* Melihat foto
* Melihat video

---

## FR-12 Kelola Agenda

Admin dapat:

* Menambah agenda
* Mengedit agenda
* Menghapus agenda

Data:

* Nama Kegiatan
* Lokasi
* Tanggal
* Deskripsi

---

## FR-13 Lihat Agenda

Pengunjung dapat melihat agenda kegiatan.

---

## FR-14 Kelola Dokumen

Admin dapat mengunggah dokumen.

Data:

* Nama Dokumen
* Kategori
* File PDF

---

## FR-15 Download Dokumen

Pengunjung dapat mengunduh dokumen publik.

---

## FR-16 Kirim Aspirasi

Pengunjung dapat mengirim aspirasi.

Input:

* Nama
* Email
* Nomor WhatsApp
* Judul
* Isi Aspirasi

Output:

* Pesan berhasil dikirim

---

## FR-17 Kelola Aspirasi

Admin dapat:

* Melihat aspirasi
* Mengubah status aspirasi

Status:

* Baru
* Diproses
* Selesai

---

## FR-18 Kelola Kontak

Admin dapat mengubah:

* Nomor WhatsApp
* Email
* Alamat
* Google Maps

---

## FR-19 Kelola Media Sosial

Admin dapat mengelola:

* Facebook
* Instagram
* TikTok
* YouTube
* X (Twitter)

---

## FR-20 Dashboard Statistik

Dashboard menampilkan:

* Total Berita
* Total Galeri
* Total Program
* Total Aspirasi
* Grafik aktivitas website

---

# 4. Kebutuhan Non-Fungsional

## NFR-01 Performance

* Waktu loading halaman maksimal 3 detik.
* Mendukung minimal 100 pengunjung aktif bersamaan.

---

## NFR-02 Security

* Password menggunakan hashing bcrypt.
* CSRF Protection.
* Validation seluruh form.
* Authentication Middleware.

---

## NFR-03 Availability

* Website dapat diakses 24/7.
* Uptime minimal 99%.

---

## NFR-04 Compatibility

Mendukung:

* Chrome
* Edge
* Firefox
* Safari

---

## NFR-05 Responsiveness

Tampilan harus optimal pada:

* Mobile
* Tablet
* Laptop
* Desktop

---

## NFR-06 Maintainability

Kode harus:

* Modular
* Menggunakan Repository Pattern
* Mengikuti PSR Standards

---

# 5. Kebutuhan Antarmuka

## Frontend

Menu:

* Home
* Profil
* Program Kerja
* Berita
* Galeri
* Agenda
* Dokumen
* Aspirasi
* Kontak

---

## Dashboard Admin

Sidebar:

* Dashboard
* Profil
* Pendidikan
* Organisasi
* Karir Politik
* Banner
* Program Kerja
* Berita
* Galeri
* Agenda
* Dokumen
* Aspirasi
* Kontak
* Pengaturan

---

# 6. Struktur Database

## users

* id
* name
* email
* password

## profiles

* id
* name
* photo
* position
* party
* biography
* vision
* mission

## educations

* id
* profile_id
* institution
* level
* year_start
* year_end

## organizations

* id
* profile_id
* organization_name
* position
* year

## political_careers

* id
* profile_id
* position
* institution
* period

## programs

* id
* title
* thumbnail
* description

## news

* id
* title
* slug
* thumbnail
* content
* status

## galleries

* id
* title
* type
* file
* description

## agendas

* id
* title
* location
* date
* description

## documents

* id
* title
* category
* file

## aspirations

* id
* name
* email
* phone
* title
* message
* status

## contacts

* id
* phone
* email
* address
* maps_embed

## settings

* id
* key
* value

---

# 7. Teknologi Implementasi

Backend:

* Laravel 12

Frontend:

* React
* Inertia.js
* Tailwind CSS

Authentication:

* Laravel Breeze React

Database:

* MySQL

Deployment:

* VPS Linux
* Nginx
* SSL HTTPS

---

# 8. Kriteria Keberhasilan

Sistem dianggap berhasil apabila:

1. Seluruh fitur CRUD berjalan normal.
2. Website responsif di semua perangkat.
3. Aspirasi tersimpan ke database.
4. Berita dan galeri dapat dipublikasikan.
5. Admin dapat mengelola seluruh konten.
6. Website dapat diakses publik tanpa kendala.
7. Loading halaman berada di bawah 3 detik.
