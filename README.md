# ACCESS+ | Inclusive Event Planner

**ACCESS+** adalah platform web informasi yang dirancang untuk membantu pengunjung, penyelenggara acara (*Event Organizer*), dan pengelola *venue* MICE (*Meetings, Incentives, Conferences, and Exhibitions*) dalam mengenali fasilitas aksesibilitas sebelum menghadiri atau merencanakan sebuah acara.

Proyek ini dikembangkan sebagai bagian dari tugas **Pemrograman Web Statis**.

---

## Fitur Utama

* **Hero Section & Navigasi Intuitif:** Pengenalan singkat mengenai platform beserta navigasi langsung (*smooth anchor links*) ke setiap bagian halaman.
* **Katalog Venue MICE:** Menampilkan daftar *venue* MICE terkemuka di area Jakarta dan Tangerang lengkap dengan lokasi serta tag fasilitas aksesibilitas yang tersedia (seperti *ramp* kursi roda, lift braille & suara, *guiding block*, toilet disabilitas, hingga parkir prioritas).
* **Accessibility Matcher (Antarmuka Pencarian):** Form simulasi filter kebutuhan aksesibilitas berdasarkan kata kunci lokasi dan pilihan fasilitas spesifik (jalur kursi roda, lift, pendampingan, tempat duduk prioritas, toilet aksesibel, dan area rendah kebisingan).
* **Tentang Kami & Kontribusi SDGs:** Penjelasan mengenai visi platform dalam mendukung Tujuan Pembangunan Berkelanjutan (*Sustainable Development Goals*), khususnya **SDG 10 (*Reduced Inequalities*)** dan **SDG 11 (*Sustainable Cities and Communities*)**, beserta manfaatnya bagi tiga pemangku kepentingan utama.
* **Kontak & Masukan:** Formulir interaktif bagi pengguna untuk mengirimkan pertanyaan, saran, atau pembaruan informasi aksesibilitas *venue*.

---

## Daftar Venue yang Tercakup

1. **The Kasablanka Hall** – Tebet, Jakarta Selatan
2. **Jakarta International Expo (JIExpo)** – Pademangan, Jakarta Utara
3. **Indonesia Convention Exhibition (ICE BSD)** – Tangerang, Banten
4. **The Ritz-Carlton Hotel** – SCBD, Jakarta Selatan
5. **Jakarta Convention Center (JCC)** – Senayan, Jakarta Pusat
6. **Hotel Indonesia Kempinski Jakarta** – Bundaran HI, Jakarta Pusat

---

## Teknologi yang Digunakan

* **HTML5:** Struktur semantik halaman web (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
* **CSS3:** Pengaturan tata letak responsif (*Grid* & *Flexbox*) melalui file eksternal `website.css`.
* **Google Fonts:** Menggunakan tipografi **Poppins** (`400`, `500`, `600`, `700`, `800`).

---

## Struktur Direktori

Pastikan seluruh aset gambar dan file stylesheet berada dalam satu direktori utama (atau sesuaikan path pada HTML) agar tampilan berjalan optimal:

```text
access-plus/
├── index.html             # Halaman utama website
├── website.css            # File styling utama
├── logo.jpg               # Logo ACCESS+
├── audience.jpg           # Gambar hero section
├── kasablanka.hall.jfif   # Foto venue The Kasablanka Hall
├── jiexpo.jpg             # Foto venue JIExpo
├── icebsd.jpg             # Foto venue ICE BSD
├── ritzcarlton.jpg        # Foto venue The Ritz-Carlton
├── jicc.jpg               # Foto venue JCC
├── kempinski.jpg          # Foto venue Kempinski Jakarta
└── README.md              # Dokumentasi proyek
