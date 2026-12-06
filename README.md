
---

## 🚀 Cara Menggunakan

### Prasyarat
- **Browser modern** (Chrome, Firefox, Edge, Safari)
- **Koneksi Internet** untuk mengakses CDN library (jika library lokal tidak tersedia)
- **Izin Lokasi** harus diaktifkan untuk fitur GPS

### Cache & penggunaan offline
- Service worker aktif saat aplikasi dibuka melalui **HTTPS** atau **localhost**; membuka `index.html` langsung dengan `file://` tidak mendukung service worker.
- Chrome memakai estimasi kecepatan unduh (`downlink`), bukan persentase sinyal Wi-Fi/seluler: di atas **1 Mbps** (10% dari acuan 10 Mbps) aplikasi memprioritaskan hosting, sedangkan pada atau di bawahnya aplikasi memprioritaskan cache.
- Jika data belum ada di cache, aplikasi tetap mencoba mengambilnya dari jaringan. Tile peta yang pernah dimuat juga disimpan terbatas untuk penggunaan offline.

### Langkah Penggunaan

1. **Buka Aplikasi**
   - Akses melalui [GitHub Pages](https://kendekallom-afk.github.io/surat_permohonan_telaah) atau server lokal melalui `localhost`
   - Untuk menerapkan pembaruan service worker yang baru terpasang, muat ulang halaman

2. **Tunggu GPS Terkunci**
   - Tunggu hingga sinyal GPS menunjukkan "Sangat Kuat" atau "Bagus"
   - Pastikan akurasi di bawah 12 meter untuk hasil terbaik

3. **Ambil Titik Koordinat**
   - Klik tombol **Ambil Titik**
   - Masukkan nama/label titik (contoh: "Pintu Masuk", "Batas Timur")
   - Titik akan tersimpan di daftar log
   - Klik popup informasi titik untuk mengubah nama atau koordinatnya
   - Pada dialog edit, ikon bin menghapus titik yang sedang dipilih saja
   - Banner peta menampilkan status GPS, koordinat longitude dan latitude posisi crosshair hingga lima angka desimal, serta atribusi Google

4. **Isi Data Pemohon**
   - Klik header **📄 Data Pemohon & Lokasi** untuk membuka form
   - Isi data yang diperlukan (tanda * wajib diisi)
   - Pilih desa/kelurahan (kecamatan akan terisi otomatis)

5. **Tanda Tangan**
   - Klik tombol **✍️ TANDA TANGAN**
   - Coret di kanvas atau upload foto tanda tangan
   - Gunakan fitur **Crop** dan **Enhance** untuk hasil optimal
   - Klik **Simpan** untuk menyimpan tanda tangan

6. **Lampirkan Foto**
   - Klik **📷 Tambah Foto**
   - Pilih foto dari kamera atau galeri
   - Foto akan muncul di grid preview

7. **Generate Surat**
   - Klik **👁️ LIHAT** untuk preview PDF di tab baru
   - Klik **🖨️ CETAK** untuk menyimpan file PDF

### Ekspor & Impor Data Tersimpan

- Data tersimpan juga dapat dibuka dari menu editor surat, tepat di bawah **Cetak**.
- Nama item dapat diubah lewat tombol **Rename** di samping nama; nama ini hanya label dan tidak mengubah nama pemohon.
- Label yang sama dibedakan otomatis dengan akhiran **(1)**, **(2)**, dan seterusnya.
- Pilih satu atau beberapa item tersimpan, lalu tekan ikon Share di samping Export. Jika lebih dari satu item dipilih, file hasil ekspor digabungkan menjadi ZIP untuk dibagikan. Jika perangkat menolak Share ZIP, file diunduh agar dapat dibagikan dari aplikasi Files.
- Saat data dibuka dari peta atau editor, petunjuk di bawah **Pilih Semua** menjelaskan tindakan klik pada nama item.
- Menyimpan perubahan pada data yang dibuka menawarkan pilihan untuk memperbarui data tersebut atau menyimpannya sebagai item baru. Penghapusan titik dari peta tetap memakai alur simpan yang sudah ada.
- Data dari form dapat disimpan ke daftar tanpa titik koordinat; titik koordinat tetap diperlukan untuk melihat atau mencetak surat.
- Pilih **Main page** di bagian bawah dropdown peta atau editor surat untuk menentukan tampilan yang dibuka saat PWA dibuka berikutnya.
- **Clear Form** mengosongkan formulir editor; kolom wajib ditandai dengan **\*** pada petunjuk pengisian.
- Pilih satu atau beberapa surat pada menu **Data Tersimpan**, lalu pilih format **TXT**, **XLS**, **KML**, atau **SHP (ZIP)** di dialog ekspor.
- File ekspor memakai nama label item; semua berkas shapefile dalam ZIP memakai nama dasar yang sama dengan label tersebut. Jika beberapa item dipilih, file per item dikemas dalam satu ZIP; ZIP XLS/KML/SHP dapat diimpor kembali.
- KML dan shapefile berisi titik beserta atribut surat; surat tanpa titik tidak menghasilkan fitur spasial. Gambar tanda tangan tidak disertakan.
- Impor menerima file XLS/KML dan ZIP berisi XLS/KML atau satu maupun beberapa shapefile. Fitur KML/SHP dikelompokkan berdasarkan `ID_Surat`; jika ID tidak ada, fitur dalam satu file menjadi satu surat.
- Impor shapefile memerlukan geometri titik dengan proyeksi **WGS84 (EPSG:4326)**. Pilih ZIP yang menyertakan SHP, SHX, DBF, dan PRJ.

### Tips Penggunaan
- ✅ Gunakan **Enhance** pada tanda tangan untuk hasil seperti scan
- ✅ Gunakan **Crop** untuk memotong area kosong di sekitar tanda tangan
- ✅ Isi minimal **1 titik koordinat** dan **data wajib** sebelum mencetak surat
- ✅ Untuk hasil terbaik, ambil foto tanda tangan di tempat dengan pencahayaan cukup

---

## 📱 Responsive Design

Aplikasi ini dirancang **mobile-first** dan berjalan dengan baik di:
- 📱 Smartphone (Android & iOS)
- 💻 Tablet
- 🖥️ Desktop

---

## 🐛 Troubleshooting

| Masalah | Solusi |
|---------|--------|
| GPS tidak terkunci | Pastikan izin lokasi diaktifkan dan berada di area terbuka |
| Error "Cannot destructure property 'jsPDF'" | Gunakan CDN fallback (sudah terintegrasi) |
| Tanda tangan tidak muncul | Pastikan tanda tangan sudah disimpan dari editor |
| PDF tidak terdownload | Periksa koneksi internet dan izin popup browser |
| Foto tidak terbaca | Pastikan file foto berformat JPG/PNG dan ukuran tidak terlalu besar |

---

## 📝 Catatan Penting

> ⚠️ **Keamanan**: Aplikasi ini berjalan **sepenuhnya di sisi client**. Tidak ada data yang dikirim ke server. Semua data hanya tersimpan di perangkat Anda.

> 📌 **Privasi**: Kami tidak menyimpan, mengirim, atau mengakses data Anda. Semua pemrosesan dilakukan di browser Anda.

> 🔄 **Version**: Kode ini adalah versi stabil terbaru. Untuk update dan perbaikan, pantau repository ini.

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Untuk berkontribusi:

1. **Fork** repository ini
2. **Buat branch** baru (`git checkout -b fitur-baru`)
3. **Commit** perubahan (`git commit -m 'Menambahkan fitur X'`)
4. **Push** ke branch (`git push origin fitur-baru`)
5. Buat **Pull Request**

---

## 📧 Kontak

- **Pengembang**: Kendek Allom
- **Email**: kendekallom@gmail.com
- **GitHub**: [kendekallom-afk](https://github.com/kendekallom-afk)

---

## 📜 Lisensi

MIT License - Silakan digunakan dan dimodifikasi sesuai kebutuhan.

---

**Selamat menggunakan mGPS Point!** 🎯

---

*Dibuat dengan ❤️ untuk kebutuhan membuat surat permohonan telaah status kawasan hutan pada Dinas kehutanan dan Lingkungan Hidup Prov. Sulawesi Barat, kemudahan survey lapangan dan administrasi pertanahan.*
