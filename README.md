# 🍳 DapurPintar AI - Perencana Menu & Belanja Cerdas

**DapurPintar AI** adalah asisten dapur modern berbasis kecerdasan buatan (AI) yang dirancang untuk membantu Anda mengelola rencana makan mingguan dan daftar belanja secara otomatis, efisien, dan personal.

<p align="center"><img width="976" height="692" alt="image" src="https://github.com/user-attachments/assets/e099851e-8284-47fb-9418-ec56007e2aed" /></p>

<img width="1032" height="689" alt="image" src="https://github.com/user-attachments/assets/f46d8424-a67a-4b39-a14e-2b0ec92df722" />

## ✨ Fitur Utama

-   **🤖 AI Meal Planner**: Menghasilkan rencana makan (Sarapan, Makan Siang, Makan Malam) otomatis berdasarkan target diet, anggaran, dan jumlah porsi.
-   **🛒 Smart Shopping List**: Daftar belanja otomatis yang dikategorikan berdasarkan lorong supermarket untuk memudahkan proses belanja.
-   **💾 History & Saved Plans**: Simpan rencana menu favorit Anda ke penyimpanan lokal browser dan akses kembali kapan saja melalui tab Riwayat.
-   **⚡ Real-time Customization**: Sesuaikan durasi rencana (1-14 hari) dan tambahkan pengecualian bahan makanan (alergi/ketidaksukaan).
-   **🎨 Modern & Responsive UI**: Antarmuka yang bersih, elegan, dan nyaman digunakan baik di perangkat mobile maupun desktop.

## 🛠️ Teknologi yang Digunakan

-   **React 19** & **TypeScript** - Untuk logika aplikasi yang kuat dan aman.
-   **Google Gemini 3 Flash** - Otak AI untuk perencanaan menu yang cerdas.
-   **Tailwind CSS 4** - Untuk desain visual yang modern dan responsif.
-   **Framer Motion** - Untuk animasi antarmuka yang halus.
-   **Lucide React** - Untuk set ikon yang konsisten dan intuitif.

## 🚀 Cara Menjalankan Secara Lokal

1.  **Clone repositori ini**:
    ```bash
    git clone [url-repo-anda]
    cd dapur-pintar-ai
    ```

2.  **Instal dependensi**:
    ```bash
    npm install
    ```

3.  **Siapkan API Key**:
    Buat file `.env` di root folder dan tambahkan Gemini API Key Anda:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Jalankan aplikasi**:
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:3000`.

## 📈 Pengembangan Selanjutnya
-   Integrasi Firebase untuk sinkronisasi akun antar perangkat.
-   Fitur estimasi harga bahan makanan secara real-time.
-   Scan struk belanja untuk manajemen inventaris dapur.

---
