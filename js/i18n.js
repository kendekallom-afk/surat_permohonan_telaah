/*
 * i18n.js - Bahasa antarmuka mengikuti pengaturan bahasa perangkat/browser.
 *
 * - Bahasa Indonesia (default): tidak ada yang diubah, modul ini diam.
 * - Bahasa Inggris: teks antarmuka (menu, tombol, notifikasi, dialog) diterjemahkan.
 * - Isi SURAT (kertas surat, lampiran, PDF, TXT) tetap Bahasa Indonesia
 *   karena ditujukan ke instansi di Indonesia.
 *
 * Teks sumber di HTML/JS tetap Bahasa Indonesia. Modul ini mencari padanannya
 * di kamus lalu mengganti teks di layar (termasuk teks yang dibuat dinamis
 * oleh app.js lewat MutationObserver).
 *
 * Menambah bahasa baru: tambah entri di KAMUS dan di fungsi pilihBahasa().
 */
(function () {
    'use strict';

    // ------------------------------------------------------------------
    // 1. Deteksi bahasa dari perangkat
    // ------------------------------------------------------------------
    var BAHASA_INDONESIA = ['id', 'in', 'jv', 'su', 'min', 'ban', 'bug', 'mak', 'ace'];

    function pilihBahasa() {
        var daftar = (navigator.languages && navigator.languages.length)
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || 'id'];
        for (var i = 0; i < daftar.length; i++) {
            var kode = String(daftar[i] || '').toLowerCase().split('-')[0];
            if (BAHASA_INDONESIA.indexOf(kode) !== -1) return 'id';
            if (kode === 'en') return 'en';
        }
        return 'id'; // bahasa lain yang belum didukung -> Indonesia
    }

    var lang = pilihBahasa();

    var BULAN = {
        id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
        en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    };

    window.I18N = {
        lang: lang,
        locale: lang === 'en' ? 'en-US' : 'id-ID',
        bulan: BULAN[lang] || BULAN.id,
        t: function (teks) { return teks; }
    };

    document.documentElement.lang = lang;
    if (lang === 'id') return; // Indonesia = teks asli, tidak ada yang dikerjakan

    // ------------------------------------------------------------------
    // 2. Kamus Indonesia -> Inggris (kecocokan persis)
    // ------------------------------------------------------------------
    var KAMUS = {
        // ---- Judul & header ----
        "mGPS Point - Surat Permohonan": "mGPS Point - Application Letter",
        "← 🗺️ Peta": "← 🗺️ Map",
        "📂 Data Tersimpan": "📂 Saved Data",
        "🔄 Refresh": "🔄 Refresh",
        "Longitude (Bujur)": "Longitude",
        "Latitude (Lintang)": "Latitude",
        "Menghubungkan...": "Connecting...",
        "Memperbarui...": "Updating...",
        "Akurasi:": "Accuracy:",
        "Akurasi": "Accuracy",
        "🛰️ Sinyal:": "🛰️ Signal:",
        "Mencari...": "Searching...",
        "Sangat Kuat (3D Fix)": "Very Strong (3D Fix)",
        "Bagus (Fix)": "Good (Fix)",
        "Lemah (Proses Kunci)": "Weak (Acquiring Fix)",
        "Terputus": "Disconnected",
        "Error Akses GPS": "GPS Access Error",
        "Cek Akses Lokasi": "Check Location Access",
        "Ambil Titik": "Capture Point",
        "Salin": "Copy",
        "Simpan": "Save",
        "Hapus": "Delete",
        "Daftar Titik Tersimpan": "Saved Points",
        "Belum ada titik tersimpan.": "No points saved yet.",
        "← Form Surat": "← Letter Form",
        "🗺️ Peta Lokasi GPS": "🗺️ GPS Location Map",
        "Data tersimpan": "Saved data",
        "Simpan titik": "Save points",
        "Salin data": "Copy data",
        "Main page": "Main page",
        "GPS": "GPS",
        "📝 Buka Surat WYSIWYG": "📝 Open Letter Editor",

        // ---- Form ----
        "📄 Data Pemohon & Lokasi": "📄 Applicant & Location Data",
        "Nama Lengkap Pemohon": "Applicant Full Name",
        "Pekerjaan (Opsional)": "Occupation (Optional)",
        "Alamat Pemohon / KTP (Opsional)": "Applicant Address / ID Card (Optional)",
        "No. HP / WhatsApp": "Phone / WhatsApp No.",
        "Untuk Keperluan Permohonan (Opsional)": "Purpose of Request (Optional)",
        "📍 Data Lokasi Lahan yg Dimohonkan": "📍 Requested Land Location Data",
        "Jalan / Dusun Lokasi Lahan (Opsional)": "Street / Hamlet of Land (Optional)",
        "Desa / Kelurahan Lahan": "Village / Sub-district of Land",
        "Kecamatan Lahan (Otomatis / Manual)": "District of Land (Auto / Manual)",
        "Kabupaten & Provinsi Lahan (Opsional)": "Regency & Province of Land (Optional)",
        "Ketik nama Desa/Kelurahan...": "Type the Village/Sub-district name...",
        "Otomatis terisi...": "Filled automatically...",
        "Masukkan nama label": "Enter label name",

        // ---- Tanda tangan & foto ----
        "✍️ TANDA TANGAN": "✍️ SIGNATURE",
        "Tanda Tangan Terpasang:": "Signature Attached:",
        "✕ Hapus Tanda Tangan": "✕ Remove Signature",
        "✍️ Tanda Tangan": "✍️ Signature",
        "Silakan tanda tangan di kotak di bawah, atau ambil dari kamera/galeri": "Sign in the box below, or take one from the camera/gallery",
        "🗑️ Hapus": "🗑️ Clear",
        "✅ Simpan": "✅ Save",
        "— ATAU —": "— OR —",
        "📷 Ambil Foto": "📷 Take Photo",
        "🖼️ Pilih dari Galeri": "🖼️ Choose from Gallery",
        "Batal": "Cancel",
        "✂️ Edit Foto Tanda Tangan": "✂️ Edit Signature Photo",
        "Seret/atur kotak crop, lalu klik \"Crop\" untuk memotong": "Drag/adjust the crop box, then tap \"Crop\" to cut",
        "✂️ Crop": "✂️ Crop",
        "✨ Enhance": "✨ Enhance",
        "↺ Reset": "↺ Reset",
        "✅ Simpan Tanda Tangan": "✅ Save Signature",
        "❌ Batal": "❌ Cancel",
        "Foto KTP / Dokumentasi Lahan (Bisa Lebih dari 1 Foto)": "ID Card Photo / Land Documentation (More than 1 photo allowed)",
        "📷 Tambah Foto": "📷 Add Photo",
        "❌ Hapus Semua": "❌ Delete All",
        "Daftar Foto Dilampirkan: (": "Attached Photos: (",
        "Surat Permohonan": "Application Letter",
        "LIHAT": "VIEW",
        "CETAK": "PRINT",
        "Klik untuk menambahkan tanda tangan": "Tap to add a signature",
        "Belum ada titik koordinat*. Tambahkan titik terlebih dahulu.": "No coordinate points*. Please add a point first.",

        // ---- Toolbar editor surat ----
        "← Peta": "← Map",
        "Editor Surat Permohonan": "Letter Editor",
        "Lihat PDF": "View PDF",
        "Cetak": "Print",
        "Data Tersimpan": "Saved Data",
        "Clear Form": "Clear Form",
        "📎 Tambah Lampiran": "📎 Add Attachment",
        "📸 Pilih Sumber Foto": "📸 Choose Photo Source",
        "Ambil foto dari kamera atau pilih file galeri": "Take a photo with the camera or pick a gallery file",
        "📷 Kamera": "📷 Camera",
        "🖼️ Galeri": "🖼️ Gallery",

        // ---- Dialog umum ----
        "OK": "OK",
        "Ya, Hapus": "Yes, Delete",
        "Pilih Semua": "Select All",
        "⬇️ Export": "⬇️ Export",
        "Belum ada data tersimpan": "No saved data yet",
        "Data yang Anda simpan akan muncul di sini": "Data you save will appear here",
        "📥 Import XLS/KML/SHP": "📥 Import XLS/KML/SHP",
        "Hapus Semua": "Delete All",
        "🔍 Cari nama pemohon / desa...": "🔍 Search applicant name / village...",
        "Pilih Format Ekspor": "Choose Export Format",
        "Pilih Format untuk Share": "Choose Format to Share",
        "Jika beberapa item dipilih, setiap item dibuat sebagai file terpisah di dalam ZIP. SHP selalu dikemas dalam ZIP.": "If several items are selected, each item is created as a separate file inside a ZIP. SHP is always packaged in a ZIP.",
        "Satu data dibagikan sebagai file; beberapa data digabungkan menjadi ZIP, lalu dibagikan melalui aplikasi yang tersedia.": "A single item is shared as a file; several items are combined into a ZIP and shared through an available app.",
        "Ekspor": "Export",
        "Share": "Share",
        "Rename": "Rename",
        "Pilih Cara Menyimpan": "Choose How to Save",
        "Data ini dibuka dari Data Tersimpan. Pilih untuk memperbarui data tersebut atau menyimpannya sebagai data baru.": "This data was opened from Saved Data. Choose to update it or save it as new data.",
        "Update data dengan label": "Update data with label",
        "Simpan sebagai data baru": "Save as new data",
        "Nama label baru": "New label name",

        // ---- Tooltip / aria-label / placeholder ----
        "Buka peta": "Open map",
        "Salin Koordinat Aktif": "Copy Active Coordinates",
        "Ambil Titik Koordinat": "Capture Coordinate Point",
        "Salin Koordinat": "Copy Coordinates",
        "Simpan ke daftar": "Save to list",
        "Hapus Semua Titik": "Delete All Points",
        "Buka form surat": "Open letter form",
        "Buka data tersimpan di peta": "Open saved data on the map",
        "Simpan titik bernama": "Save named points",
        "Salin Semua Data dan Koordinat": "Copy All Data and Coordinates",
        "Sinyal GPS mencari": "GPS signal searching",
        "Sinyal GPS terputus": "GPS signal lost",
        "Peta Google Hybrid": "Google Hybrid Map",
        "Salin dan bagikan data titik": "Copy and share point data",
        "Lokasi Saya": "My Location",
        "Buka editor surat": "Open letter editor",
        "Kembali ke peta": "Back to map",
        "Simpan surat ke daftar": "Save letter to list",
        "Bagikan PDF surat beserta lampiran": "Share letter PDF with attachments",
        "Menu": "Menu",
        "Buka menu": "Open menu",
        "Tambah lampiran foto": "Add photo attachment",
        "Hapus titik ini": "Delete this point",
        "Share data terpilih": "Share selected data",
        "ZIP ekspor berisi XLS, KML, atau satu atau beberapa shapefile WGS84": "Export ZIP containing XLS, KML, or one or more WGS84 shapefiles",
        "Koordinat crosshair (longitude, latitude)": "Crosshair coordinates (longitude, latitude)",
        "Edit titik": "Edit point",
        "Hapus titik": "Delete point",
        "Hapus lampiran ini": "Delete this attachment",
        "Hapus foto ini": "Delete this photo",
        "Edit Titik": "Edit Point",
        "Hapus Titik": "Delete Point",
        "Rename data tersimpan": "Rename saved data",

        // ---- Dialog prompt/konfirmasi ----
        "Masukkan nama untuk data tersimpan:": "Enter a name for the saved data:",
        "Edit Nama Titik:": "Edit Point Name:",
        "Edit Koordinat (Format: Longitude, Latitude):": "Edit Coordinates (Format: Longitude, Latitude):",
        "Yakin ingin menghapus semua titik?": "Delete all points?",
        "Apakah Anda yakin ingin menghapus tanda tangan?": "Are you sure you want to delete the signature?",
        "Apakah Anda yakin ingin menghapus SELURUH foto?": "Are you sure you want to delete ALL photos?",
        "Kosongkan form dan mulai data baru?": "Clear the form and start new data?",
        "Yakin hapus 1 data ini?": "Delete this 1 item?",
        "Ubah nama item data tersimpan:": "Rename the saved item:",
        // Label field untuk dialog "Edit <label>:"
        "Keperluan Permohonan": "Purpose of Request",
        "Alamat Pemohon / KTP": "Applicant Address / ID Card",
        "Jalan / Dusun Lokasi Lahan": "Street / Hamlet of Land",
        "Kecamatan Lahan": "District of Land",
        "Kabupaten & Provinsi Lahan": "Regency & Province of Land",
        "Pekerjaan": "Occupation",

        // ---- Notifikasi ----
        "Perangkat Anda tidak mendukung fitur GPS.": "Your device does not support GPS.",
        "Kolom surat tidak ditemukan.": "Letter field not found.",
        "Kompas memerlukan koneksi aman (HTTPS) dan izin sensor perangkat.": "The compass needs a secure connection (HTTPS) and device sensor permission.",
        "Perangkat ini tidak menyediakan sensor kompas.": "This device has no compass sensor.",
        "Izin kompas tidak diberikan. Aktifkan izin sensor gerak untuk menggunakan kompas.": "Compass permission was not granted. Enable motion sensor permission to use the compass.",
        "Tunggu hingga sinyal GPS terunci!": "Wait until the GPS signal is locked!",
        "Peta belum siap.": "The map is not ready yet.",
        "Belum ada titik untuk disimpan.": "No points to save yet.",
        "Nama wajib diisi.": "Name is required.",
        "Belum ada titik tersimpan di dalam log!": "No points saved in the log yet!",
        "✅ Semua data berhasil disalin ke clipboard!": "✅ All data copied to the clipboard!",
        "Fitur berbagi tidak didukung oleh browser ini.": "Sharing is not supported by this browser.",
        "Koordinat aktif berhasil disalin:": "Active coordinates copied:",
        "Koordinat berhasil disalin:": "Coordinates copied:",
        "Gagal menyalin otomatis:": "Automatic copy failed:",
        "Tunggu GPS mendapat sinyal terlebih dahulu!": "Wait for the GPS to get a signal first!",
        "Koordinat titik tidak valid!": "The point coordinates are invalid!",
        "Titik tidak ditemukan.": "Point not found.",
        "Format salah! Gunakan pemisah koma.": "Wrong format! Use a comma separator.",
        "Angka Longitude atau Latitude tidak valid!": "The Longitude or Latitude value is invalid!",
        "Titik dihapus": "Point deleted",
        "Belum ada titik yang bisa dihapus.": "There are no points to delete.",
        "Harap tulis tanda tangan terlebih dahulu!": "Please write a signature first!",
        "✅ Tanda tangan berhasil disimpan!": "✅ Signature saved!",
        "✅ Crop berhasil diterapkan!": "✅ Crop applied!",
        "Silakan unggah foto terlebih dahulu!": "Please upload a photo first!",
        "✅ Enhance selesai! Background putih, tanda tangan tetap tajam.": "✅ Enhance done! White background, signature stays sharp.",
        "↺ Foto direset ke semula": "↺ Photo reset to original",
        "✅ Tanda tangan hasil edit berhasil disimpan!": "✅ Edited signature saved!",
        "Tanda tangan telah dihapus.": "Signature deleted.",
        "Belum ada foto yang dilampirkan.": "No photos attached yet.",
        "Isi minimal satu titik koordinat!": "Enter at least one coordinate point!",
        "Harap lengkapi field mandatory (*): Nama, No HP, dan Desa/Kelurahan!": "Please fill in the mandatory fields (*): Name, Phone No., and Village/Sub-district!",
        "Browser ini tidak mendukung berbagi file PDF. Gunakan tombol Cetak.": "This browser does not support sharing PDF files. Use the Print button.",
        "Perangkat ini tidak mendukung berbagi file PDF. Gunakan tombol Cetak.": "This device does not support sharing PDF files. Use the Print button.",
        "Belum ada titik tersimpan untuk disimpan ke file TXT!": "No saved points to write to a TXT file!",
        "File TXT berhasil dimuat ke dalam form!": "TXT file loaded into the form!",
        "Format file TXT tidak sesuai atau rusak!": "The TXT file format is invalid or corrupted!",
        "Nama pemohon wajib diisi.": "Applicant name is required.",
        "No. HP wajib diisi.": "Phone number is required.",
        "Desa/Kelurahan wajib diisi.": "Village/Sub-district is required.",
        "✅ Data berhasil disimpan ke daftar.": "✅ Data saved to the list.",
        "✅ Form dikosongkan. Siap isi data baru.": "✅ Form cleared. Ready for new data.",
        "Pilih dulu data yang mau dihapus.": "Select the data to delete first.",
        "Belum ada data yang bisa dihapus.": "There is no data to delete.",
        "✅ Semua data berhasil dihapus.": "✅ All data deleted.",
        "Pilih dulu data yang mau di-export.": "Select the data to export first.",
        "Pilih data yang akan dibagikan.": "Select the data to share.",
        "Tidak ada data yang bisa dibagikan.": "There is no data to share.",
        "Data yang akan dibagikan tidak ditemukan.": "The data to share was not found.",
        "Tidak ada data yang bisa di-export.": "There is no data to export.",
        "File tidak berisi data yang bisa dibaca.": "The file contains no readable data.",
        "Gagal membaca file.": "Failed to read the file.",
        "✅ Import selesai.": "✅ Import finished.",
        "Data tidak ditemukan.": "Data not found.",
        "Data ini tidak memiliki titik koordinat.": "This data has no coordinate points.",
        "Gagal memuat data tersimpan.": "Failed to load saved data.",
        "Nama item tidak boleh kosong.": "Item name cannot be empty.",
        "Nama item berhasil diperbarui.": "Item name updated.",
        "Data tersimpan yang sedang dibuka tidak ditemukan.": "The currently opened saved data was not found.",
        "Pilih cara menyimpan data.": "Choose how to save the data.",
        "Nama label baru wajib diisi.": "A new label name is required.",
        "Pilihan simpan sudah tidak berlaku. Coba simpan kembali.": "The save option is no longer valid. Try saving again.",
        "✅ Data berhasil disimpan ke daftar.": "✅ Data saved to the list.",
        "Browser ini tidak mendukung berbagi file.": "This browser does not support file sharing.",
        "Perangkat tidak mendukung Share file ini langsung.": "This device cannot share this file directly.",

        // ---- Awalan pesan galat: "Gagal ...: <detail>" ----
        "Gagal menyimpan pilihan halaman utama": "Failed to save the main page choice",
        "Kompas tidak dapat diaktifkan": "The compass could not be enabled",
        "Gagal menyimpan data titik": "Failed to save point data",
        "Gagal membuka menu berbagi": "Failed to open the share menu",
        "Terjadi kesalahan saat memproses gambar": "An error occurred while processing the image",
        "Gagal memproses foto": "Failed to process the photo",
        "Gagal memproses PDF": "Failed to process the PDF",
        "Gagal membagikan PDF": "Failed to share the PDF",
        "Gagal menyimpan file TXT": "Failed to save the TXT file",
        "Gagal menyimpan data": "Failed to save data",
        "Gagal menghapus data": "Failed to delete data",
        "Gagal menghapus semua data": "Failed to delete all data",
        "Gagal memuat data": "Failed to load data",
        "Gagal menyiapkan file": "Failed to prepare the file",
        "Gagal export data": "Failed to export data",
        "Gagal mengimpor file": "Failed to import the file",
        "Gagal menyimpan hasil import": "Failed to save the import result",
        "Gagal membuka titik": "Failed to open points",
        "Gagal mengubah nama item": "Failed to rename the item",
        "Gagal membuka data": "Failed to open data",
        "Gagal membagikan data": "Failed to share data"
    };

    // ------------------------------------------------------------------
    // 3. Pola untuk teks dinamis (ada angka / nama di dalamnya)
    // ------------------------------------------------------------------
    function jamak(n, satu, banyak) { return Number(n) === 1 ? satu : banyak; }

    var POLA = [
        [/^✅ (\d+) titik berhasil disimpan dengan nama "(.*)"\.$/, function (m) { return '✅ ' + m[1] + ' ' + jamak(m[1], 'point', 'points') + ' saved with the name "' + m[2] + '".'; }],
        [/^✅ (\d+) data berhasil dihapus$/, function (m) { return '✅ ' + m[1] + ' ' + jamak(m[1], 'item', 'items') + ' deleted'; }],
        [/^✅ Berhasil menambahkan (\d+) foto\.$/, function (m) { return '✅ Added ' + m[1] + ' ' + jamak(m[1], 'photo', 'photos') + '.'; }],
        [/^⚠️ (\d+) dari (\d+) foto berhasil diproses\.$/, function (m) { return '⚠️ ' + m[1] + ' of ' + m[2] + ' photos processed.'; }],
        [/^✅ (\d+) data berhasil diekspor( ke ZIP)?\.$/, function (m) { return '✅ ' + m[1] + ' ' + jamak(m[1], 'item', 'items') + ' exported' + (m[2] ? ' to ZIP' : '') + '.'; }],
        [/^✅ (\d+) titik dari "(.*)" ditampilkan di peta\.$/, function (m) { return '✅ ' + m[1] + ' ' + jamak(m[1], 'point', 'points') + ' from "' + m[2] + '" shown on the map.'; }],
        [/^✅ Data "(.*)" berhasil dimuat\.$/, function (m) { return '✅ Data "' + m[1] + '" loaded.'; }],
        [/^Yakin hapus (\d+) data ini\?$/, function (m) { return 'Delete these ' + m[1] + ' items?'; }],
        [/^Yakin hapus SEMUA data \((\d+) surat\)\?$/, function (m) { return 'Delete ALL data (' + m[1] + ' ' + jamak(m[1], 'letter', 'letters') + ')?'; }],
        [/^Apakah Anda yakin ingin menghapus "(.*)"\?$/, function (m) { return 'Are you sure you want to delete "' + m[1] + '"?'; }],
        [/^Edit (.+):$/, function (m, t) { return 'Edit ' + t(m[1]) + ':'; }],
        [/^Edit titik (.*)$/, function (m) { return 'Edit point ' + m[1]; }],
        [/^Hapus titik (.*)$/, function (m) { return 'Delete point ' + m[1]; }],
        [/^Hapus lampiran (\d+)$/, function (m) { return 'Delete attachment ' + m[1]; }],
        [/^Akurasi: (.*) m$/, function (m) { return 'Accuracy: ' + m[1] + ' m'; }],
        [/^Jarak crosshair ke lokasi saya: (.*) m$/, function (m) { return 'Crosshair distance to my location: ' + m[1] + ' m'; }],
        [/^Arah kompas (\d+) derajat$/, function (m) { return 'Compass heading ' + m[1] + ' degrees'; }],
        [/^(\d+) titik$/, function (m) { return m[1] + ' ' + jamak(m[1], 'point', 'points'); }],
        [/^Contoh: (.*)$/, function (m) { return 'Example: ' + m[1]; }],
        [/^• (\d+) surat ditambahkan$/, function (m) { return '• ' + m[1] + ' ' + jamak(m[1], 'letter', 'letters') + ' added'; }],
        [/^• (\d+) surat ditimpa$/, function (m) { return '• ' + m[1] + ' ' + jamak(m[1], 'letter', 'letters') + ' overwritten'; }],
        [/^• (\d+) baris dilewati \(data tidak lengkap\)$/, function (m) { return '• ' + m[1] + ' ' + jamak(m[1], 'row', 'rows') + ' skipped (incomplete data)'; }],
        [/^(.*) File diunduh; bagikan melalui aplikasi Files\.$/, function (m, t) { return t(m[1]) + ' File downloaded; share it from your Files app.'; }],
        [/^(.*) File gagal diunduh: (.*)$/, function (m, t) { return t(m[1]) + ' File download failed: ' + m[2]; }],
        [/^Share gagal \((.*)\)\.$/, function (m) { return 'Share failed (' + m[1] + ').'; }],
        [/^Error Sistem:$/, function () { return 'System Error:'; }],
        [/^\(baris (\d+)\)$/, function (m) { return '(line ' + m[1] + ')'; }]
    ];

    // ------------------------------------------------------------------
    // 4. Fungsi terjemah
    // ------------------------------------------------------------------
    function normal(s) { return s.replace(/\s+/g, ' ').trim(); }

    function terjemahBaris(teks) {
        var inti = normal(teks);
        if (!inti) return teks;

        if (Object.prototype.hasOwnProperty.call(KAMUS, inti)) return KAMUS[inti];

        for (var i = 0; i < POLA.length; i++) {
            var m = POLA[i][0].exec(inti);
            if (m) return POLA[i][1](m, terjemahBaris);
        }

        // "Awalan galat: detail"
        var idx = inti.indexOf(': ');
        if (idx > 0) {
            var awalan = inti.slice(0, idx);
            if (Object.prototype.hasOwnProperty.call(KAMUS, awalan)) {
                return KAMUS[awalan] + ': ' + inti.slice(idx + 2);
            }
        }
        return teks;
    }

    // Menjaga spasi di awal/akhir teks asli (penting untuk teks di antara tag)
    function terjemah(teks) {
        if (typeof teks !== 'string' || !teks) return teks;

        var kiri = teks.match(/^\s*/)[0];
        var kanan = teks.match(/\s*$/)[0];
        var isi = teks.slice(kiri.length, teks.length - kanan.length);
        if (!isi) return teks;

        // Teks satu baris
        if (isi.indexOf('\n') === -1) {
            var hasil = terjemahBaris(isi);
            return hasil === isi ? teks : kiri + hasil + kanan;
        }

        // Teks beberapa baris (toast panjang): coba utuh, lalu per baris
        var utuh = terjemahBaris(isi);
        if (utuh !== isi) return kiri + utuh + kanan;

        var berubah = false;
        var baris = isi.split('\n').map(function (b) {
            var h = terjemahBaris(b);
            if (h !== b) berubah = true;
            return h;
        });
        return berubah ? kiri + baris.join('\n') + kanan : teks;
    }

    window.I18N.t = terjemah;

    // ------------------------------------------------------------------
    // 5. Penerapan ke DOM
    // ------------------------------------------------------------------
    var ATRIBUT = ['title', 'aria-label', 'placeholder', 'alt'];
    var ABAIKAN_TAG = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };
    // Kertas surat & lampiran tetap Bahasa Indonesia, kecuali petunjuk UI berikut.
    var KECUALI_KERTAS = '.wysiwyg-coordinate-empty, .wysiwyg-placeholder, .wysiwyg-remove-attachment';

    function perluDilewati(el) {
        if (!el || el.nodeType !== 1) return false;
        if (ABAIKAN_TAG[el.tagName]) return true;
        if (el.closest('[data-i18n-skip], .item-nama')) return true;
        if (el.closest('.wysiwyg-paper') && !el.closest(KECUALI_KERTAS)) return true;
        return false;
    }

    function terapkanTeks(node) {
        var induk = node.parentElement;
        if (!induk || perluDilewati(induk)) return;
        var baru = terjemah(node.nodeValue);
        if (baru !== node.nodeValue) node.nodeValue = baru;
    }

    function terapkanAtribut(el, nama) {
        if (perluDilewati(el)) return;
        var nilai = el.getAttribute(nama);
        if (!nilai) return;
        var baru = terjemah(nilai);
        if (baru !== nilai) el.setAttribute(nama, baru);
    }

    function telusuri(akar) {
        if (!akar) return;
        if (akar.nodeType === 3) { terapkanTeks(akar); return; }
        if (akar.nodeType !== 1 && akar.nodeType !== 9) return;

        var el = akar.nodeType === 9 ? akar.documentElement : akar;
        if (el.nodeType === 1) {
            for (var a = 0; a < ATRIBUT.length; a++) {
                if (el.hasAttribute(ATRIBUT[a])) terapkanAtribut(el, ATRIBUT[a]);
            }
        }

        var walker = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
        var n;
        while ((n = walker.nextNode())) {
            if (n.nodeType === 3) terapkanTeks(n);
            else for (var i = 0; i < ATRIBUT.length; i++) {
                if (n.hasAttribute(ATRIBUT[i])) terapkanAtribut(n, ATRIBUT[i]);
            }
        }
    }

    function mulai() {
        telusuri(document);

        new MutationObserver(function (daftar) {
            for (var i = 0; i < daftar.length; i++) {
                var m = daftar[i];
                if (m.type === 'characterData') {
                    terapkanTeks(m.target);
                } else if (m.type === 'attributes') {
                    terapkanAtribut(m.target, m.attributeName);
                } else {
                    for (var j = 0; j < m.addedNodes.length; j++) telusuri(m.addedNodes[j]);
                }
            }
        }).observe(document.documentElement, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ATRIBUT
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mulai);
    } else {
        mulai();
    }
})();
