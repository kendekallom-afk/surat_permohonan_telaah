// ============================================
        // DATABASE WILAYAH
        // ============================================
        const databaseWilayah = [
            { kec: "Bonehau", tipe: "Desa", nama: "Banua Ada" }, { kec: "Bonehau", tipe: "Desa", nama: "Bonehau" },
            { kec: "Bonehau", tipe: "Desa", nama: "Buttu Ada" }, { kec: "Bonehau", tipe: "Desa", nama: "Hinua" },
            { kec: "Bonehau", tipe: "Desa", nama: "Kinatang" }, { kec: "Bonehau", tipe: "Desa", nama: "Lumika" },
            { kec: "Bonehau", tipe: "Desa", nama: "Mappu" }, { kec: "Bonehau", tipe: "Desa", nama: "Salutiwo" },
            { kec: "Bonehau", tipe: "Desa", nama: "Tamalea" }, { kec: "Kalukku", tipe: "Desa", nama: "Belang Belang" },
            { kec: "Kalukku", tipe: "Desa", nama: "Beru-Beru" }, { kec: "Kalukku", tipe: "Desa", nama: "Guliling" },
            { kec: "Kalukku", tipe: "Desa", nama: "Kabuloang" }, { kec: "Kalukku", tipe: "Desa", nama: "Kalukku Barat" },
            { kec: "Kalukku", tipe: "Desa", nama: "Keang" }, { kec: "Kalukku", tipe: "Desa", nama: "Pammulukang" },
            { kec: "Kalukku", tipe: "Desa", nama: "Pokkang" }, { kec: "Kalukku", tipe: "Desa", nama: "Sondoang" },
            { kec: "Kalukku", tipe: "Desa", nama: "Uhaimate" }, { kec: "Kalukku", tipe: "Kelurahan", nama: "Banua Ada" },
            { kec: "Kalukku", tipe: "Kelurahan", nama: "Kalukku" }, { kec: "Kalukku", tipe: "Kelurahan", nama: "Sinyonyoi" },
            { kec: "Kalukku", tipe: "Kelurahan", nama: "Sinyonyoi Selatan" }, { kec: "Kalumpang", tipe: "Desa", nama: "Batu Makkada" },
            { kec: "Kalumpang", tipe: "Desa", nama: "Kalumpang" }, { kec: "Kalumpang", tipe: "Desa", nama: "Karama" },
            { kec: "Kalumpang", tipe: "Desa", nama: "Karataun" }, { kec: "Kalumpang", tipe: "Desa", nama: "Kondo Bulo" },
            { kec: "Kalumpang", tipe: "Desa", nama: "Lasa'" }, { kec: "Kalumpang", tipe: "Desa", nama: "Limbong" },
            { kec: "Kalumpang", tipe: "Desa", nama: "Makkaliki" }, { kec: "Kalumpang", tipe: "Desa", nama: "Polio" },
            { kec: "Kalumpang", tipe: "Desa", nama: "Salumakki" }, { kec: "Kalumpang", tipe: "Desa", nama: "Sandapang" },
            { kec: "Kalumpang", tipe: "Desa", nama: "Siraun" }, { kec: "Kalumpang", tipe: "Desa", nama: "Tumoga" },
            { kec: "Kepulauan Bala-balakang", tipe: "Desa", nama: "Bala Balakang" }, { kec: "Kepulauan Bala-balakang", tipe: "Desa", nama: "Bala Balakang Timur" },
            { kec: "Mamuju", tipe: "Desa", nama: "Bambu" }, { kec: "Mamuju", tipe: "Desa", nama: "Batu Pannu" },
            { kec: "Mamuju", tipe: "Desa", nama: "Karampuang" }, { kec: "Mamuju", tipe: "Desa", nama: "Tadui" },
            { kec: "Mamuju", tipe: "Kelurahan", nama: "Binanga" }, { kec: "Mamuju", tipe: "Kelurahan", nama: "Kasiwa" },
            { kec: "Mamuju", tipe: "Kelurahan", nama: "Karema" }, { kec: "Mamuju", tipe: "Kelurahan", nama: "Mamunyu" },
            { kec: "Mamuju", tipe: "Kelurahan", nama: "Rimuku" }, { kec: "Papalang", tipe: "Desa", nama: "Batu Ampa" },
            { kec: "Papalang", tipe: "Desa", nama: "Boda-Boda" }, { kec: "Papalang", tipe: "Desa", nama: "Bonda" },
            { kec: "Papalang", tipe: "Desa", nama: "Papalang" }, { kec: "Papalang", tipe: "Desa", nama: "Salukayu" },
            { kec: "Papalang", tipe: "Desa", nama: "Sisango" }, { kec: "Papalang", tipe: "Desa", nama: "Sukadamai" },
            { kec: "Papalang", tipe: "Desa", nama: "Toabo" }, { kec: "Papalang", tipe: "Desa", nama: "Topore" },
            { kec: "Sampaga", tipe: "Desa", nama: "Bunde" }, { kec: "Sampaga", tipe: "Desa", nama: "Kalonding" },
            { kec: "Sampaga", tipe: "Desa", nama: "Losso" }, { kec: "Sampaga", tipe: "Desa", nama: "Salubarana" },
            { kec: "Sampaga", tipe: "Desa", nama: "Sampaga" }, { kec: "Sampaga", tipe: "Desa", nama: "Tanambuah" },
            { kec: "Sampaga", tipe: "Desa", nama: "Tarailu" }, { kec: "Simboro", tipe: "Desa", nama: "Botteng" },
            { kec: "Simboro", tipe: "Desa", nama: "Botteng Utara" }, { kec: "Simboro", tipe: "Desa", nama: "Pati'di" },
            { kec: "Simboro", tipe: "Desa", nama: "Saletto" }, { kec: "Simboro", tipe: "Desa", nama: "Sumare" },
            { kec: "Simboro", tipe: "Desa", nama: "Tapandullu" }, { kec: "Simboro", tipe: "Kelurahan", nama: "Rangas" },
            { kec: "Simboro", tipe: "Kelurahan", nama: "Simboro" }, { kec: "Tapalang", tipe: "Desa", nama: "Bela" },
            { kec: "Tapalang", tipe: "Desa", nama: "Kopeang" }, { kec: "Tapalang", tipe: "Desa", nama: "Orobatu" },
            { kec: "Tapalang", tipe: "Desa", nama: "Rantedoda" }, { kec: "Tapalang", tipe: "Desa", nama: "Taan" },
            { kec: "Tapalang", tipe: "Desa", nama: "Takandeang" }, { kec: "Tapalang", tipe: "Desa", nama: "Tampalang" },
            { kec: "Tapalang", tipe: "Kelurahan", nama: "Dayanginna" }, { kec: "Tapalang", tipe: "Kelurahan", nama: "Galung" },
            { kec: "Tapalang", tipe: "Kelurahan", nama: "Kasambang" }, { kec: "Tapalang Barat", tipe: "Desa", nama: "Ahu" },
            { kec: "Tapalang Barat", tipe: "Desa", nama: "Dungkait" }, { kec: "Tapalang Barat", tipe: "Desa", nama: "Labuang Rano" },
            { kec: "Tapalang Barat", tipe: "Desa", nama: "Lebani" }, { kec: "Tapalang Barat", tipe: "Desa", nama: "Pangasaan" },
            { kec: "Tapalang Barat", tipe: "Desa", nama: "Pasabu" }, { kec: "Tapalang Barat", tipe: "Desa", nama: "Tanete Pao" },
            { kec: "Tommo", tipe: "Desa", nama: "Buana Sakti" }, { kec: "Tommo", tipe: "Desa", nama: "Campaloga" },
            { kec: "Tommo", tipe: "Desa", nama: "Kakullasan" }, { kec: "Tommo", tipe: "Desa", nama: "Kalepu" },
            { kec: "Tommo", tipe: "Desa", nama: "Leling" }, { kec: "Tommo", tipe: "Desa", nama: "Leling Barat" },
            { kec: "Tommo", tipe: "Desa", nama: "Leling Utara" }, { kec: "Tommo", tipe: "Desa", nama: "Malino" },
            { kec: "Tommo", tipe: "Desa", nama: "Rantemario" }, { kec: "Tommo", tipe: "Desa", nama: "Saludengen" },
            { kec: "Tommo", tipe: "Desa", nama: "Sandana" }, { kec: "Tommo", tipe: "Desa", nama: "Tamejarra" },
            { kec: "Tommo", tipe: "Desa", nama: "Tamemongga" }, { kec: "Tommo", tipe: "Desa", nama: "Tommo" }
        ];

        // ============================================
        // VARIABEL GLOBAL
        // ============================================
        let currentLat = null, currentLng = null, currentAcc = null, watchID = null, gpsRetryTimeout = null;
        let daftarTitik = [];
        let mapInstance = null, currentMarker = null, savedPointsLayer = null, savedRecordLayer = null, mapHasCentered = false;
        let currentHeading = null, compassStarted = false;
        let matchedTipe = null;
        let ttdData = null;
        let ttdAktifId = '';
        let ttdDihapus = false;
        let daftarFoto = [];
        let dataTersimpanAktif = null;
        let dataTersimpanDihapus = false;
        let aksiDialogEkspor = 'export';
        let dataTersimpanUntukDibagikan = null;
        let callbackSimpanData = null;

        // Variabel untuk Editor Foto
        let fotoAsli = null;
        let fotoSementara = null;
        let cropX = 0, cropY = 0, cropW = 0, cropH = 0;
        let editorCanvas, editorCtx;
        let isDragging = false;
        let dragStartX = 0, dragStartY = 0;
        let dragType = 'move';

        // ============================================
        // FUNGSI UTILITY
        // ============================================
        function showToast(msg) {
            document.getElementById('custom-alert-msg').innerText = msg;
            document.getElementById('custom-alert-modal').style.display = 'flex';
        }

        function showConfirm(msg, onYes) {
            const modal = document.getElementById('custom-confirm-modal');
            document.getElementById('custom-confirm-msg').innerText = msg;
            modal.style.display = 'flex';

            const yesBtn = document.getElementById('custom-confirm-yes');
            const noBtn = document.getElementById('custom-confirm-no');

            const newYes = yesBtn.cloneNode(true);
            const newNo = noBtn.cloneNode(true);
            yesBtn.parentNode.replaceChild(newYes, yesBtn);
            noBtn.parentNode.replaceChild(newNo, noBtn);

            newYes.onclick = function () { modal.style.display = 'none'; onYes(); };
            newNo.onclick = function () { modal.style.display = 'none'; };
        }

        // ============================================
        // KEYBOARD HP: fokus & buka ulang keyboard
        // ============================================
        function adalahFieldTeks(el) {
            if (!el || !el.tagName) return false;
            if (el.tagName === 'TEXTAREA') return true;
            if (el.tagName !== 'INPUT') return false;
            const tipe = (el.getAttribute('type') || 'text').toLowerCase();
            return ['text', 'search', 'tel', 'email', 'url', 'number', 'password'].includes(tipe);
        }

        function keyboardSedangTerbuka() {
            const vv = window.visualViewport;
            if (!vv) return false;
            return (window.innerHeight - vv.height) > 120;
        }

        function fokusDanBukaKeyboard(el) {
            if (!el) return;
            const panjang = (el.value || '').length;
            try { el.focus(); } catch (e) {}
            try { el.setSelectionRange(panjang, panjang); } catch (e) {}
            // Cadangan: jika browser menolak fokus sinkron (elemen belum tampil)
            requestAnimationFrame(() => {
                if (document.activeElement !== el) {
                    try { el.focus(); } catch (e) {}
                }
            });
        }

        // Jika keyboard ditutup (tombol back/Selesai) input tetap "fokus" sehingga
        // ketukan berikutnya tidak memunculkan keyboard. Paksa blur lalu fokus lagi.
        document.addEventListener('click', function (event) {
            const el = event.target;
            if (!adalahFieldTeks(el)) return;
            if (document.activeElement !== el) return;   // fokus normal, biarkan browser
            if (keyboardSedangTerbuka()) return;         // keyboard sudah terbuka
            const awal = el.selectionStart, akhir = el.selectionEnd;
            el.blur();
            el.focus();
            try { el.setSelectionRange(awal, akhir); } catch (e) {}
        }, true);

        function showPrompt(msg, defaultVal, onSubmit, onDelete) {
            const modal = document.getElementById('custom-prompt-modal');
            document.getElementById('custom-prompt-msg').innerText = msg;
            const inputEl = document.getElementById('custom-prompt-input');
            inputEl.value = defaultVal || '';
            modal.style.display = 'flex';
            // Fokus HARUS dipanggil sinkron di dalam event klik (user gesture),
            // kalau lewat setTimeout, keyboard HP sering tidak muncul.
            fokusDanBukaKeyboard(inputEl);

            const okBtn = document.getElementById('custom-prompt-ok');
            const cancelBtn = document.getElementById('custom-prompt-cancel');
            const deleteBtn = document.getElementById('custom-prompt-delete');

            const newOk = okBtn.cloneNode(true);
            const newCancel = cancelBtn.cloneNode(true);
            const newDelete = deleteBtn.cloneNode(true);
            okBtn.parentNode.replaceChild(newOk, okBtn);
            cancelBtn.parentNode.replaceChild(newCancel, cancelBtn);
            deleteBtn.parentNode.replaceChild(newDelete, deleteBtn);
            newDelete.style.display = typeof onDelete === 'function' ? 'flex' : 'none';

            newOk.onclick = function () {
                const val = inputEl.value;
                inputEl.blur();
                modal.style.display = 'none';
                onSubmit(val);
            };
            inputEl.onkeydown = function (event) {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    newOk.click();
                }
            };
            newCancel.onclick = function () { modal.style.display = 'none'; };
            newDelete.onclick = function () {
                modal.style.display = 'none';
                onDelete();
            };
        }

        window.onerror = function (msg, url, line) {
            showToast("Error Sistem:\n" + msg + "\n(baris " + line + ")");
            return true;
        };

        function toProperCase(str) {
            return str.toLowerCase().replace(/(?:^|\s|-|\/)\S/g, a => a.toUpperCase());
        }

        function autoCariWilayah() {
            const inputVal = document.getElementById("lahan-desa-input").value.trim().toLowerCase();
            const kecInput = document.getElementById("lahan-kec");

            if (!inputVal) { kecInput.value = ""; matchedTipe = null; return; }
            const found = databaseWilayah.find(item => item.nama.toLowerCase() === inputVal);

            if (found) {
                kecInput.value = found.kec;
                matchedTipe = found.tipe;
            } else {
                matchedTipe = null;
            }
        }

        function formatOptionalVal(id) {
            const val = document.getElementById(id).value.trim();
            return val !== "" ? val : "....";
        }

        // ============================================
        // FUNGSI GPS
        // ============================================
        const geoOptions = { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 };

        function startGPS() {
            if ("geolocation" in navigator) {
                if (gpsRetryTimeout !== null) {
                    clearTimeout(gpsRetryTimeout);
                    gpsRetryTimeout = null;
                }
                if (watchID !== null) navigator.geolocation.clearWatch(watchID);
                watchID = navigator.geolocation.watchPosition(updatePosition, handleError, geoOptions);
            } else {
                showToast("Perangkat Anda tidak mendukung fitur GPS.");
            }
        }

        function stopGPS() {
            if (gpsRetryTimeout !== null) {
                clearTimeout(gpsRetryTimeout);
                gpsRetryTimeout = null;
            }
            if (watchID !== null) {
                navigator.geolocation.clearWatch(watchID);
                watchID = null;
            }
        }

        function refreshGPS() {
            document.getElementById("lat").innerText = "Memperbarui...";
            document.getElementById("lng").innerText = "Memperbarui...";
            document.getElementById("sat-status").innerText = "Mencari...";
            startGPS();
        }

        function updatePosition(pos) {
            if (gpsRetryTimeout !== null) {
                clearTimeout(gpsRetryTimeout);
                gpsRetryTimeout = null;
            }
            const latBaru = pos.coords.latitude.toFixed(6);
            const lngBaru = pos.coords.longitude.toFixed(6);
            const accBaru = Math.round(pos.coords.accuracy);
            // Hemat baterai: tidak ada perubahan -> tidak perlu menulis DOM lagi
            if (latBaru === currentLat && lngBaru === currentLng && accBaru === currentAcc) return;
            currentLat = latBaru;
            currentLng = lngBaru;
            currentAcc = accBaru;

            document.getElementById("lat").innerText = currentLat;
            document.getElementById("lng").innerText = currentLng;
            document.getElementById("acc").innerText = currentAcc;

            const accBox = document.getElementById("acc-box");
            const satStatus = document.getElementById("sat-status");

            if (currentAcc <= 5) {
                accBox.className = "badge acc-good";
                satStatus.innerText = "Sangat Kuat (3D Fix)";
            } else if (currentAcc <= 12) {
                accBox.className = "badge acc-good";
                satStatus.innerText = "Bagus (Fix)";
            } else {
                accBox.className = "badge acc-warn";
                satStatus.innerText = "Lemah (Proses Kunci)";
            }

            updateMapPosition();
        }

        function handleError(err) {
            document.getElementById("lat").innerText = "Error Akses GPS";
            document.getElementById("lng").innerText = "Cek Akses Lokasi";
            document.getElementById("sat-status").innerText = "Terputus";
            const mapAcc = document.getElementById("map-acc");
            if (mapAcc) mapAcc.innerText = '-';
            const mapSatStatus = document.getElementById("map-sat-status");
            if (mapSatStatus) {
                mapSatStatus.setAttribute('aria-label', 'Sinyal GPS terputus');
                mapSatStatus.querySelectorAll('.map-signal-bar').forEach((bar) => {
                    bar.classList.remove('is-active');
                });
            }
            if (gpsRetryTimeout === null) {
                gpsRetryTimeout = setTimeout(() => {
                    gpsRetryTimeout = null;
                    if (!document.hidden) startGPS();
                }, 5000);
            }
        }

        function tampilkanView(view) {
            tutupMenuPeta();
            tutupMenuWysiwyg();
            const gpsView = document.getElementById('gps-view');
            const mapView = document.getElementById('map-view');
            const formView = document.getElementById('form-view');
            const wysiwygView = document.getElementById('wysiwyg-view');
            const isMap = view === 'map';
            const isWysiwyg = view === 'wysiwyg';

            gpsView.classList.toggle('view-hidden', isMap || isWysiwyg);
            mapView.classList.toggle('view-hidden', !isMap);
            formView.classList.toggle('view-hidden', isMap || isWysiwyg);
            wysiwygView.classList.toggle('view-hidden', !isWysiwyg);
            setKompasAktif(isMap && !document.hidden);

            if (isMap) {
                initMap();
                setTimeout(() => mapInstance.invalidateSize(), 0);
            }
            if (isWysiwyg) renderSuratWysiwyg();
        }

        function ambilHalamanUtama() {
            return localStorage.getItem('halamanUtama') === 'wysiwyg' ? 'wysiwyg' : 'map';
        }

        function perbaruiCheckboxHalamanUtama() {
            const halamanUtama = ambilHalamanUtama();
            const checkboxPeta = document.getElementById('main-page-map');
            const checkboxSurat = document.getElementById('main-page-wysiwyg');
            if (checkboxPeta) checkboxPeta.checked = halamanUtama === 'map';
            if (checkboxSurat) checkboxSurat.checked = halamanUtama === 'wysiwyg';
        }

        function aturHalamanUtama(view, checked) {
            if (view !== 'map' && view !== 'wysiwyg') {
                throw new Error('Halaman utama tidak valid.');
            }

            const halamanUtama = checked ? view : 'map';
            try {
                localStorage.setItem('halamanUtama', halamanUtama);
            } catch (error) {
                console.error('Gagal menyimpan pilihan halaman utama:', error);
                perbaruiCheckboxHalamanUtama();
                showToast('Gagal menyimpan pilihan halaman utama: ' + error.message);
                return;
            }
            perbaruiCheckboxHalamanUtama();
        }

        function editFieldWysiwyg(fieldId) {
            const fieldLabels = {
                'pemohon-nama': 'Nama Lengkap Pemohon',
                'pemohon-pekerjaan': 'Pekerjaan',
                'pemohon-alamat': 'Alamat Pemohon / KTP',
                'pemohon-hp': 'No. HP / WhatsApp',
                'pemohon-keperluan': 'Keperluan Permohonan',
                'lahan-jalan': 'Jalan / Dusun Lokasi Lahan',
                'lahan-desa-input': 'Desa / Kelurahan Lahan',
                'lahan-kec': 'Kecamatan Lahan',
                'lahan-kab': 'Kabupaten & Provinsi Lahan'
            };
            const input = document.getElementById(fieldId);
            if (!input || !fieldLabels[fieldId]) {
                return showToast('Kolom surat tidak ditemukan.');
            }

            showPrompt(`Edit ${fieldLabels[fieldId]}:`, input.value, function(value) {
                input.value = value.trim();
                input.dispatchEvent(new Event('input', { bubbles: true }));
                renderSuratWysiwyg();
            });
        }

        function renderSuratWysiwyg() {
            const paper = document.getElementById('wysiwyg-paper');
            if (!paper) return;

            const fieldLabels = {
                'pemohon-nama': 'nama',
                'pemohon-pekerjaan': 'pekerjaan',
                'pemohon-alamat': 'alamat',
                'pemohon-hp': 'nomor HP',
                'pemohon-keperluan': 'keperluan',
                'lahan-jalan': 'jalan atau dusun',
                'lahan-desa-input': 'desa atau kelurahan',
                'lahan-kec': 'kecamatan',
                'lahan-kab': 'kabupaten dan provinsi'
            };
            const fieldWajib = new Set(['pemohon-nama', 'pemohon-hp', 'lahan-desa-input']);

            paper.querySelectorAll('[data-wysiwyg-field]').forEach((element) => {
                const fieldId = element.dataset.wysiwygField;
                const input = document.getElementById(fieldId);
                if (!input) return;

                const value = input.value.trim();
                const wajib = fieldWajib.has(fieldId);
                element.textContent = value || `Klik untuk mengisi ${fieldLabels[fieldId]}${wajib ? '*' : ''}`;
                element.classList.toggle('wysiwyg-placeholder', !value);
                element.setAttribute('aria-label', `${fieldLabels[fieldId]}${wajib ? ' wajib diisi' : ''}: ${value || 'belum diisi'}. Klik untuk mengubah.`);
            });

            const dateElement = document.getElementById('wysiwyg-date');
            dateElement.textContent = new Date().toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });

            const labelWilayah = document.getElementById('wysiwyg-label-wilayah');
            labelWilayah.textContent = matchedTipe === 'Desa'
                ? 'Desa'
                : matchedTipe === 'Kelurahan'
                    ? 'Kelurahan'
                    : 'Kelurahan/Desa';

            const rows = document.getElementById('wysiwyg-coordinate-rows');
            rows.replaceChildren();
            if (daftarTitik.length === 0) {
                const emptyRow = document.createElement('tr');
                const emptyCell = document.createElement('td');
                emptyCell.colSpan = 3;
                emptyCell.className = 'wysiwyg-coordinate-empty';
                emptyCell.textContent = 'Belum ada titik koordinat*. Tambahkan titik terlebih dahulu.';
                emptyRow.appendChild(emptyCell);
                rows.appendChild(emptyRow);
            } else {
                daftarTitik.forEach((point, index) => {
                    const row = document.createElement('tr');
                    row.className = 'wysiwyg-coordinate';

                    const numberCell = document.createElement('td');
                    numberCell.textContent = String(index + 1);
                    const coordinateCell = document.createElement('td');
                    coordinateCell.textContent = `${point.lng}, ${point.lat}`;

                    const actionsCell = document.createElement('td');
                    actionsCell.className = 'wysiwyg-point-actions';
                    const editButton = document.createElement('button');
                    editButton.type = 'button';
                    editButton.className = 'wysiwyg-point-action';
                    editButton.textContent = '📝';
                    editButton.title = 'Edit titik';
                    editButton.setAttribute('aria-label', `Edit titik ${point.nama || index + 1}`);
                    editButton.addEventListener('click', () => editTitikSatu(index));

                    const deleteButton = document.createElement('button');
                    deleteButton.type = 'button';
                    deleteButton.className = 'wysiwyg-point-action wysiwyg-point-delete';
                    deleteButton.textContent = '✕';
                    deleteButton.title = 'Hapus titik';
                    deleteButton.setAttribute('aria-label', `Hapus titik ${point.nama || index + 1}`);
                    deleteButton.addEventListener('click', () => hapusTitikSatu(index));

                    actionsCell.append(editButton, deleteButton);
                    row.append(numberCell, coordinateCell, actionsCell);
                    rows.appendChild(row);
                });
            }

            const signature = document.getElementById('wysiwyg-signature');
            signature.replaceChildren();
            if (ttdData) {
                const image = document.createElement('img');
                image.src = ttdData;
                image.alt = 'Tanda tangan pemohon';
                signature.appendChild(image);
                signature.classList.remove('wysiwyg-placeholder');
            } else {
                const placeholder = document.createElement('span');
                placeholder.textContent = 'Klik untuk menambahkan tanda tangan';
                placeholder.className = 'wysiwyg-placeholder';
                signature.appendChild(placeholder);
                signature.classList.add('wysiwyg-placeholder');
            }

            const attachmentPages = document.getElementById('wysiwyg-attachment-pages');
            attachmentPages.replaceChildren();
            daftarFoto.forEach((foto, index) => {
                const page = document.createElement('article');
                page.className = 'wysiwyg-paper wysiwyg-attachment-paper';
                page.setAttribute('aria-label', `Lampiran ${index + 1}`);

                const removeButton = document.createElement('button');
                removeButton.type = 'button';
                removeButton.className = 'wysiwyg-remove-attachment';
                removeButton.textContent = '×';
                removeButton.title = 'Hapus lampiran ini';
                removeButton.setAttribute('aria-label', `Hapus lampiran ${index + 1}`);
                removeButton.addEventListener('click', () => hapusFotoSatu(index));

                const heading = document.createElement('h2');
                heading.className = 'wysiwyg-attachment-heading';
                heading.textContent = `LAMPIRAN ${index + 1}`;

                const owner = document.createElement('div');
                owner.className = 'wysiwyg-attachment-owner';
                owner.textContent = `Pemohon: ${document.getElementById('pemohon-nama').value.trim() || '-'}`;

                const divider = document.createElement('hr');
                divider.className = 'wysiwyg-attachment-divider';

                const imageWrap = document.createElement('div');
                imageWrap.className = 'wysiwyg-attachment-image-wrap';
                const image = document.createElement('img');
                image.src = foto;
                image.alt = `Foto lampiran ${index + 1}`;
                imageWrap.appendChild(image);

                const pageNumber = document.createElement('div');
                pageNumber.className = 'wysiwyg-attachment-page-number';
                pageNumber.textContent = `Halaman ${index + 2}`;

                page.append(removeButton, heading, owner, divider, imageWrap, pageNumber);
                attachmentPages.appendChild(page);
            });
        }

        function handleWysiwygAction(event) {
            if (event.type === 'keydown') {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
            }

            const target = event.target.closest('[data-wysiwyg-field], [data-wysiwyg-signature]');
            if (!target) return;

            if (target.hasAttribute('data-wysiwyg-field')) {
                editFieldWysiwyg(target.dataset.wysiwygField);
            } else {
                bukaModalTandaTangan();
            }
        }

        function toggleMenuPeta() {
            const menu = document.getElementById('map-actions-menu');
            const toggle = document.getElementById('map-actions-toggle');
            if (!menu || !toggle) return;

            menu.hidden = !menu.hidden;
            toggle.setAttribute('aria-expanded', String(!menu.hidden));
        }

        function tutupMenuPeta() {
            const menu = document.getElementById('map-actions-menu');
            const toggle = document.getElementById('map-actions-toggle');
            if (!menu || !toggle) return;

            menu.hidden = true;
            toggle.setAttribute('aria-expanded', 'false');
        }

        function toggleMenuWysiwyg() {
            const menu = document.getElementById('wysiwyg-menu');
            const toggle = document.getElementById('wysiwyg-menu-toggle');
            if (!menu || !toggle) return;

            menu.hidden = !menu.hidden;
            toggle.setAttribute('aria-expanded', String(!menu.hidden));
        }

        function tutupMenuWysiwyg() {
            const menu = document.getElementById('wysiwyg-menu');
            const toggle = document.getElementById('wysiwyg-menu-toggle');
            if (!menu || !toggle) return;

            menu.hidden = true;
            toggle.setAttribute('aria-expanded', 'false');
        }

        function initMap() {
            if (mapInstance) return;

            mapInstance = L.map('map', {
                zoomControl: true,
                rotate: true,
                touchRotate: true,
                rotateControl: false
            }).setView([-2.672878, 118.848438], 13);
            mapInstance.attributionControl.setPrefix(
                '<span class="map-status">' +
                '<span id="map-acc">-</span>m' +
                '<span class="map-status-separator" aria-hidden="true">|</span>' +
                '<svg class="map-satellite-icon" viewBox="0 0 24 24" aria-label="Satelit" role="img">' +
                '<circle cx="12" cy="12" r="2.2" fill="currentColor"></circle>' +
                '<path d="M8.2 8.2 5.5 5.5A2.1 2.1 0 0 0 2.5 8.5l2.7 2.7M15.8 15.8l2.7 2.7a2.1 2.1 0 0 0 3-3l-2.7-2.7" fill="none" stroke="currentColor" stroke-width="1.8"></path>' +
                '<path d="M5.2 18.8 2 22M18.8 5.2 22 2M7 14l-3 3M14 7l3-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>' +
                '</svg>' +
                '<span id="map-sat-status" class="map-signal" role="img" aria-label="Sinyal GPS mencari">' +
                '<span class="map-signal-bar"></span><span class="map-signal-bar"></span>' +
                '<span class="map-signal-bar"></span><span class="map-signal-bar"></span>' +
                '<span class="map-signal-bar"></span></span></span> | ' +
                '<span id="map-crosshair-coordinates" class="map-crosshair-coordinates" title="Koordinat crosshair (longitude, latitude)">—, —</span> | ' +
                '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">Leaflet</a>'
            );
            // Hemat baterai: throttle ~10x/detik saat geser/zoom, hitung final di moveend
            let crosshairTerakhir = 0;
            mapInstance.on('move', () => {
                const sekarang = performance.now();
                if (sekarang - crosshairTerakhir < 100) return;
                crosshairTerakhir = sekarang;
                updateMapCrosshairDistance();
            });
            mapInstance.on('moveend', updateMapCrosshairDistance);
            L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
                maxZoom: 21,
                maxNativeZoom: 20,
                updateWhenIdle: true,
                updateWhenZooming: false,
                keepBuffer: 1,
                attribution: '&copy; Google'
            }).addTo(mapInstance);
            savedPointsLayer = L.layerGroup().addTo(mapInstance);
            savedRecordLayer = L.layerGroup().addTo(mapInstance);
            updateMapPosition();
            updateMapCrosshairDistance();
            renderSavedPointsOnMap();
        }

        function updateMapPosition() {
            const mapAcc = document.getElementById('map-acc');
            const mapSatStatus = document.getElementById('map-sat-status');
            if (mapAcc) mapAcc.innerText = currentAcc || '-';
            if (mapSatStatus) {
                const level = tingkatSinyalGPS(currentAcc);
                const labelSinyal = currentAcc === null
                    ? 'Sinyal GPS sedang dicari'
                    : `Kekuatan sinyal GPS: ${level} dari 5`;
                mapSatStatus.setAttribute('aria-label', labelSinyal);
                mapSatStatus.querySelectorAll('.map-signal-bar').forEach((bar, index) => {
                    bar.classList.toggle('is-active', index < level);
                });
            }
            if (!mapInstance || !currentLat || !currentLng) return;

            const position = [Number(currentLat), Number(currentLng)];
            if (!currentMarker) {
                const puckIcon = L.divIcon({
                    className: 'gps-puck-marker',
                    html: '<div class="gps-puck" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M20 3 30 28 20 22 10 28Z"></path><circle cx="20" cy="21" r="5"></circle></svg></div>',
                    iconSize: [40, 40],
                    iconAnchor: [20, 20]
                });
                currentMarker = L.marker(position, {
                    icon: puckIcon,
                    keyboard: false,
                    rotateWithView: true
                })
                    .addTo(mapInstance)
                    .bindPopup('Lokasi GPS aktif');
            } else {
                currentMarker.setLatLng(position);
            }
            perbaruiArahPuck();
            updateMapCrosshairDistance();

            if (!mapHasCentered) {
                mapInstance.setView(position, 18);
                mapHasCentered = true;
            }
        }

        function updateMapCrosshairDistance() {
            const distanceLabel = document.getElementById('map-crosshair-distance');
            if (!mapInstance) {
                if (distanceLabel) distanceLabel.textContent = '— m';
                return;
            }

            const center = mapInstance.getCenter();
            const coordinateLabel = document.getElementById('map-crosshair-coordinates');
            if (coordinateLabel) {
                coordinateLabel.textContent = `${center.lng.toFixed(6)}, ${center.lat.toFixed(6)}`;
            }

            if (!distanceLabel || !Number.isFinite(Number(currentLat)) || !Number.isFinite(Number(currentLng))) {
                if (distanceLabel) distanceLabel.textContent = '— m';
                return;
            }

            const gpsPosition = L.latLng(Number(currentLat), Number(currentLng));
            const distanceMeters = mapInstance.distance(center, gpsPosition);
            distanceLabel.textContent = `${Math.round(distanceMeters).toLocaleString((window.I18N && I18N.locale) || 'id-ID')} m`;
            distanceLabel.title = `Jarak crosshair ke lokasi saya: ${Math.round(distanceMeters)} m`;
        }

        function tingkatSinyalGPS(akurasi) {
            if (!Number.isFinite(Number(akurasi)) || akurasi === null) return 0;
            if (akurasi <= 5) return 5;
            if (akurasi <= 12) return 4;
            if (akurasi <= 25) return 3;
            if (akurasi <= 50) return 2;
            return 1;
        }

        function perbaruiArahPuck() {
            const puck = currentMarker && currentMarker.getElement()
                ? currentMarker.getElement().querySelector('.gps-puck')
                : null;
            if (!puck) return;
            puck.classList.toggle('gps-puck--oriented', currentHeading !== null);
            if (currentHeading === null) return;
            puck.style.transform = `rotate(${currentHeading}deg)`;
            puck.setAttribute('aria-label', `Arah kompas ${Math.round(currentHeading)} derajat`);
        }

        let kompasUpdateTerakhir = 0;
        function tanganiArahPerangkat(event) {
            let heading = Number.isFinite(event.webkitCompassHeading)
                ? event.webkitCompassHeading
                : event.absolute && Number.isFinite(event.alpha)
                    ? 360 - event.alpha
                    : null;
            if (heading === null) return;
            const sekarang = performance.now();
            if (sekarang - kompasUpdateTerakhir < 150) return; // maks ~6x/detik
            const baru = ((heading % 360) + 360) % 360;
            if (currentHeading !== null) {
                let selisih = Math.abs(baru - currentHeading);
                selisih = Math.min(selisih, 360 - selisih);
                if (selisih < 3) return; // abaikan jitter kecil
            }
            kompasUpdateTerakhir = sekarang;
            currentHeading = baru;
            perbaruiArahPuck();
        }

        // Pasang/lepas listener sensor (idempotent). Hanya berlaku jika izin kompas sudah diberikan.
        function setKompasAktif(aktif) {
            if (!compassStarted) return;
            window.removeEventListener('deviceorientation', tanganiArahPerangkat);
            window.removeEventListener('deviceorientationabsolute', tanganiArahPerangkat);
            if (aktif) {
                window.addEventListener('deviceorientation', tanganiArahPerangkat);
                window.addEventListener('deviceorientationabsolute', tanganiArahPerangkat);
            }
        }

        function petaSedangTampil() {
            const mapView = document.getElementById('map-view');
            return !!mapView && !mapView.classList.contains('view-hidden');
        }

        async function aktifkanKompas() {
            if (compassStarted) return true;
            if (!window.isSecureContext) {
                showToast('Kompas memerlukan koneksi aman (HTTPS) dan izin sensor perangkat.');
                return false;
            }
            if (!window.DeviceOrientationEvent) {
                showToast('Perangkat ini tidak menyediakan sensor kompas.');
                return false;
            }

            try {
                if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
                    const izin = await window.DeviceOrientationEvent.requestPermission();
                    if (izin !== 'granted') {
                        showToast('Izin kompas tidak diberikan. Aktifkan izin sensor gerak untuk menggunakan kompas.');
                        return false;
                    }
                }
                window.addEventListener('deviceorientation', tanganiArahPerangkat);
                window.addEventListener('deviceorientationabsolute', tanganiArahPerangkat);
                compassStarted = true;
                return true;
            } catch (error) {
                console.error('Gagal mengaktifkan sensor kompas:', error);
                showToast('Kompas tidak dapat diaktifkan: ' + error.message);
                return false;
            }
        }

        async function pusatkanPetaKeGPS() {
            await aktifkanKompas();
            if (!currentLat || !currentLng) return showToast('Tunggu hingga sinyal GPS terunci!');
            initMap();
            mapInstance.setBearing(0);
            mapInstance.setView([Number(currentLat), Number(currentLng)], 18);
            if (currentMarker) {
                currentMarker.openPopup();
                setTimeout(() => currentMarker.closePopup(), 2000);
            }
        }

        function buatKontenPopupTitik(nama, lng, lat, akurasi, index) {
            const popup = document.createElement('div');
            popup.className = 'map-point-popup';
            popup.addEventListener('click', (event) => {
                L.DomEvent.stopPropagation(event);
                editTitikSatu(index, true);
            });

            const title = document.createElement('strong');
            title.textContent = nama || `Titik ${index + 1}`;

            const coordinates = document.createElement('div');
            coordinates.textContent = `${lng}, ${lat}`;

            const accuracy = document.createElement('div');
            accuracy.textContent = `Akurasi: ${akurasi == null ? '-' : akurasi} m`;

            popup.append(title, coordinates, accuracy);
            return popup;
        }

        function renderSavedPointsOnMap() {
            if (savedRecordLayer) savedRecordLayer.clearLayers();
            if (!savedPointsLayer) return;
            savedPointsLayer.clearLayers();
            daftarTitik.forEach((t, index) => {
                const marker = L.marker([Number(t.lat), Number(t.lng)], {
                    rotateWithView: true
                })
                    .bindTooltip(t.nama || `Titik ${index + 1}`, {
                        permanent: true,
                        direction: 'top',
                        offset: [0, -28],
                        className: 'map-point-label'
                    })
                    .bindPopup(buatKontenPopupTitik(t.nama, t.lng, t.lat, t.acc, index));
                marker.addTo(savedPointsLayer);
            });
        }

        function simpanTitikDariPeta() {
            if (!mapInstance) return showToast('Peta belum siap.');
            const center = mapInstance.getCenter();
            simpanTitikDenganKoordinat(center.lat, center.lng, currentAcc || '-');
        }

        function simpanTitikDariPetaDenganNama() {
            if (!mapInstance) return showToast('Peta belum siap.');
            if (daftarTitik.length === 0) {
                return showToast('Belum ada titik untuk disimpan.');
            }

            if (dataTersimpanAktif && !dataTersimpanDihapus) {
                bukaDialogPilihanSimpanData((mode, labelBaru) => {
                    simpanPerubahanDataTersimpan(mode, labelBaru, null);
                });
                return;
            }

            showPrompt('Masukkan nama untuk data tersimpan:', '', function (nama) {
                const namaData = nama.trim();
                if (!namaData) return showToast('Nama wajib diisi.');

                const waktuAmbil = new Date();
                const titik = daftarTitik.map((item, index) => ({
                    no_titik: index + 1,
                    longitude: Number(item.lng),
                    latitude: Number(item.lat),
                    akurasi: Number(item.acc) || 0,
                    waktu_ambil: gabungTanggalJam(item.waktu)
                }));

                buatIdSurat().then((idSurat) => {
                    const recordSurat = {
                        id_surat: idSurat,
                        tanggal_dibuat: waktuAmbil.toISOString(),
                        nama_data: namaData,
                        nama_pemohon: namaData,
                        pekerjaan: '',
                        no_hp: '',
                        alamat_ktp: '',
                        keperluan: '',
                        jalan_dusun: '',
                        desa: '',
                        kecamatan: '',
                        kabupaten: '',
                        ttd_id: '',
                        titik
                    };
                    return dbSimpanSurat(recordSurat).then(() => recordSurat);
                }).then((recordSurat) => {
                    tandaiDataTersimpanAktif(recordSurat);
                    showToast(`✅ ${titik.length} titik berhasil disimpan dengan nama "${namaData}".`);
                }).catch((err) => {
                    console.error('Gagal menyimpan data titik ke Data Tersimpan:', err);
                    showToast('Gagal menyimpan data titik: ' + err.message);
                });
            });
        }

        // ============================================
        // FUNGSI MANAJEMEN TITIK
        // ============================================
        function buatTeksKoordinat() {
            if (daftarTitik.length === 0) {
                return null;
            }

            const nama = document.getElementById("pemohon-nama").value.trim();
            const pekerjaan = document.getElementById("pemohon-pekerjaan").value.trim();
            const alamat = document.getElementById("pemohon-alamat").value.trim();
            const hp = document.getElementById("pemohon-hp").value.trim();
            const keperluan = document.getElementById("pemohon-keperluan").value.trim();

            const jalan = document.getElementById("lahan-jalan").value.trim();
            const desa = document.getElementById("lahan-desa-input").value.trim();
            const kec = document.getElementById("lahan-kec").value.trim();
            const kab = document.getElementById("lahan-kab").value.trim();

            let teksSalinan = "SURAT PERMOHONAN TELAAH\n";
            teksSalinan += "[DATA PEMOHON]\n";
            teksSalinan += `Nama Lengkap : ${nama || "-"}\n`;
            teksSalinan += `Pekerjaan    : ${pekerjaan || "-"}\n`;
            teksSalinan += `Alamat KTP   : ${alamat || "-"}\n`;
            teksSalinan += `No. HP/WA    : ${hp || "-"}\n`;
            teksSalinan += `Keperluan    : ${keperluan || "-"}\n\n`;

            teksSalinan += "[LOKASI LAHAN]\n";
            teksSalinan += `Jalan/Dusun  : ${jalan || "-"}\n`;
            teksSalinan += `Desa/Kel.    : ${desa ? toProperCase(desa) : "-"}\n`;
            teksSalinan += `Kecamatan    : ${kec || "-"}\n`;
            teksSalinan += `Kab/Prov     : ${kab || "-"}\n\n`;
           
            teksSalinan += "[DAFTAR TITIK KOORDINAT]\n";
            daftarTitik.forEach((t, i) => {
                teksSalinan += `${i + 1}. ${t.nama}\n`;
                teksSalinan += `   Koordinat : ${t.lng}, ${t.lat}\n`;
                teksSalinan += `   Akurasi   : ±${t.acc}m\n`;
                teksSalinan += `   Waktu     : ${t.waktu}\n\n`;
            });

            return teksSalinan;
        }

        function copyKoordinat() {
            const teksSalinan = buatTeksKoordinat();
            if (!teksSalinan) return showToast("Belum ada titik tersimpan di dalam log!");

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(teksSalinan).then(() => {
                    showToast("✅ Semua data berhasil disalin ke clipboard!");
                }).catch(() => fallbackCopy(teksSalinan));
            } else {
                fallbackCopy(teksSalinan);
            }
        }

        function shareKoordinat() {
            const teksSalinan = buatTeksKoordinat();
            if (!teksSalinan) return showToast("Belum ada titik tersimpan di dalam log!");

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(teksSalinan).catch(() => fallbackCopy(teksSalinan));
            } else {
                fallbackCopy(teksSalinan);
            }

            if (!navigator.share) {
                return showToast("Fitur berbagi tidak didukung oleh browser ini.");
            }

            navigator.share({
                title: "Data Titik Koordinat",
                text: teksSalinan
            }).catch((error) => {
                if (error.name !== "AbortError") {
                    showToast("Gagal membuka menu berbagi: " + error.message);
                }
            });
        }

        function copyKoordinatAktif() {
            if (!currentLng || !currentLat) return showToast("Tunggu hingga sinyal GPS terunci!");

            const teksAktif = `${currentLng}, ${currentLat}`;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(teksAktif).then(() => {
                    showToast("Koordinat aktif berhasil disalin:\n" + teksAktif);
                }).catch(() => fallbackCopy(teksAktif));
            } else {
                fallbackCopy(teksAktif);
            }
        }

        function fallbackCopy(text) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand('copy');
                showToast("Koordinat berhasil disalin:\n" + text);
            } catch (e) {
                showToast("Gagal menyalin otomatis:\n" + text);
            }
            document.body.removeChild(ta);
        }

        function simpanTitik() {
    if (!currentLat || !currentLng) {
        showToast("Tunggu GPS mendapat sinyal terlebih dahulu!");
        return false;
    }

    return simpanTitikDenganKoordinat(currentLat, currentLng, currentAcc);
}

        function simpanTitikDenganKoordinat(lat, lng, acc, nama) {
    if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) {
        showToast("Koordinat titik tidak valid!");
        return false;
    }

    const titik = {
        nama: nama || `Titik ${nomorTitikBerikutnya()}`,
        lat: Number(lat).toFixed(6),
        lng: Number(lng).toFixed(6),
        acc: acc,
        waktu: new Date().toLocaleTimeString()
    };

    daftarTitik.push(titik);
    autoSaveData();  // ✅ Simpan ke localStorage
    updateTampilanLog();  // ✅ Update display
    renderSavedPointsOnMap();
    return true;
}

        function nomorTitikBerikutnya() {
    const nomorTerbesar = daftarTitik.reduce((terbesar, titik) => {
        const cocok = String(titik.nama || '').match(/^Titik\s+(\d+)$/i);
        return cocok ? Math.max(terbesar, Number(cocok[1])) : terbesar;
    }, 0);
    return nomorTerbesar + 1;
}

        function editTitikSatu(index, dariPeta = false) {
    const t = daftarTitik[index];
    if (!t) return showToast('Titik tidak ditemukan.');
            const hapusTitik = () => hapusTitikSatu(index, dariPeta);

    showPrompt("Edit Nama Titik:", t.nama, function (namaBaru) {
        if (!namaBaru || namaBaru.trim() === "") return;

        const nilaiAwal = `${t.lng}, ${t.lat}`;
        showPrompt("Edit Koordinat (Format: Longitude, Latitude):", nilaiAwal, function (koordinatBaru) {
            if (!koordinatBaru || !koordinatBaru.includes(",")) {
                return showToast("Format salah! Gunakan pemisah koma.\nContoh: 118.848438, -2.672878");
            }

            const parts = koordinatBaru.split(",");
            const lngBaru = parts[0].trim();
            const latBaru = parts[1].trim();

            if (isNaN(lngBaru) || isNaN(latBaru)) {
                return showToast("Angka Longitude atau Latitude tidak valid!");
            }

            daftarTitik[index].nama = namaBaru.replace(/,/g, " ");
            daftarTitik[index].lng = lngBaru;
            daftarTitik[index].lat = latBaru;

            autoSaveData();  // ✅ Simpan ke localStorage
            updateTampilanLog();  // ✅ Gunakan nama fungsi yang benar
            renderSuratWysiwyg();
        }, hapusTitik);
    }, hapusTitik);
}
        function hapusTitikSatu(index, dariPeta = false) {
    const t = daftarTitik[index];
    showConfirm(`Apakah Anda yakin ingin menghapus "${t.nama}"?`, function () {
        if (dariPeta) tandaiDataTersimpanDihapus();
        daftarTitik.splice(index, 1);
        autoSaveData();  // ✅ Simpan ke localStorage
        showToast("Titik dihapus")
        updateTampilanLog();  // ✅ Update display
        renderSuratWysiwyg();
    });
}

        function updateTampilanLog(renderMapPoints = true) {
            const logDiv = document.getElementById("log");
            if (daftarTitik.length === 0) {
                logDiv.innerHTML = "Belum ada titik tersimpan.";
                if (renderMapPoints) {
                    renderSavedPointsOnMap();
                } else if (savedPointsLayer) {
                    savedPointsLayer.clearLayers();
                }
                return;
            }
            let html = "";
            daftarTitik.forEach((t, i) => {
                html += `
                <div class="log-item">
                    <span><b>${i + 1}. ${t.nama}</b>: ${t.lng}, ${t.lat} (${t.acc}m)</span>
                    <div style="display:flex; gap:10px; align-items:center;">
                        <button onclick="editTitikSatu(${i}, true)" style="border:none; background:none; cursor:pointer; font-size:16px; padding:0;" title="Edit Titik">📝</button>
                        <button onclick="hapusTitikSatu(${i}, true)" style="border:none; background:none; cursor:pointer; color:#ef4444; font-size:16px; font-weight:bold; padding:0;" title="Hapus Titik">✕</button>
                    </div>
                </div>`;
            });
            logDiv.innerHTML = html;
            if (renderMapPoints) {
                renderSavedPointsOnMap();
            } else if (savedPointsLayer) {
                savedPointsLayer.clearLayers();
            }
        }

        function hapusSemuaTitik(tetapDiPeta = false) {
    if (daftarTitik.length === 0) {
        showToast('Belum ada titik yang bisa dihapus.');
        return;
    }

    showConfirm("Yakin ingin menghapus semua titik?", function() {
        if (tetapDiPeta) tandaiDataTersimpanDihapus();
        daftarTitik = [];
        localStorage.removeItem('daftarTitik');
        updateTampilanLog();

        if (!tetapDiPeta) {
            mulaiSuratBaru();
        }
    });
}
        // ============================================
        // FUNGSI TANDA TANGAN (KANVAS, KAMERA, GALERI)
        // ============================================
        let isDrawing = false;
        let lastX = 0, lastY = 0;
        let canvas, ctx;

        function bukaModalTandaTangan() {
            const modal = document.getElementById('modal-ttd');
            const editorModal = document.getElementById('modal-editor-ttd');
            if (modal.parentElement !== document.body) document.body.appendChild(modal);
            if (editorModal.parentElement !== document.body) document.body.appendChild(editorModal);
            modal.style.display = 'flex';
            setTimeout(() => initCanvas(), 100);
        }

        function tutupModalTtd() {
            document.getElementById('modal-ttd').style.display = 'none';
        }

        function initCanvas() {
            canvas = document.getElementById('canvas-ttd');
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * (window.devicePixelRatio || 1);
            canvas.height = rect.height * (window.devicePixelRatio || 1);
            ctx = canvas.getContext('2d');
            ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, rect.width, rect.height);
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 2.5;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            canvas.addEventListener('mousedown', startDrawing);
            canvas.addEventListener('mousemove', draw);
            canvas.addEventListener('mouseup', stopDrawing);
            canvas.addEventListener('mouseleave', stopDrawing);
            canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
            canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
            canvas.addEventListener('touchend', stopDrawing, { passive: false });
        }

        function startDrawing(e) {
            isDrawing = true;
            const pos = getCanvasPosition(e);
            lastX = pos.x;
            lastY = pos.y;
        }

        function draw(e) {
            if (!isDrawing) return;
            const pos = getCanvasPosition(e);
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            lastX = pos.x;
            lastY = pos.y;
        }

        function stopDrawing() { isDrawing = false; }

        function handleTouchStart(e) {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            const pos = { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
            isDrawing = true;
            lastX = pos.x;
            lastY = pos.y;
        }

        function handleTouchMove(e) {
            e.preventDefault();
            if (!isDrawing) return;
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            const pos = { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            lastX = pos.x;
            lastY = pos.y;
        }

        function getCanvasPosition(e) {
            const rect = canvas.getBoundingClientRect();
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }

        function hapusKanvas() {
            const rect = canvas.getBoundingClientRect();
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, rect.width, rect.height);
        }

        function simpanDariKanvas() {
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            let isEmpty = true;
            for (let i = 0; i < data.length; i += 4) {
                if (data[i] < 250 || data[i+1] < 250 || data[i+2] < 250) {
                    isEmpty = false;
                    break;
                }
            }
            if (isEmpty) {
                showToast('Harap tulis tanda tangan terlebih dahulu!');
                return;
            }

            const dataUrl = canvas.toDataURL('image/png');
            const img = new Image();
            img.onload = function() {
                const compressedCanvas = document.createElement('canvas');
                const maxWidth = 400, maxHeight = 150;
                let width = img.width, height = img.height;
                if (width > height) {
                    if (width > maxWidth) {
                        height = Math.round(height * maxWidth / width);
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width = Math.round(width * maxHeight / height);
                        height = maxHeight;
                    }
                }
                compressedCanvas.width = width;
                compressedCanvas.height = height;
                const compressedCtx = compressedCanvas.getContext('2d');
                compressedCtx.fillStyle = 'white';
                compressedCtx.fillRect(0, 0, width, height);
                compressedCtx.drawImage(img, 0, 0, width, height);
                ttdData = compressedCanvas.toDataURL('image/jpeg', 0.9);
                tampilkanPreviewTtd();
                tutupModalTtd();
                showToast('✅ Tanda tangan berhasil disimpan!');
            };
            img.src = dataUrl;
        }

        function ambilFotoTtdDariKamera() {
            tutupModalTtd();
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.setAttribute('capture', 'environment');
            input.onchange = function(event) { prosesFotoTtd(event); };
            input.click();
        }

        function ambilFotoTtdDariGaleri() {
            tutupModalTtd();
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/png, image/jpeg, image/jpg';
            input.removeAttribute('capture');
            input.onchange = function(event) { prosesFotoTtd(event); };
            input.click();
        }

        // ============================================
        // FUNGSI EDITOR FOTO (CROP & ENHANCE)
        // ============================================
        function bukaEditorFoto(dataUrl) {
            fotoAsli = dataUrl;
            fotoSementara = dataUrl;

            const modal = document.getElementById('modal-editor-ttd');
            modal.style.display = 'flex';

            setTimeout(() => {
                initEditorCanvas();
            }, 100);
        }

        function tutupEditor() {
            document.getElementById('modal-editor-ttd').style.display = 'none';
            fotoAsli = null;
            fotoSementara = null;
        }

        function initEditorCanvas() {
            editorCanvas = document.getElementById('canvas-editor-ttd');
            const container = editorCanvas.parentElement;
            const maxWidth = container.clientWidth - 4;
            const maxHeight = 350;

            const img = new Image();
            img.onload = function() {
                let width = img.width;
                let height = img.height;

                const scale = Math.min(maxWidth / width, maxHeight / height);
                const displayW = width * scale;
                const displayH = height * scale;

                editorCanvas.width = displayW;
                editorCanvas.height = displayH;

                editorCtx = editorCanvas.getContext('2d');
                editorCtx.drawImage(img, 0, 0, displayW, displayH);

                // Inisialisasi crop area (default: 80% dari gambar, di tengah)
                cropX = displayW * 0.1;
                cropY = displayH * 0.1;
                cropW = displayW * 0.8;
                cropH = displayH * 0.8;

                gambarCropArea();

                // Event untuk drag
                editorCanvas.addEventListener('mousedown', mulaiDrag);
                editorCanvas.addEventListener('mousemove', drag);
                editorCanvas.addEventListener('mouseup', stopDrag);
                editorCanvas.addEventListener('mouseleave', stopDrag);
                editorCanvas.addEventListener('touchstart', touchMulaiDrag, { passive: false });
                editorCanvas.addEventListener('touchmove', touchDrag, { passive: false });
                editorCanvas.addEventListener('touchend', stopDrag, { passive: false });
            };
            img.src = fotoSementara;
        }

        function gambarCropArea() {
            const img = new Image();
            img.onload = function() {
                // Bersihkan canvas
                editorCtx.clearRect(0, 0, editorCanvas.width, editorCanvas.height);

                // Gambar foto
                editorCtx.drawImage(img, 0, 0, editorCanvas.width, editorCanvas.height);

                // Buat overlay gelap di LUAR area crop
                editorCtx.save();
                editorCtx.beginPath();
                editorCtx.rect(cropX, cropY, cropW, cropH);
                editorCtx.rect(0, 0, editorCanvas.width, editorCanvas.height);
                editorCtx.clip('evenodd');

                editorCtx.fillStyle = 'rgba(0, 0, 0, 0.4)';
                editorCtx.fillRect(0, 0, editorCanvas.width, editorCanvas.height);
                editorCtx.restore();

                // Gambar border crop
                editorCtx.strokeStyle = '#00ff00';
                editorCtx.lineWidth = 2;
                editorCtx.setLineDash([5, 5]);
                editorCtx.strokeRect(cropX, cropY, cropW, cropH);
                editorCtx.setLineDash([]);

                // Gambar handle di sudut
                const handles = [
                    [cropX, cropY],
                    [cropX + cropW, cropY],
                    [cropX, cropY + cropH],
                    [cropX + cropW, cropY + cropH]
                ];
                handles.forEach(([x, y]) => {
                    editorCtx.fillStyle = '#00ff00';
                    editorCtx.beginPath();
                    editorCtx.arc(x, y, 6, 0, Math.PI * 2);
                    editorCtx.fill();
                    editorCtx.strokeStyle = 'white';
                    editorCtx.lineWidth = 2;
                    editorCtx.stroke();
                });
            };
            img.src = fotoSementara;
        }

        function mulaiDrag(e) {
            const rect = editorCanvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const scaleX = editorCanvas.width / rect.width;
            const scaleY = editorCanvas.height / rect.height;
            const canvasX = x * scaleX;
            const canvasY = y * scaleY;

            const handles = [
                { x: cropX, y: cropY, type: 'nw' },
                { x: cropX + cropW, y: cropY, type: 'ne' },
                { x: cropX, y: cropY + cropH, type: 'sw' },
                { x: cropX + cropW, y: cropY + cropH, type: 'se' }
            ];

            let found = false;
            for (let h of handles) {
                if (Math.abs(canvasX - h.x) < 15 && Math.abs(canvasY - h.y) < 15) {
                    dragType = 'resize';
                    dragStartX = canvasX;
                    dragStartY = canvasY;
                    found = true;
                    break;
                }
            }

            if (!found && canvasX >= cropX && canvasX <= cropX + cropW &&
                canvasY >= cropY && canvasY <= cropY + cropH) {
                dragType = 'move';
                dragStartX = canvasX - cropX;
                dragStartY = canvasY - cropY;
                found = true;
            }

            isDragging = found;
        }

        function drag(e) {
            if (!isDragging) return;
            e.preventDefault();

            const rect = editorCanvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const scaleX = editorCanvas.width / rect.width;
            const scaleY = editorCanvas.height / rect.height;
            const canvasX = x * scaleX;
            const canvasY = y * scaleY;

            if (dragType === 'move') {
                let newX = canvasX - dragStartX;
                let newY = canvasY - dragStartY;
                newX = Math.max(0, Math.min(newX, editorCanvas.width - cropW));
                newY = Math.max(0, Math.min(newY, editorCanvas.height - cropH));
                cropX = newX;
                cropY = newY;
            } else if (dragType === 'resize') {
                const newW = Math.max(20, canvasX - cropX);
                const newH = Math.max(20, canvasY - cropY);
                cropW = Math.min(newW, editorCanvas.width - cropX);
                cropH = Math.min(newH, editorCanvas.height - cropY);
            }

            gambarCropArea();
        }

        function stopDrag() {
            isDragging = false;
        }

        function touchMulaiDrag(e) {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousedown', {
                clientX: touch.clientX,
                clientY: touch.clientY
            });
            mulaiDrag(mouseEvent);
        }

        function touchDrag(e) {
            e.preventDefault();
            const touch = e.touches[0];
            const mouseEvent = new MouseEvent('mousemove', {
                clientX: touch.clientX,
                clientY: touch.clientY
            });
            drag(mouseEvent);
        }

        function terapkanCrop() {
            if (!fotoSementara) return;

            const img = new Image();
            img.onload = function() {
                const scaleX = img.width / editorCanvas.width;
                const scaleY = img.height / editorCanvas.height;

                const cropCanvas = document.createElement('canvas');
                const cropWidth = cropW * scaleX;
                const cropHeight = cropH * scaleY;
                cropCanvas.width = cropWidth;
                cropCanvas.height = cropHeight;

                const cropCtx = cropCanvas.getContext('2d');
                cropCtx.drawImage(
                    img,
                    cropX * scaleX, cropY * scaleY, cropWidth, cropHeight,
                    0, 0, cropWidth, cropHeight
                );

                fotoSementara = cropCanvas.toDataURL('image/jpeg', 0.95);

                cropX = 0;
                cropY = 0;
                cropW = 1;
                cropH = 1;

                initEditorCanvasTanpaCrop();

                showToast('✅ Crop berhasil diterapkan!');
            };
            img.src = fotoSementara;
        }

        function initEditorCanvasTanpaCrop() {
            editorCanvas = document.getElementById('canvas-editor-ttd');
            const container = editorCanvas.parentElement;
            const maxWidth = container.clientWidth - 4;
            const maxHeight = 350;

            const img = new Image();
            img.onload = function() {
                let width = img.width;
                let height = img.height;

                const scale = Math.min(maxWidth / width, maxHeight / height);
                const displayW = width * scale;
                const displayH = height * scale;

                editorCanvas.width = displayW;
                editorCanvas.height = displayH;

                editorCtx = editorCanvas.getContext('2d');
                editorCtx.drawImage(img, 0, 0, displayW, displayH);

                fotoSementara = editorCanvas.toDataURL('image/jpeg', 0.95);
            };
            img.src = fotoSementara;
        }

        function enhanceFoto() {
    if (!editorCanvas || !editorCtx) {
        showToast('Silakan unggah foto terlebih dahulu!');
        return;
    }

    try {
        let imgData = editorCtx.getImageData(0, 0, editorCanvas.width, editorCanvas.height);
        let data = imgData.data;

        // ============================================
        // KONFIGURASI ENHANCE (Sesuaikan kebutuhan)
        // ============================================
        // threshold    : Semakin TINGGI = background semakin bersih putih
        //                Semakin RENDAH = tanda tangan semakin tebal
        //                REKOMENDASI: 170 - 200 (default: 185)
        //
        // brightness   : Semakin TINGGI = background semakin terang
        //                REKOMENDASI: 1.2 - 1.5 (default: 1.35)
        //
        // contrast     : Semakin TINGGI = perbedaan hitam-putih semakin tajam
        //                REKOMENDASI: 1.1 - 1.4 (default: 1.2)
        //
        // blackFloor   : Piksel di bawah nilai ini dijamin jadi HITAM PEKAT
        //                REKOMENDASI: 60 - 100 (default: 80)
        // ============================================
        
        const threshold  = 205;   // Naikkan jika background masih kotor, turunkan jika ttd hilang
        const brightness = 1.5;  // Naikkan jika background masih abu, turunkan jika ttd pudar
        const contrast   = 1.2;   // Naikkan untuk hasil lebih "tajam", turunkan untuk lebih halus
        const blackFloor = 80;    // Jarak "aman" antara hitam dan putih (menjaga detail ttd)

        for (let i = 0; i < data.length; i += 4) {
            // Konversi ke grayscale
            let gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];

            // Step 1: Terangkan & kontras (background jadi lebih terang)
            gray = ((gray / 255 - 0.5) * contrast + 0.5) * 255;
            gray = gray * brightness;
            gray = Math.min(255, Math.max(0, gray));

            // Step 2: Adaptive threshold (tidak hanya hitam/putih murni)
            if (gray > threshold) {
                // Background -> PUTIH BERSIH
                data[i] = 255;
                data[i + 1] = 255;
                data[i + 2] = 255;
            } else if (gray < blackFloor) {
                // Tinta tanda tangan -> HITAM PEKAT
                data[i] = 0;
                data[i + 1] = 0;
                data[i + 2] = 0;
            } else {
                // Area transisi (detail tipis ttd) -> gradasi abu
                // Ini yang menjaga tanda tangan tidak "hilang"
                const factor = (threshold - gray) / (threshold - blackFloor); // 0.0 - 1.0
                const intensity = Math.round(255 - (factor * 255));
                data[i] = intensity;
                data[i + 1] = intensity;
                data[i + 2] = intensity;
            }
        }

        editorCtx.putImageData(imgData, 0, 0);
        fotoSementara = editorCanvas.toDataURL('image/jpeg', 0.95);

        showToast('✅ Enhance selesai! Background putih, tanda tangan tetap tajam.');
    } catch (error) {
        console.error('Gagal memproses gambar:', error);
        showToast('Terjadi kesalahan saat memproses gambar: ' + error.message);
    }
}

        function resetEditor() {
            if (fotoAsli) {
                fotoSementara = fotoAsli;
                initEditorCanvas();
                showToast('↺ Foto direset ke semula');
            }
        }

        function simpanDariEditor() {
            if (fotoSementara) {
                ttdData = fotoSementara;
                tampilkanPreviewTtd();
                tutupEditor();
                showToast('✅ Tanda tangan hasil edit berhasil disimpan!');
            }
        }

        // ============================================
        // FUNGSI PROSES FOTO TTD
        // ============================================
        function prosesFotoTtd(event) {
            const file = event.target.files[0];
            if (!file) return;

            kompresFoto(file, 800, 600, 0.8)
                .then(dataUrl => {
                    bukaEditorFoto(dataUrl);
                })
                .catch(err => showToast('Gagal memproses foto: ' + err.message));
        }

        function tampilkanPreviewTtd() {
            ttdDihapus = false;
            ttdAktifId = '';
            const container = document.getElementById('preview-ttd');
            const imgPreview = document.getElementById('img-preview-ttd');
            if (ttdData) {
                imgPreview.src = ttdData;
                container.style.display = 'block';
            } else {
                container.style.display = 'none';
            }
            renderSuratWysiwyg();
        }

        function hapusTandaTangan() {
            showConfirm('Apakah Anda yakin ingin menghapus tanda tangan?', function() {
                ttdData = null;
                ttdDihapus = true;
                ttdAktifId = '';
                document.getElementById('preview-ttd').style.display = 'none';
                renderSuratWysiwyg();
                showToast('Tanda tangan telah dihapus.');
            });
        }

        function kompresFoto(file, maxWidth, maxHeight, quality) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = new Image();
                    img.onload = function() {
                        let width = Number(img.naturalWidth || img.width);
                        let height = Number(img.naturalHeight || img.height);

                        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
                            reject(new Error('Ukuran gambar tidak valid'));
                            return;
                        }

                        if (width > height) {
                            if (width > maxWidth) {
                                height = Math.round(height * maxWidth / width);
                                width = maxWidth;
                            }
                        } else {
                            if (height > maxHeight) {
                                width = Math.round(width * maxHeight / height);
                                height = maxHeight;
                            }
                        }
                        const canvas = document.createElement('canvas');
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        if (!ctx) {
                            reject(new Error('Canvas 2D tidak tersedia pada perangkat ini'));
                            return;
                        }

                        ctx.fillStyle = 'white';
                        ctx.fillRect(0, 0, width, height);
                        ctx.drawImage(img, 0, 0, width, height);

                        const jpegData = canvas.toDataURL('image/jpeg', quality);
                        if (!jpegData || !jpegData.startsWith('data:image/jpeg;base64,')) {
                            reject(new Error('Gagal mengubah gambar menjadi JPEG'));
                            return;
                        }

                        resolve(jpegData);
                    };
                    img.onerror = function() { reject(new Error('Gagal memuat gambar')); };
                    img.src = e.target.result;
                };
                reader.onerror = function() { reject(new Error('Gagal membaca file')); };
                reader.readAsDataURL(file);
            });
        }

        // ============================================
        // FUNGSI FOTO DOKUMENTASI
        // ============================================
        function tampilkanPilihanFoto() {
            document.getElementById('modal-pilih-foto').style.display = 'flex';
        }

        function tutupPilihanFoto() {
            document.getElementById('modal-pilih-foto').style.display = 'none';
        }

        function ambilDariKamera() {
            tutupPilihanFoto();
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.setAttribute('capture', 'environment');
            input.onchange = function(event) { prosesFileFoto(event); };
            input.click();
        }

        function ambilDariGaleri() {
            tutupPilihanFoto();
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/png, image/jpeg, image/jpg, image/webp';
            input.multiple = true;
            input.removeAttribute('capture');
            input.onchange = function(event) { prosesFileFoto(event); };
            input.click();
        }

        function prosesFileFoto(event) {
            const files = Array.from(event.target.files || []);
            if (files.length === 0) return;

            // SEMUA foto dokumentasi dikonversi menjadi JPEG terlebih dahulu.
            // Ini mencegah PNG/WebP/format lain dikirim ke jsPDF sebagai JPEG
            // dan mencegah ukuran gambar menjadi NaN/0 pada WebView/APK.
            const promises = files.map(file =>
                kompresFoto(file, 1200, 1200, 0.8)
            );

            Promise.all(promises)
                .then(results => {
                    const validResults = results.filter(dataUrl =>
                        typeof dataUrl === 'string' && dataUrl.startsWith('data:image/jpeg;base64,')
                    );

                    daftarFoto = daftarFoto.concat(validResults);
                    renderGaleriFoto();

                    if (validResults.length === results.length) {
                        showToast(`✅ Berhasil menambahkan ${validResults.length} foto.`);
                    } else {
                        showToast(`⚠️ ${validResults.length} dari ${results.length} foto berhasil diproses.`);
                    }
                })
                .catch(err => {
                    console.error('Gagal memproses foto dokumentasi:', err);
                    showToast("Gagal memproses foto: " + err.message);
                });

            // Reset input agar file yang sama dapat dipilih lagi.
            event.target.value = '';
        }

        // ============================================
        // VALIDASI GAMBAR SEBELUM DIBERIKAN KE jsPDF
        // ============================================
        function getSafeImageSize(doc, imageData) {
            if (typeof imageData !== 'string' || !imageData.startsWith('data:image/')) {
                throw new Error('Data gambar tidak valid.');
            }

            const props = doc.getImageProperties(imageData);
            const width = Number(props.width);
            const height = Number(props.height);

            if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
                throw new Error('Ukuran gambar tidak valid.');
            }

            return { width, height };
        }

        function addSafeImage(doc, imageData, format, x, y, width, height) {
            const values = [x, y, width, height];

            if (values.some(v => !Number.isFinite(Number(v))) || width <= 0 || height <= 0) {
                throw new Error('Koordinat atau ukuran gambar tidak valid.');
            }

            doc.addImage(
                imageData,
                format,
                Number(x),
                Number(y),
                Number(width),
                Number(height)
            );
        }

        function renderGaleriFoto() {
            const container = document.getElementById('preview-foto-container');
            const grid = document.getElementById('photo-grid');
            const counter = document.getElementById('jumlah-foto');

            if (daftarFoto.length === 0) {
                container.style.display = 'none';
                grid.innerHTML = '';
                counter.textContent = '0';
                renderSuratWysiwyg();
                return;
            }

            container.style.display = 'block';
            counter.textContent = daftarFoto.length;

            let html = '';
            daftarFoto.forEach((foto, index) => {
                html += `
                    <div class="photo-item">
                        <img src="${foto}" alt="Foto ${index + 1}">
                        <button type="button" class="btn-remove-photo" onclick="hapusFotoSatu(${index})" title="Hapus foto ini">✕</button>
                    </div>
                `;
            });
            grid.innerHTML = html;
            renderSuratWysiwyg();
        }

        function hapusFotoSatu(index) {
            daftarFoto.splice(index, 1);
            renderGaleriFoto();
        }

        function hapusSemuaFoto() {
            if (daftarFoto.length === 0) return showToast("Belum ada foto yang dilampirkan.");
            showConfirm("Apakah Anda yakin ingin menghapus SELURUH foto?", function() {
                daftarFoto = [];
                renderGaleriFoto();
            });
        }

        // ============================================
        // FUNGSI PEMBUAT DOKUMEN PDF
        // ============================================
        function buatDokumenPDF() {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

            const nama = document.getElementById("pemohon-nama").value.trim();
            const pekerjaan = formatOptionalVal("pemohon-pekerjaan");
            const alamat = formatOptionalVal("pemohon-alamat");
            const hp = document.getElementById("pemohon-hp").value.trim();
            const keperluan = formatOptionalVal("pemohon-keperluan");
            const jalan = formatOptionalVal("lahan-jalan");
            const desaVal = document.getElementById("lahan-desa-input").value.trim();
            const kec = formatOptionalVal("lahan-kec");
            const kab = formatOptionalVal("lahan-kab");
            const tglHariIni = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

            let labelWilayah = "Kelurahan/Desa";
            if (matchedTipe === "Desa") labelWilayah = "Desa";
            else if (matchedTipe === "Kelurahan") labelWilayah = "Kelurahan";

            const marginLeft = 20;
            const marginRight = 190;
            const textWidthLimit = 170;

            doc.setFont("helvetica", "normal");

            // --- HALAMAN 1: SURAT PERMOHONAN ---
            doc.setFontSize(10);
            doc.text(`Mamuju, ${tglHariIni}`, marginRight, 20, { align: 'right' });

            let y = 30;
            doc.text("Yth. Kepala Dinas Lingkungan Hidup dan Kehutanan", marginLeft, y); y += 5;
            doc.text("Prov. Sulawesi Barat", marginLeft, y); y += 5;
            doc.text("Di -", marginLeft, y); y += 5;
            doc.text("      Mamuju", marginLeft, y); y += 10;

            doc.setFont("helvetica", "bold");
            doc.text("Perihal: Permohonan Keterangan Status Kawasan Hutan", marginLeft, y); y += 8;

            doc.setFont("helvetica", "normal");
            doc.text("Yang bertanda tangan di bawah ini:", marginLeft, y); y += 6;

            const dataPemohon = [
                ["Nama", `: ${nama}`],
                ["Pekerjaan", `: ${pekerjaan}`],
                ["Alamat", `: ${alamat}`],
                ["No. Hp", `: ${hp}`],
                ["Untuk Keperluan", `: ${keperluan}`]
            ];

            dataPemohon.forEach(row => {
                doc.text(row[0], marginLeft + 5, y);
                doc.text(row[1], marginLeft + 50, y);
                y += 5;
            });

            y += 2;
            const narasi = `Dengan ini mengajukan Permohonan Kepada Bapak Kepala Dinas Lingkungan Hidup dan Kehutanan atas Status Lahan / Kawasan Hutan atas lokasi kami yang terletak di ${jalan}, ${labelWilayah} ${toProperCase(desaVal)}, Kecamatan ${kec}, Kabupaten ${kab}.`;

            const splitText = doc.splitTextToSize(narasi, textWidthLimit);
            doc.text(splitText, marginLeft, y);
            y += (splitText.length * 5) + 3;

            doc.text("Dengan titik koordinat lokasi yang dimohonkan sebagai berikut:", marginLeft, y);
            y += 4;

            const tableRows = daftarTitik.map((t, index) => [
                index + 1,
                `${t.lng}, ${t.lat}`
            ]);

            doc.autoTable({
                startY: y,
                head: [['No', 'Koordinat (Longitude, Latitude)']],
                body: tableRows,
                theme: 'plain',
                margin: { left: marginLeft, right: 100 },
                styles: { font: 'helvetica', fontSize: 9, cellPadding: 1 },
                headStyles: { fontStyle: 'bold' },
                columnStyles: {
                    0: { cellWidth: 10 },
                    1: { cellWidth: 80 }
                }
            });

            y = doc.lastAutoTable.finalY + 6;

            // --- PENUTUP & TANDA TANGAN ---
            doc.text("Demikian permohonan ini saya buat, atas perkenannya kami ucapkan terimakasih.", marginLeft, y);
y += 8;

const pageWidth = doc.internal.pageSize.getWidth();
const posXCenter = pageWidth - 50;

// Simpan posisi y awal untuk teks "Yang bermohon," nanti
const posY_YangBermohon = y; 

// Naikkan y sedikit untuk ancang-ancang posisi tanda tangan
y += 2; 

if (ttdData) {
    try {
        const imgProps = getSafeImageSize(doc, ttdData);
        let imgW = imgProps.width, imgH = imgProps.height;
        const maxTtdWidth = 60, maxTtdHeight = 22;
        let ttdW = imgW, ttdH = imgH;
        if (ttdW > ttdH) {
            if (ttdW > maxTtdWidth) {
                ttdH = Math.round(ttdH * maxTtdWidth / ttdW);
                ttdW = maxTtdWidth;
            }
        } else {
            if (ttdH > maxTtdHeight) {
                ttdW = Math.round(ttdW * maxTtdHeight / ttdH);
                ttdH = maxTtdHeight;
            }
        }
        const posXTTD_img = posXCenter - (ttdW / 2);
        
        // Tetap kurangi 2 agar gambar ttd naik dan overlay ke atas
        const posYTTD_img = y - 2; 
        
        // 1. CETAK GAMBAR TTD TERLEBIH DAHULU (berada di layer bawah)
        addSafeImage(doc, ttdData, 'JPEG', posXTTD_img, posYTTD_img, ttdW, ttdH);
        
        y = posYTTD_img + ttdH + 1;
    } catch (err) {
        console.warn('Gagal menambahkan tanda tangan:', err);
        y += 6;
    }
} else {
    y += 6;
}

// 2. CETAK TEKS "Yang bermohon," DI SINI (Layer Atas / Menimpa gambar)
// Menggunakan koordinat posY_YangBermohon yang sudah disimpan di awal
doc.text("Yang bermohon,", posXCenter, posY_YangBermohon, { align: 'center' });

// 3. CETAK NAMA (Paling bawah)
doc.setFont("helvetica", "bold");
doc.text(nama, posXCenter, y, { align: 'center' });

            // Catatan NB
            y += 10;
            doc.setFontSize(9);
            doc.setFont("helvetica", "bold");
            doc.text("Nb.", marginLeft, y); y += 4;
            doc.setFont("helvetica", "normal");
            doc.text("1. Melampirkan Foto copy KTP Pemohon", marginLeft, y); y += 4;
            doc.text("2. Alas Hak Berupa Fotocopy SHM/Sporadik", marginLeft, y);

            // --- HALAMAN FOTO LAMPIRAN ---
            if (daftarFoto.length > 0) {
                const pageWidth2 = doc.internal.pageSize.getWidth();
                const pageHeight = doc.internal.pageSize.getHeight();
                const margin = 20;
                const maxImgW = pageWidth2 - (margin * 2);
                const maxImgH = pageHeight - (margin * 2) - 25;

                daftarFoto.forEach((fotoBase64, index) => {
                    doc.addPage();

                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(12);
                    doc.text(`LAMPIRAN ${index + 1}`, pageWidth2 / 2, 20, { align: 'center' });
                    doc.setFont("helvetica", "normal");
                    doc.setFontSize(10);
                    doc.text(`Pemohon: ${nama}`, pageWidth2 / 2, 26, { align: 'center' });
                    doc.setLineWidth(0.2);
                    doc.line(margin, 29, pageWidth2 - margin, 29);

                    const imgProperties = getSafeImageSize(doc, fotoBase64);
                    const imgW = imgProperties.width;
                    const imgH = imgProperties.height;

                    const ratio = Math.min(maxImgW / imgW, maxImgH / imgH);

                    if (!Number.isFinite(ratio) || ratio <= 0) {
                        throw new Error(`Ukuran foto lampiran ${index + 1} tidak valid.`);
                    }

                    const finalW = imgW * ratio;
                    const finalH = imgH * ratio;

                    const posX = (pageWidth2 - finalW) / 2;
                    const posY = 35 + ((maxImgH - finalH) / 2);

                    addSafeImage(doc, fotoBase64, 'JPEG', posX, posY, finalW, finalH);
                    doc.setDrawColor(200, 200, 200);
                    doc.rect(posX, posY, finalW, finalH);

                    doc.setFontSize(9);
                    doc.setTextColor(100);
                    doc.text(`Halaman ${index + 2}`, pageWidth2 / 2, pageHeight - 10, { align: 'center' });
                    doc.setTextColor(0);
                });
            }

            return doc;
        }

        // ============================================
        // FUNGSI PROSES SURAT (LIHAT, CETAK & BAGIKAN)
        // ============================================
        function validasiSuratSiapDiproses() {
            if (daftarTitik.length === 0) {
                showToast("Isi minimal satu titik koordinat!");
                return false;
            }

            const nama = document.getElementById("pemohon-nama").value.trim();
            const hp = document.getElementById("pemohon-hp").value.trim();
            const desaVal = document.getElementById("lahan-desa-input").value.trim();
            if (!nama || !hp || !desaVal) {
                showToast("Harap lengkapi field mandatory (*): Nama, No HP, dan Desa/Kelurahan!");
                return false;
            }
            return true;
        }

        function prosesSurat(mode) {
            try {
                if (!validasiSuratSiapDiproses()) return;

                const nama = document.getElementById("pemohon-nama").value.trim();
                const doc = buatDokumenPDF();

                if (mode === 'preview') {
                    const pdfBlob = doc.output('blob');
                    const blobUrl = URL.createObjectURL(pdfBlob);
                    window.open(blobUrl, '_blank');
                    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                } else if (mode === 'cetak') {
                    const fileName = `Surat_Permohonan_${nama.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;
                    doc.save(fileName);
                }

            } catch (err) {
                showToast("Gagal memproses PDF: " + err.message);
            }
        }

        async function shareSuratPDF() {
            if (!validasiSuratSiapDiproses()) return;
            if (!navigator.share || !navigator.canShare) {
                return showToast("Browser ini tidak mendukung berbagi file PDF. Gunakan tombol Cetak.");
            }

            try {
                const nama = document.getElementById("pemohon-nama").value.trim();
                const fileName = `Surat_Permohonan_${nama.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;
                const pdfBlob = buatDokumenPDF().output('blob');
                const pdfFile = new File([pdfBlob], fileName, { type: 'application/pdf' });
                const shareData = {
                    title: 'Surat Permohonan',
                    text: 'Surat permohonan beserta lampiran.',
                    files: [pdfFile]
                };

                if (!navigator.canShare(shareData)) {
                    return showToast("Perangkat ini tidak mendukung berbagi file PDF. Gunakan tombol Cetak.");
                }

                await navigator.share(shareData);
            } catch (error) {
                if (error.name !== 'AbortError') {
                    showToast("Gagal membagikan PDF: " + error.message);
                }
            }
        }

        // ============================================
        // FUNGSI LAINNYA
        // ============================================
        function simpanTxt() {
            if (daftarTitik.length === 0) {
                return showToast("Belum ada titik tersimpan untuk disimpan ke file TXT!");
            }

            const nama = document.getElementById("pemohon-nama").value.trim();
            const pekerjaan = document.getElementById("pemohon-pekerjaan").value.trim();
            const alamat = document.getElementById("pemohon-alamat").value.trim();
            const hp = document.getElementById("pemohon-hp").value.trim();
            const keperluan = document.getElementById("pemohon-keperluan").value.trim();

            const jalan = document.getElementById("lahan-jalan").value.trim();
            const desa = document.getElementById("lahan-desa-input").value.trim();
            const kec = document.getElementById("lahan-kec").value.trim();
            const kab = document.getElementById("lahan-kab").value.trim();

            let isiTxt = "========================================\n";
            isiTxt += "       DATA PERMOHONAN & KOORDINAT      \n";
            isiTxt += "========================================\n\n";

            isiTxt += "[DATA PEMOHON]\n";
            isiTxt += `Nama Lengkap : ${nama !== "" ? nama : "-"}\n`;
            isiTxt += `Pekerjaan    : ${pekerjaan !== "" ? pekerjaan : "-"}\n`;
            isiTxt += `Alamat KTP   : ${alamat !== "" ? alamat : "-"}\n`;
            isiTxt += `No. HP/WA    : ${hp !== "" ? hp : "-"}\n`;
            isiTxt += `Keperluan    : ${keperluan !== "" ? keperluan : "-"}\n\n`;

            isiTxt += "[LOKASI LAHAN]\n";
            isiTxt += `Jalan/Dusun  : ${jalan !== "" ? jalan : "-"}\n`;
            isiTxt += `Desa/Kel.    : ${desa !== "" ? toProperCase(desa) : "-"}\n`;
            isiTxt += `Kecamatan    : ${kec !== "" ? kec : "-"}\n`;
            isiTxt += `Kab/Prov     : ${kab !== "" ? kab : "-"}\n\n`;

            const tglHariIni = new Date().toLocaleDateString('id-ID');
            isiTxt += "----------------------------------------\n";
            isiTxt += "DAFTAR TITIK KOORDINAT TERCEK\n";
            isiTxt += "----------------------------------------\n";
            daftarTitik.forEach((t, i) => {
                isiTxt += `${i + 1}. ${t.nama}\n`;
                isiTxt += `   Koordinat : ${t.lng}, ${t.lat}\n`;
                isiTxt += `   Akurasi   : ±${t.acc}m\n`;
                isiTxt += `   Waktu     : ${t.waktu}\n`;
                isiTxt += `   Tanggal   : ${tglHariIni}\n\n`;
            });

            const namaBersih = nama !== "" ? nama.replace(/[^a-zA-Z0-9]/g, "_") : "Tanpa_Nama";
            const tgl = new Date().toISOString().split('T')[0];
            const namaFile = `Koordinat_${namaBersih}_${tgl}.txt`;

            try {
                const blob = new Blob([isiTxt], { type: "text/plain;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = namaFile;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            } catch (err) {
                showToast("Gagal menyimpan file TXT: " + err.message);
            }
        }

        function bacaFileTxt(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                const teks = e.target.result;

                try {
                    const ambilNilai = (label) => {
                        const regex = new RegExp(`${label}\\s*:\\s*(.*)`, 'i');
                        const match = teks.match(regex);
                        return match && match[1] && match[1].trim() !== '-' ? match[1].trim() : '';
                    };

                    document.getElementById("pemohon-nama").value = ambilNilai("Nama Lengkap");
                    document.getElementById("pemohon-pekerjaan").value = ambilNilai("Pekerjaan");
                    document.getElementById("pemohon-alamat").value = ambilNilai("Alamat KTP");
                    document.getElementById("pemohon-hp").value = ambilNilai("No. HP/WA");
                    document.getElementById("pemohon-keperluan").value = ambilNilai("Keperluan");

                    document.getElementById("lahan-jalan").value = ambilNilai("Jalan/Dusun");
                    document.getElementById("lahan-desa-input").value = ambilNilai("Desa/Kel.");
                    document.getElementById("lahan-kec").value = ambilNilai("Kecamatan");
                    document.getElementById("lahan-kab").value = ambilNilai("Kab/Prov");

                    daftarTitik = [];

                    const regexTitik = /(\d+)\.\s*(.*?)\n\s*Koordinat\s*:\s*([\d.-]+),\s*([\d.-]+)\n\s*Akurasi\s*:\s*±?(\d+)m?\n\s*Waktu\s*:\s*(.*?)(?:\n\s*Tanggal\s*:\s*.*?)?(?=\n\n|\n*$)/g;
                    let match;

                    while ((match = regexTitik.exec(teks)) !== null) {
                        daftarTitik.push({
                            nama: match[2].trim(),
                            lng: parseFloat(match[3]),
                            lat: parseFloat(match[4]),
                            acc: parseInt(match[5]),
                            waktu: match[6].trim()
                        });
                    }

                    updateTampilanLog();
                    showToast("File TXT berhasil dimuat ke dalam form!");

                } catch (err) {
                    showToast("Format file TXT tidak sesuai atau rusak!");
                }

                event.target.value = '';
            };

            reader.readAsText(file);
        }

        function toggleForm() {
            const formBody = document.getElementById('formBody');
            const toggleIcon = document.getElementById('toggleIcon');

            formBody.classList.toggle('collapsed');
            toggleIcon.classList.toggle('rotated');

            const isCollapsed = formBody.classList.contains('collapsed');
            localStorage.setItem('formCollapsed', isCollapsed);
        }

        function loadFormState() {
            const formBody = document.getElementById('formBody');
            const toggleIcon = document.getElementById('toggleIcon');

            const savedState = localStorage.getItem('formCollapsed');

            if (savedState === null) {
                formBody.classList.add('collapsed');
                toggleIcon.classList.add('rotated');
                localStorage.setItem('formCollapsed', 'true');
            } else if (savedState === 'true') {
                formBody.classList.add('collapsed');
                toggleIcon.classList.add('rotated');
            }
        }

        // ============================================
        // SERVICE WORKER REGISTRATION
        // ============================================
        if ('serviceWorker' in navigator) {
            const connectionInfo = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            const reportConnectionQuality = function(worker) {
                if (!worker) return;
                const downlinkMbps = connectionInfo && Number.isFinite(connectionInfo.downlink)
                    ? connectionInfo.downlink
                    : null;
                try {
                    worker.postMessage({ type: 'CONNECTION_QUALITY', downlinkMbps: downlinkMbps });
                } catch (err) {
                    console.warn('[SW] Could not report connection quality:', err);
                }
            };

            window.addEventListener('load', function() {
                navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
                    .then(function(reg) {
                        console.log('[SW] Registered successfully. Scope:', reg.scope);
                        reportConnectionQuality(reg.active);
                        navigator.serviceWorker.addEventListener('controllerchange', function() {
                            reportConnectionQuality(navigator.serviceWorker.controller);
                        });
                        if (connectionInfo && typeof connectionInfo.addEventListener === 'function') {
                            connectionInfo.addEventListener('change', function() {
                                reportConnectionQuality(navigator.serviceWorker.controller || reg.active);
                            });
                        }
                        navigator.serviceWorker.ready
                            .then(function(readyReg) {
                                reportConnectionQuality(readyReg.active);
                            })
                            .catch(function(err) {
                                console.warn('[SW] Could not sync connection quality:', err);
                            });
                        return reg.update().catch(function(err) {
                            console.warn('[SW] Update check failed:', err);
                        });
                    })
                    .catch(function(err) {
                        console.warn('[SW] Registration failed:', err);
                    });
            });
        }

// ============================================
    // LOAD DATA DARI LOCALSTORAGE
    // ============================================
    
    function loadDataFromLocalStorage() {
        try {
            const saved = localStorage.getItem('daftarTitik');
            if (saved) {
                daftarTitik = JSON.parse(saved);
                updateTampilanLog();  // ✅ Gunakan nama fungsi yang benar
                console.log('✅ Data dimuat dari localStorage');
            }
        } catch (error) {
            console.error('Error loading data:', error);
        }
    }
    
    // ============================================
    // AUTO-SAVE DATA
    // ============================================
    
    let autoSaveTerakhir = null;
    function autoSaveData() {
        const json = JSON.stringify(daftarTitik);
        if (json === autoSaveTerakhir) return; // tidak ada perubahan -> hindari tulis storage
        localStorage.setItem('daftarTitik', json);
        autoSaveTerakhir = json;
    }
    
    // ============================================
    // INIT SAAT PAGE LOAD
    // ============================================
    
    window.addEventListener('load', function() {
        loadDataFromLocalStorage();
        startGPS();
        loadFormState();

        // Hemat baterai: GPS & kompas berhenti saat layar mati / app di background
        document.addEventListener('visibilitychange', function() {
            if (document.visibilityState === 'hidden') {
                stopGPS();
                setKompasAktif(false);
                autoSaveData();
            } else {
                if (watchID === null) startGPS();
                setKompasAktif(petaSedangTampil());
            }
        });
        window.addEventListener('pageshow', function(event) {
            if (event.persisted && watchID === null) startGPS();
        });
        window.addEventListener('pagehide', autoSaveData);
        document.addEventListener('click', function(event) {
            const dropdown = document.getElementById('map-actions-dropdown');
            if (dropdown && !dropdown.contains(event.target)) tutupMenuPeta();
            const wysiwygDropdown = document.getElementById('wysiwyg-menu-dropdown');
            if (wysiwygDropdown && !wysiwygDropdown.contains(event.target)) tutupMenuWysiwyg();
        });
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                tutupMenuPeta();
                tutupMenuWysiwyg();
            }
        });
        const wysiwygPaper = document.getElementById('wysiwyg-paper');
        wysiwygPaper.addEventListener('click', handleWysiwygAction);
        wysiwygPaper.addEventListener('keydown', handleWysiwygAction);
        
        // Auto-save berkala dijarangkan (60 dtk) dan dilewati saat hidden / tanpa perubahan.
        // Simpan juga dilakukan saat hidden & pagehide (lihat di atas).
        setInterval(function() { if (!document.hidden) autoSaveData(); }, 60000);
        pasangKlikLuarPopupData();
    });
    
    // ============================================
    // DISABLE PULL-TO-REFRESH
    // ============================================
    
    //document.addEventListener('touchmove', function(e) {
        //if (window.scrollY === 0) {
            //e.preventDefault();
        //}
    //}, { passive: false });
    
    // ============================================
    // DISABLE F5 REFRESH
    // ============================================
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key === 'r')) {
            e.preventDefault();
        }
    });

/* ============================================================
   INDEXEDDB — LAPISAN DATABASE mGPS Point
   ============================================================ */

const DB_NAMA = 'mGPS_Point';
const DB_VERSI = 1;
const STORE_SURAT = 'surat';
const STORE_TTD = 'ttd';

let _db = null;

/**
 * Buka (atau buat) database IndexedDB.
 * Dipanggil sekali saat aplikasi mulai; hasilnya disimpan di _db.
 */
function bukaDatabase() {
    return new Promise((resolve, reject) => {
        if (_db) return resolve(_db);

        const permintaan = indexedDB.open(DB_NAMA, DB_VERSI);

        permintaan.onupgradeneeded = (event) => {
            const db = event.target.result;

            // Store "surat" — key: id_surat
            if (!db.objectStoreNames.contains(STORE_SURAT)) {
                db.createObjectStore(STORE_SURAT, { keyPath: 'id_surat' });
            }

            // Store "ttd" — key: ttd_id
            if (!db.objectStoreNames.contains(STORE_TTD)) {
                db.createObjectStore(STORE_TTD, { keyPath: 'ttd_id' });
            }
        };

        permintaan.onsuccess = (event) => {
            _db = event.target.result;
            resolve(_db);
        };

        permintaan.onerror = (event) => {
            reject(event.target.error);
        };
    });
}

/**
 * Helper umum: jalankan transaksi di satu store.
 * @param {string} namaStore
 * @param {'readonly'|'readwrite'} mode
 * @param {(store) => void} aksi
 */
function denganStore(namaStore, mode, aksi) {
    return bukaDatabase().then((db) => {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(namaStore, mode);
            const store = tx.objectStore(namaStore);
            let hasil;

            tx.oncomplete = () => resolve(hasil);
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);

            // Bungkus store + resolver supaya aksi bisa mengembalikan nilai
            aksi(store, (nilai) => { hasil = nilai; });
        });
    });
}

/* ---------- Operasi dasar: SURAT ---------- */

function dbAmbilSemuaSurat() {
    return denganStore(STORE_SURAT, 'readonly', (store, setHasil) => {
        const req = store.getAll();
        req.onsuccess = () => setHasil(req.result || []);
    });
}

function dbAmbilSurat(idSurat) {
    return denganStore(STORE_SURAT, 'readonly', (store, setHasil) => {
        const req = store.get(idSurat);
        req.onsuccess = () => setHasil(req.result || null);
    });
}

function dbSimpanSurat(recordSurat) {
    return denganStore(STORE_SURAT, 'readwrite', (store) => {
        store.put(recordSurat);
    });
}

function dbHapusSurat(idSurat) {
    return denganStore(STORE_SURAT, 'readwrite', (store) => {
        store.delete(idSurat);
    });
}

function dbHapusSemuaSurat() {
    return denganStore(STORE_SURAT, 'readwrite', (store) => {
        store.clear();
    });
}

/* ---------- Operasi dasar: TTD ---------- */

function dbAmbilTtd(ttdId) {
    return denganStore(STORE_TTD, 'readonly', (store, setHasil) => {
        const req = store.get(ttdId);
        req.onsuccess = () => setHasil(req.result || null);
    });
}

function dbSimpanTtd(recordTtd) {
    return denganStore(STORE_TTD, 'readwrite', (store) => {
        store.put(recordTtd);
    });
}

function dbHapusTtd(ttdId) {
    return denganStore(STORE_TTD, 'readwrite', (store) => {
        store.delete(ttdId);
    });
}

function dbHapusSemuaTtd() {
    return denganStore(STORE_TTD, 'readwrite', (store) => {
        store.clear();
    });
}

/* ---------- Helper: ID unik ---------- */

/**
 * ID surat: SRT-YYYYMMDD-NNN
 * NNN dihitung dari jumlah surat yang ada di tanggal itu + 1.
 */
function buatIdSurat() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const prefix = `SRT-${y}${m}${d}-`;

    return dbAmbilSemuaSurat().then((semua) => {
        let urut = 1;
        semua.forEach((s) => {
            if (s.id_surat && s.id_surat.startsWith(prefix)) {
                const angka = parseInt(s.id_surat.slice(prefix.length), 10);
                if (!isNaN(angka) && angka >= urut) urut = angka + 1;
            }
        });
        return prefix + String(urut).padStart(3, '0');
    });
}

/**
 * ID TTD: TTD-XXXXXX (6 karakter acak huruf+angka besar)
 */
function buatIdTtd() {
    const karakter = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // hindari 0/O, 1/I
    let hasil = 'TTD-';
    for (let i = 0; i < 6; i++) {
        hasil += karakter.charAt(Math.floor(Math.random() * karakter.length));
    }
    return hasil;
}
/* ============================================================
   SIMPAN KE DAFTAR — dari form ke IndexedDB
   ============================================================ */

function ambilNilaiForm() {
    return {
        nama_pemohon: (document.getElementById('pemohon-nama')?.value || '').trim(),
        pekerjaan:    (document.getElementById('pemohon-pekerjaan')?.value || '').trim(),
        alamat_ktp:   (document.getElementById('pemohon-alamat')?.value || '').trim(),
        no_hp:        (document.getElementById('pemohon-hp')?.value || '').trim(),
        keperluan:    (document.getElementById('pemohon-keperluan')?.value || '').trim(),
        jalan_dusun:  (document.getElementById('lahan-jalan')?.value || '').trim(),
        desa:         (document.getElementById('lahan-desa-input')?.value || '').trim(),
        kecamatan:    (document.getElementById('lahan-kec')?.value || '').trim(),
        kabupaten:    (document.getElementById('lahan-kab')?.value || '').trim()
    };
}

function validasiForm(nilai) {
    if (!nilai.nama_pemohon) return 'Nama pemohon wajib diisi.';
    if (!nilai.no_hp)        return 'No. HP wajib diisi.';
    if (!nilai.desa)         return 'Desa/Kelurahan wajib diisi.';
    return null;
}

function ubahTitikKeSkema() {
    return daftarTitik.map((t, i) => ({
        no_titik: i + 1,
        longitude: parseFloat(t.lng),
        latitude:  parseFloat(t.lat),
        akurasi:   Number(t.acc) || 0,
        waktu_ambil: gabungTanggalJam(t.waktu)
    }));
}

function gabungTanggalJam(jamLokal) {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}T${jamLokal || '00:00:00'}`;
}

function simpanTtdKeDb() {
    if (!ttdData) return Promise.resolve(null);

    const ttdId = buatIdTtd();
    const recordTtd = {
        ttd_id: ttdId,
        gambar: ttdData,
        tanggal_dibuat: new Date().toISOString(),
        ukuran_byte: Math.round((ttdData.length * 3) / 4)
    };

    return dbSimpanTtd(recordTtd).then(() => ttdId);
}

function simpanKeDaftar() {
    const nilai = ambilNilaiForm();
    const pesanError = validasiForm(nilai);
    if (pesanError) {
        showToast(pesanError);
        return;
    }

    simpanTtdKeDb().then((ttdId) => {
        return buatIdSurat().then((idSurat) => {
            const recordSurat = {
                id_surat: idSurat,
                tanggal_dibuat: new Date().toISOString(),
                nama_data: nilai.nama_pemohon,
                nama_pemohon: nilai.nama_pemohon,
                pekerjaan: nilai.pekerjaan,
                no_hp: nilai.no_hp,
                alamat_ktp: nilai.alamat_ktp,
                keperluan: nilai.keperluan,
                jalan_dusun: nilai.jalan_dusun,
                desa: nilai.desa,
                kecamatan: nilai.kecamatan,
                kabupaten: nilai.kabupaten,
                ttd_id: ttdId || '',
                titik: ubahTitikKeSkema()
            };
            return dbSimpanSurat(recordSurat);
        });
    }).then(() => {
        showToast('✅ Data berhasil disimpan ke daftar.');
    }).catch((err) => {
        console.error('Gagal menyimpan ke daftar:', err);
        showToast('Gagal menyimpan data: ' + err.message);
    });
}
/* ============================================================
   MULAI SURAT BARU — kosongkan form, titik, dan TTD
   ============================================================ */

function mulaiSuratBaru() {
    // Cek dulu apakah ada isi — kalau ada, konfirmasi
    const adaIsi = formAdaIsinya();

    if (!adaIsi) {
        kosongkanSemua();
        return;
    }

    showConfirm('Kosongkan form dan mulai data baru?', function () {
        kosongkanSemua();
    });
}

function formAdaIsinya() {
    const fieldCek = [
        'pemohon-nama', 'pemohon-pekerjaan', 'pemohon-alamat',
        'pemohon-hp', 'pemohon-keperluan',
        'lahan-jalan', 'lahan-desa-input', 'lahan-kec'
    ];
    for (const id of fieldCek) {
        const el = document.getElementById(id);
        if (el && el.value.trim() !== '') return true;
    }
    if (daftarTitik && daftarTitik.length > 0) return true;
    if (ttdData) return true;
    if (daftarFoto && daftarFoto.length > 0) return true;
    return false;
}

function kosongkanSemua() {
    bersihkanDataTersimpanAktif();

    // 1) Kosongkan field form
    setNilai('pemohon-nama', '');
    setNilai('pemohon-pekerjaan', '');
    setNilai('pemohon-alamat', '');
    setNilai('pemohon-hp', '');
    setNilai('pemohon-keperluan', '');
    setNilai('lahan-jalan', '');
    setNilai('lahan-desa-input', '');
    setNilai('lahan-kec', '');
    setNilai('lahan-kab', 'Mamuju, Provinsi Sulawesi Barat');

    // 2) Kosongkan titik
    daftarTitik = [];
    localStorage.removeItem('daftarTitik');
    updateTampilanLog();

    // 3) Kosongkan TTD
    ttdData = null;
    ttdDihapus = false;
    ttdAktifId = '';
    const previewTtd = document.getElementById('preview-ttd');
    if (previewTtd) previewTtd.style.display = 'none';

    // 4) Reset matchedTipe
    matchedTipe = null;

    // 5) Kosongkan foto dokumentasi
    daftarFoto = [];
    if (typeof renderGaleriFoto === 'function') renderGaleriFoto();
    renderSuratWysiwyg();

    // 6) Tutup peta kalau sedang terbuka
    const mapView = document.getElementById('map-view');
    const gpsView = document.getElementById('gps-view');
    const formView = document.getElementById('form-view');
    if (mapView && !mapView.classList.contains('view-hidden')) {
        if (mapView) mapView.classList.add('view-hidden');
        if (gpsView) gpsView.classList.remove('view-hidden');
        if (formView) formView.classList.remove('view-hidden');
    }
   showToast('✅ Form dikosongkan. Siap isi data baru.')
}
/* ============================================================
   HAPUS DATA DARI DAFTAR
   ============================================================ */

function hapusDataTerpilih() {
    const idTerpilih = ambilIdTerpilih();

    if (idTerpilih.length === 0) {
        showToast('Pilih dulu data yang mau dihapus.');
        return;
    }

    const pesan = idTerpilih.length === 1
        ? 'Yakin hapus 1 data ini?'
        : `Yakin hapus ${idTerpilih.length} data ini?`;

    showConfirm(pesan, function () {
        let rantai = Promise.resolve();

        idTerpilih.forEach((idSurat) => {
            rantai = rantai.then(() => hapusSatuSurat(idSurat));
        });

        rantai.then(() => {
            showToast(`✅ ${idTerpilih.length} data berhasil dihapus`, 'sukses');
            muatDaftarData();
        }).catch((err) => {
            console.error('Gagal menghapus:', err);
            showToast('Gagal menghapus data: ' + err.message);
        });
    });
}

function hapusSatuSurat(idSurat) {
    return dbAmbilSurat(idSurat).then((surat) => {
        if (!surat) return;

        const hapusSurat = () => dbHapusSurat(idSurat).then(() => {
            if (dataTersimpanAktif && dataTersimpanAktif.id_surat === idSurat) {
                tandaiDataTersimpanDihapus();
            }
        });
        if (surat.ttd_id) {
            return dbHapusTtd(surat.ttd_id).then(() => {
                return hapusSurat();
            });
        }

        return hapusSurat();
    });
}

function hapusSemuaData() {
    dbAmbilSemuaSurat().then((semua) => {
        if (!semua || semua.length === 0) {
            showToast('Belum ada data yang bisa dihapus.');
            return;
        }

        const pesan = `Yakin hapus SEMUA data (${semua.length} surat)?`;
        showConfirm(pesan, function () {
            Promise.all([
                dbHapusSemuaSurat(),
                dbHapusSemuaTtd()
            ]).then(() => {
                if (dataTersimpanAktif) tandaiDataTersimpanDihapus();
                showToast('✅ Semua data berhasil dihapus.')
                muatDaftarData();
            }).catch((err) => {
                console.error('Gagal menghapus semua:', err);
                showToast('Gagal menghapus semua data: ' + err.message);
            });
        });
    });
}
/* ============================================================
   EXPORT DATA TERSIMPAN
   ============================================================ */

/**
 * Dipanggil dari tombol "⬇️ Export" di popup.
 * Ambil ID yang dicentang → ambil record → buat file sesuai format terpilih.
 */
function bukaDialogEkspor() {
    if (ambilIdTerpilih().length === 0) {
        showToast('Pilih dulu data yang mau di-export.');
        return;
    }
    aturModeDialogEkspor('export');
    const modal = document.getElementById('modal-export-format');
    if (modal) modal.style.display = 'flex';
}

function bukaDialogShareDataTerpilih() {
    const idTerpilih = ambilIdTerpilih();
    if (idTerpilih.length === 0) {
        showToast('Pilih data yang akan dibagikan.');
        return;
    }

    Promise.all(idTerpilih.map((id) => dbAmbilSurat(id))).then((daftarSurat) => {
        const valid = daftarSurat
            .filter((surat) => surat !== null && surat !== undefined)
            .sort((a, b) => (a.id_surat || '').localeCompare(b.id_surat || ''));
        if (valid.length === 0) {
            showToast('Tidak ada data yang bisa dibagikan.');
            return;
        }

        dataTersimpanUntukDibagikan = valid;
        aturModeDialogEkspor('share');
        const modal = document.getElementById('modal-export-format');
        if (modal) modal.style.display = 'flex';
    }).catch((err) => {
        console.error('Gagal memuat data untuk dibagikan:', err);
        showToast('Gagal memuat data: ' + err.message);
    });
}

function aturModeDialogEkspor(mode) {
    aksiDialogEkspor = mode;
    if (mode !== 'share') dataTersimpanUntukDibagikan = null;
    const judul = document.getElementById('modal-export-title');
    const deskripsi = document.getElementById('modal-export-description');
    const tombol = document.getElementById('btn-export-confirm');

    if (mode === 'share') {
        if (judul) judul.textContent = 'Pilih Format untuk Share';
        if (deskripsi) deskripsi.textContent = 'Satu data dibagikan sebagai file; beberapa data digabungkan menjadi ZIP, lalu dibagikan melalui aplikasi yang tersedia.';
        if (tombol) tombol.textContent = 'Share';
    } else {
        if (judul) judul.textContent = 'Pilih Format Ekspor';
        if (deskripsi) deskripsi.textContent = 'Jika beberapa item dipilih, setiap item dibuat sebagai file terpisah di dalam ZIP. SHP selalu dikemas dalam ZIP.';
        if (tombol) tombol.textContent = 'Ekspor';
    }
}

function tutupDialogEkspor() {
    const modal = document.getElementById('modal-export-format');
    if (modal) modal.style.display = 'none';
    dataTersimpanUntukDibagikan = null;
    aturModeDialogEkspor('export');
}

function konfirmasiEksporData() {
    const pilihan = document.querySelector('input[name="export-format"]:checked');
    if (!pilihan) {
        showToast(aksiDialogEkspor === 'share'
            ? 'Pilih format file yang akan dibagikan.'
            : 'Pilih format file yang akan diekspor.');
        return;
    }
    const mode = aksiDialogEkspor;
    const suratUntukDibagikan = dataTersimpanUntukDibagikan;
    if (mode === 'share') {
        if (!Array.isArray(suratUntukDibagikan) || suratUntukDibagikan.length === 0) {
            tutupDialogEkspor();
            showToast('Data yang akan dibagikan tidak ditemukan.');
            return;
        }
        shareDataTersimpan(suratUntukDibagikan, pilihan.value);
        tutupDialogEkspor();
        return;
    }
    tutupDialogEkspor();
    exportDataTerpilih(pilihan.value);
}

function buatPaketEksporTerpilih(daftarSurat, format) {
    const banyakData = daftarSurat.length > 1;
    if (format === 'shp') {
        const files = [];
        const namaDasarPerData = buatNamaDasarPerData(daftarSurat);
        daftarSurat.forEach((surat, index) => {
            files.push.apply(files, buatFileShapefile([surat], namaDasarPerData[index]));
        });
        if (files.length === 0) {
            throw new Error('Data terpilih tidak memiliki titik koordinat untuk SHP.');
        }
        return {
            konten: new Blob([buatZipTanpaKompresi(files)], { type: 'application/zip' }),
            namaFile: buatNamaFileEkspor(daftarSurat, 'zip'),
            mimeType: 'application/zip'
        };
    }

    if (banyakData) {
        const files = [];
        const namaDasarPerData = buatNamaDasarPerData(daftarSurat);
        daftarSurat.forEach((surat, index) => {
            const konten = buatKontenEksporSatu(surat, format);
            if (konten !== null) {
                files.push({
                    name: `${namaDasarPerData[index]}.${format}`,
                    data: new TextEncoder().encode(konten)
                });
            }
        });
        if (files.length === 0) {
            throw new Error('Tidak ada data berkoordinat untuk KML.');
        }
        return {
            konten: new Blob([buatZipTanpaKompresi(files)], { type: 'application/zip' }),
            namaFile: buatNamaFileEkspor(daftarSurat, 'zip'),
            mimeType: 'application/zip'
        };
    }

    const konten = buatKontenEksporSatu(daftarSurat[0], format);
    if (konten === null) {
        throw new Error('Data terpilih tidak memiliki titik koordinat untuk format ini.');
    }

    const mimeType = format === 'txt' ? 'text/plain' :
        format === 'xls' ? 'application/vnd.ms-excel' :
            'application/vnd.google-earth.kml+xml';
    return {
        konten,
        namaFile: buatNamaFileEkspor(daftarSurat, format),
        mimeType
    };
}

function shareDataTersimpan(daftarSurat, format) {
    let paketEkspor;
    let shareData = null;
    let fallbackAlasan = '';

    try {
        paketEkspor = buatPaketEksporTerpilih(daftarSurat, format);
    } catch (err) {
        console.error('Gagal menyiapkan file untuk dibagikan:', err);
        showToast('Gagal menyiapkan file: ' + err.message);
        return;
    }

    const judul = daftarSurat.length === 1
        ? labelDataTersimpan(daftarSurat[0])
        : `${daftarSurat.length} Data Tersimpan`;
    const teks = daftarSurat.length === 1
        ? `Data tersimpan: ${labelDataTersimpan(daftarSurat[0])}`
        : `${daftarSurat.length} data tersimpan`;

    if (!navigator.share || !navigator.canShare) {
        fallbackAlasan = 'Browser ini tidak mendukung berbagi file.';
    } else {
        // Coba beberapa tipe MIME; tiap browser punya daftar tipe file yang diizinkan.
        const kandidatTipe = paketEkspor.mimeType === 'application/zip'
            ? ['application/zip', 'application/octet-stream']
            : paketEkspor.mimeType === 'application/vnd.google-earth.kml+xml'
                ? [paketEkspor.mimeType, 'text/xml', 'application/octet-stream']
                : paketEkspor.mimeType === 'application/vnd.ms-excel'
                    ? [paketEkspor.mimeType, 'application/octet-stream']
                    : [paketEkspor.mimeType];

        for (const tipe of kandidatTipe) {
            try {
                const file = new File([paketEkspor.konten], paketEkspor.namaFile, { type: tipe });
                const calon = { title: judul, text: teks, files: [file] };
                if (navigator.canShare(calon)) { shareData = calon; break; }
                // Beberapa browser menolak jika ada title/text bersama files
                const hanyaFile = { files: [file] };
                if (navigator.canShare(hanyaFile)) { shareData = hanyaFile; break; }
            } catch (err) {
                console.warn('canShare gagal untuk tipe ' + tipe, err);
            }
        }
        if (!shareData) fallbackAlasan = 'Perangkat tidak mendukung Share file ini langsung.';
    }

    if (!shareData) {
        unduhFileUntukShareManual(paketEkspor, fallbackAlasan);
        return;
    }

    const tanganiKegagalanShare = (err) => {
        if (err && err.name === 'AbortError') return;
        console.error('Gagal membagikan data tersimpan:', err);
        unduhFileUntukShareManual(paketEkspor, 'Share gagal (' + ((err && err.message) || 'tidak diketahui') + ').');
    };

    try {
        navigator.share(shareData).catch(tanganiKegagalanShare);
    } catch (err) {
        tanganiKegagalanShare(err);
    }
}

function unduhFileUntukShareManual(paketEkspor, alasan) {
    try {
        unduhFile(paketEkspor.konten, paketEkspor.namaFile, paketEkspor.mimeType);
        showToast(`${alasan} File diunduh; bagikan melalui aplikasi Files.`);
    } catch (err) {
        console.error('Gagal mengunduh file untuk dibagikan:', err);
        showToast(`${alasan} File gagal diunduh: ${err.message}`);
    }
}

function exportDataTerpilih(format) {
    if (!format) {
        bukaDialogEkspor();
        return;
    }
    const idTerpilih = ambilIdTerpilih();

    if (idTerpilih.length === 0) {
        showToast('Pilih dulu data yang mau di-export.');
        return;
    }

    // Ambil semua record yang dicentang
    const janji = idTerpilih.map((id) => dbAmbilSurat(id));

    Promise.all(janji).then((daftarSurat) => {
        // Buang yang null (kalau ada ID yang tidak ditemukan)
        const valid = daftarSurat.filter((s) => s !== null && s !== undefined);

        if (valid.length === 0) {
            showToast('Tidak ada data yang bisa di-export.');
            return;
        }

        // Urutkan berdasarkan ID_Surat supaya rapi
        valid.sort((a, b) => (a.id_surat || '').localeCompare(b.id_surat || ''));
        const paketEkspor = buatPaketEksporTerpilih(valid, format);
        unduhFile(paketEkspor.konten, paketEkspor.namaFile, paketEkspor.mimeType);
        showToast(`✅ ${valid.length} data berhasil diekspor${paketEkspor.mimeType === 'application/zip' ? ' ke ZIP.' : '.'}`);
    }).catch((err) => {
        console.error('Gagal export:', err);
        showToast('Gagal export data: ' + err.message);
    });
}

function buatKontenEksporSatu(surat, format) {
    if (format === 'txt') return buatKontenTxt([surat]);
    if (format === 'xls') return buatKontenXls([surat]);
    if (format === 'kml') {
        const kml = buatKontenKml([surat]);
        return kml.featureCount ? kml.text : null;
    }
    throw new Error('Format ekspor tidak dikenal.');
}

function buatKontenTxt(daftarSurat) {
    const nilaiAtauStrip = (nilai) => nilai == null || nilai === '' ? '-' : String(nilai);
    const baris = [
        '========================================',
        '       DATA PERMOHONAN & KOORDINAT',
        '========================================'
    ];

    daftarSurat.forEach((surat, index) => {
        if (index > 0) baris.push('', '========================================');
        baris.push(
            '',
            `[DATA SURAT ${index + 1}]`,
            `ID Surat      : ${nilaiAtauStrip(surat.id_surat)}`,
            `Nama Data     : ${nilaiAtauStrip(labelDataTersimpan(surat))}`,
            `Tanggal Dibuat: ${nilaiAtauStrip(surat.tanggal_dibuat)}`,
            '',
            '[DATA PEMOHON]',
            `Nama Lengkap : ${nilaiAtauStrip(surat.nama_pemohon)}`,
            `Pekerjaan    : ${nilaiAtauStrip(surat.pekerjaan)}`,
            `Alamat KTP   : ${nilaiAtauStrip(surat.alamat_ktp)}`,
            `No. HP/WA    : ${nilaiAtauStrip(surat.no_hp)}`,
            `Keperluan    : ${nilaiAtauStrip(surat.keperluan)}`,
            '',
            '[LOKASI LAHAN]',
            `Jalan/Dusun  : ${nilaiAtauStrip(surat.jalan_dusun)}`,
            `Desa/Kel.    : ${nilaiAtauStrip(surat.desa)}`,
            `Kecamatan    : ${nilaiAtauStrip(surat.kecamatan)}`,
            `Kab/Prov     : ${nilaiAtauStrip(surat.kabupaten)}`,
            '',
            '----------------------------------------',
            'DAFTAR TITIK KOORDINAT TERCEK',
            '----------------------------------------'
        );

        const titik = surat.titik || [];
        if (titik.length === 0) {
            baris.push('Belum ada titik koordinat.');
            return;
        }
        titik.forEach((item, pointIndex) => {
            baris.push(
                `${item.no_titik || pointIndex + 1}. Titik ${item.no_titik || pointIndex + 1}`,
                `   Koordinat : ${nilaiAtauStrip(item.longitude)}, ${nilaiAtauStrip(item.latitude)}`,
                `   Akurasi   : ±${nilaiAtauStrip(item.akurasi)} m`,
                `   Waktu     : ${nilaiAtauStrip(item.waktu_ambil)}`,
                ''
            );
        });
    });

    return baris.join('\n');
}

/**
 * Bikin konten XLS format HTML table.
 * @param {Array} daftarSurat - array record surat dari IndexedDB
 * @returns {string} HTML lengkap siap diunduh
 */
function buatKontenXls(daftarSurat) {
    // Header kolom
    const kolom = [
        'ID_Surat', 'Nama_Data', 'Tanggal_Dibuat', 'Nama_Pemohon', 'Pekerjaan',
        'No_HP', 'Alamat_KTP', 'Keperluan', 'Jalan_Dusun_Lahan',
        'Desa_Kelurahan', 'Kecamatan', 'Kabupaten_Provinsi', 'TTD_ID',
        'No_Titik', 'Longitude', 'Latitude', 'Akurasi_m', 'Waktu_Ambil'
    ];

    let baris = '';

    daftarSurat.forEach((s) => {
        const titikArr = (s.titik && s.titik.length > 0) ? s.titik : [null];

        titikArr.forEach((t) => {
            const kolomNilai = [
                s.id_surat || '',
                labelDataTersimpan(s),
                s.tanggal_dibuat || '',
                s.nama_pemohon || '',
                s.pekerjaan || '',
                s.no_hp || '',
                s.alamat_ktp || '',
                s.keperluan || '',
                s.jalan_dusun || '',
                s.desa || '',
                s.kecamatan || '',
                s.kabupaten || '',
                s.ttd_id || '',
                t ? t.no_titik : '',
                t ? t.longitude : '',   // angka, biar Excel & ArcGIS baca sebagai number
                t ? t.latitude : '',
                t ? t.akurasi : '',
                t ? t.waktu_ambil : ''
            ];

            baris += '<tr>';
            kolomNilai.forEach((nilai) => {
                // Kalau angka, jangan diapit tanda kutip → Excel baca sebagai number
                // Kalau teks, escape HTML dan bungkus dengan mso-number-format agar tidak auto-convert
                if (typeof nilai === 'number') {
                    baris += `<td>${nilai}</td>`;
                } else {
                    baris += `<td style="mso-number-format:'\\@';">${escapeHtml(nilai)}</td>`;
                }
            });
            baris += '</tr>';
        });
    });

    const headerHtml = kolom.map((k) => `<th>${k}</th>`).join('');

    return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:x="urn:schemas-microsoft-com:office:excel"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta charset="UTF-8">
    <!--[if gte mso 9]>
    <xml>
        <x:ExcelWorkbook>
            <x:ExcelWorksheets>
                <x:ExcelWorksheet>
                    <x:Name>Data Surat</x:Name>
                    <x:WorksheetOptions>
                        <x:DisplayGridlines/>
                    </x:WorksheetOptions>
                </x:ExcelWorksheet>
            </x:ExcelWorksheets>
        </x:ExcelWorkbook>
    </xml>
    <![endif]-->
    <style>
        table { border-collapse: collapse; }
        th, td { border: 1px solid #999; padding: 4px 8px; font-family: Arial; font-size: 11pt; }
        th { background: #ddd; font-weight: bold; }
    </style>
</head>
<body>
    <table>
        <thead><tr>${headerHtml}</tr></thead>
        <tbody>${baris}</tbody>
    </table>
</body>
</html>`;
}

function labelDataTersimpan(surat) {
    return String(surat.nama_data || surat.nama_pemohon || 'Data_Tersimpan').trim() || 'Data_Tersimpan';
}

function sanitasiNamaBerkas(nama) {
    let hasil = String(nama || '')
        .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
        .replace(/\s+/g, '_')
        .replace(/_+/g, '_')
        .replace(/^[. ]+|[. ]+$/g, '')
        .slice(0, 100);
    if (!hasil) hasil = 'Data_Tersimpan';
    if (/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(hasil)) {
        hasil = `Data_${hasil}`;
    }
    return hasil;
}

function buatNamaDasarPerData(daftarSurat) {
    const dipakai = new Set();
    const labels = buatLabelTampilanUnik(daftarSurat);
    return labels.map((label) => {
        const namaAsli = sanitasiNamaBerkas(label);
        let dasar = namaAsli;
        let nomor = 1;
        while (dipakai.has(dasar.toLowerCase())) {
            const akhiran = ` (${nomor++})`;
            dasar = `${namaAsli.slice(0, 100 - akhiran.length)}${akhiran}`;
        }
        dipakai.add(dasar.toLowerCase());
        return dasar;
    });
}

function buatNamaDasarEkspor(daftarSurat) {
    const labels = Array.from(new Set(daftarSurat.map(labelDataTersimpan)));
    return sanitasiNamaBerkas(labels.join('_dan_'));
}

function tanggalNamaEkspor() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function buatNamaFileEkspor(daftarSurat, ekstensi) {
    return `${buatNamaDasarEkspor(daftarSurat)}_${tanggalNamaEkspor()}.${ekstensi}`;
}

function escapeXml(nilai) {
    return String(nilai == null ? '' : nilai)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function koordinatValid(longitude, latitude) {
    return Number.isFinite(longitude) && Number.isFinite(latitude) &&
        longitude >= -180 && longitude <= 180 && latitude >= -90 && latitude <= 90;
}

function buatDataTitikEkspor(surat, titik, index) {
    return {
        ID_Surat: surat.id_surat || '',
        Nama_Data: labelDataTersimpan(surat),
        Tanggal_Dibuat: surat.tanggal_dibuat || '',
        Nama_Pemohon: surat.nama_pemohon || '',
        Pekerjaan: surat.pekerjaan || '',
        No_HP: surat.no_hp || '',
        Alamat_KTP: surat.alamat_ktp || '',
        Keperluan: surat.keperluan || '',
        Jalan_Dusun_Lahan: surat.jalan_dusun || '',
        Desa_Kelurahan: surat.desa || '',
        Kecamatan: surat.kecamatan || '',
        Kabupaten_Provinsi: surat.kabupaten || '',
        TTD_ID: surat.ttd_id || '',
        No_Titik: titik.no_titik || index + 1,
        Longitude: Number(titik.longitude),
        Latitude: Number(titik.latitude),
        Akurasi_m: Number(titik.akurasi) || 0,
        Waktu_Ambil: titik.waktu_ambil || ''
    };
}

function ambilFiturEkspor(daftarSurat) {
    const fitur = [];
    daftarSurat.forEach((surat) => {
        (surat.titik || []).forEach((titik, index) => {
            const data = buatDataTitikEkspor(surat, titik, index);
            if (koordinatValid(data.Longitude, data.Latitude)) {
                fitur.push({ data, longitude: data.Longitude, latitude: data.Latitude });
            }
        });
    });
    return fitur;
}

function buatKontenKml(daftarSurat) {
    const fitur = ambilFiturEkspor(daftarSurat);
    const placemarks = fitur.map((item) => {
        const values = Object.keys(item.data).map((key) =>
            `<Data name="${escapeXml(key)}"><value>${escapeXml(item.data[key])}</value></Data>`
        ).join('');
        const name = `${item.data.Nama_Data || 'Data tersimpan'} - Titik ${item.data.No_Titik}`;
        return `<Placemark><name>${escapeXml(name)}</name><ExtendedData>${values}</ExtendedData>` +
            `<Point><coordinates>${item.longitude},${item.latitude},0</coordinates></Point></Placemark>`;
    }).join('');

    return {
        featureCount: fitur.length,
        text: '<?xml version="1.0" encoding="UTF-8"?>' +
            '<kml xmlns="http://www.opengis.net/kml/2.2"><Document>' +
            `<name>${escapeXml(buatNamaDasarEkspor(daftarSurat))}</name>${placemarks}</Document></kml>`
    };
}

const SHAPEFILE_FIELDS = [
    { key: 'ID_Surat', name: 'ID_SURAT', type: 'C', width: 64 },
    { key: 'Nama_Data', name: 'NAMA_DATA', type: 'C', width: 120 },
    { key: 'Tanggal_Dibuat', name: 'TGL_BUAT', type: 'C', width: 30 },
    { key: 'Nama_Pemohon', name: 'NAMA_PMHN', type: 'C', width: 120 },
    { key: 'Pekerjaan', name: 'PEKERJAAN', type: 'C', width: 80 },
    { key: 'No_HP', name: 'NO_HP', type: 'C', width: 32 },
    { key: 'Alamat_KTP', name: 'ALAMAT_KTP', type: 'C', width: 200 },
    { key: 'Keperluan', name: 'KEPERLUAN', type: 'C', width: 200 },
    { key: 'Jalan_Dusun_Lahan', name: 'JLN_DUSUN', type: 'C', width: 120 },
    { key: 'Desa_Kelurahan', name: 'DESA_KEL', type: 'C', width: 100 },
    { key: 'Kecamatan', name: 'KECAMATAN', type: 'C', width: 100 },
    { key: 'Kabupaten_Provinsi', name: 'KAB_PROV', type: 'C', width: 120 },
    { key: 'TTD_ID', name: 'TTD_ID', type: 'C', width: 40 },
    { key: 'No_Titik', name: 'NO_TITIK', type: 'N', width: 8, decimals: 0 },
    { key: 'Longitude', name: 'LONGITUDE', type: 'N', width: 20, decimals: 8 },
    { key: 'Latitude', name: 'LATITUDE', type: 'N', width: 20, decimals: 8 },
    { key: 'Akurasi_m', name: 'AKURASI_M', type: 'N', width: 12, decimals: 2 },
    { key: 'Waktu_Ambil', name: 'WKT_AMBIL', type: 'C', width: 30 }
];

function gabungByte(bagian) {
    const panjang = bagian.reduce((total, item) => total + item.length, 0);
    const hasil = new Uint8Array(panjang);
    let offset = 0;
    bagian.forEach((item) => {
        hasil.set(item, offset);
        offset += item.length;
    });
    return hasil;
}

function buatHeaderShape(panjangByte, bounds) {
    const header = new Uint8Array(100);
    const view = new DataView(header.buffer);
    view.setInt32(0, 9994, false);
    view.setInt32(24, panjangByte / 2, false);
    view.setInt32(28, 1000, true);
    view.setInt32(32, 1, true);
    view.setFloat64(36, bounds.minX, true);
    view.setFloat64(44, bounds.minY, true);
    view.setFloat64(52, bounds.maxX, true);
    view.setFloat64(60, bounds.maxY, true);
    view.setFloat64(68, 0, true);
    view.setFloat64(76, 0, true);
    view.setFloat64(84, 0, true);
    view.setFloat64(92, 0, true);
    return header;
}

function buatFileShp(fitur) {
    const longitudes = fitur.map((item) => item.longitude);
    const latitudes = fitur.map((item) => item.latitude);
    const bounds = {
        minX: Math.min.apply(null, longitudes),
        minY: Math.min.apply(null, latitudes),
        maxX: Math.max.apply(null, longitudes),
        maxY: Math.max.apply(null, latitudes)
    };
    const panjangShp = 100 + fitur.length * 28;
    const shp = new Uint8Array(panjangShp);
    shp.set(buatHeaderShape(panjangShp, bounds));
    const shpView = new DataView(shp.buffer);
    const shx = new Uint8Array(100 + fitur.length * 8);
    shx.set(buatHeaderShape(shx.length, bounds));
    const shxView = new DataView(shx.buffer);

    fitur.forEach((item, index) => {
        const shpOffset = 100 + index * 28;
        shpView.setInt32(shpOffset, index + 1, false);
        shpView.setInt32(shpOffset + 4, 10, false);
        shpView.setInt32(shpOffset + 8, 1, true);
        shpView.setFloat64(shpOffset + 12, item.longitude, true);
        shpView.setFloat64(shpOffset + 20, item.latitude, true);

        const shxOffset = 100 + index * 8;
        shxView.setInt32(shxOffset, 50 + index * 14, false);
        shxView.setInt32(shxOffset + 4, 10, false);
    });

    return { shp, shx };
}

function utf8Terbatas(teks, batasByte) {
    const encoder = new TextEncoder();
    let hasil = '';
    let jumlahByte = 0;
    for (const karakter of String(teks)) {
        const ukuran = encoder.encode(karakter).length;
        if (jumlahByte + ukuran > batasByte) break;
        hasil += karakter;
        jumlahByte += ukuran;
    }
    return encoder.encode(hasil);
}

function buatFileDbf(fitur) {
    const encoder = new TextEncoder();
    const headerLength = 32 + SHAPEFILE_FIELDS.length * 32 + 1;
    const recordLength = 1 + SHAPEFILE_FIELDS.reduce((sum, field) => sum + field.width, 0);
    const dbf = new Uint8Array(headerLength + fitur.length * recordLength + 1);
    const view = new DataView(dbf.buffer);
    const now = new Date();
    dbf[0] = 0x03;
    dbf[1] = now.getFullYear() - 1900;
    dbf[2] = now.getMonth() + 1;
    dbf[3] = now.getDate();
    view.setUint32(4, fitur.length, true);
    view.setUint16(8, headerLength, true);
    view.setUint16(10, recordLength, true);
    dbf[29] = 0x57;

    let fieldOffset = 32;
    SHAPEFILE_FIELDS.forEach((field) => {
        dbf.set(encoder.encode(field.name).slice(0, 10), fieldOffset);
        dbf[fieldOffset + 11] = field.type.charCodeAt(0);
        dbf[fieldOffset + 16] = field.width;
        dbf[fieldOffset + 17] = field.decimals || 0;
        fieldOffset += 32;
    });
    dbf[fieldOffset] = 0x0d;

    fitur.forEach((item, rowIndex) => {
        let offset = headerLength + rowIndex * recordLength;
        dbf[offset++] = 0x20;
        SHAPEFILE_FIELDS.forEach((field) => {
            const value = item.data[field.key];
            let bytes;
            if (field.type === 'N') {
                const number = Number(value);
                const numeric = Number.isFinite(number)
                    ? number.toFixed(field.decimals || 0)
                    : '';
                bytes = encoder.encode(numeric).slice(-field.width);
                const cell = new Uint8Array(field.width);
                cell.fill(0x20);
                cell.set(bytes, field.width - bytes.length);
                bytes = cell;
            } else {
                bytes = utf8Terbatas(value || '', field.width);
                const cell = new Uint8Array(field.width);
                cell.fill(0x20);
                cell.set(bytes);
                bytes = cell;
            }
            dbf.set(bytes, offset);
            offset += field.width;
        });
    });
    dbf[dbf.length - 1] = 0x1a;
    return dbf;
}

function buatTabelCrc32() {
    const tabel = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        tabel[n] = c >>> 0;
    }
    return tabel;
}

function hitungCrc32(data) {
    const tabel = buatTabelCrc32();
    let crc = 0xffffffff;
    for (let i = 0; i < data.length; i++) {
        crc = tabel[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
}

function buatZipTanpaKompresi(files) {
    const encoder = new TextEncoder();
    const lokal = [];
    const pusat = [];
    let offset = 0;

    files.forEach((file) => {
        const nama = encoder.encode(file.name);
        const data = file.data;
        const crc = hitungCrc32(data);
        const header = new Uint8Array(30 + nama.length);
        const view = new DataView(header.buffer);
        view.setUint32(0, 0x04034b50, true);
        view.setUint16(4, 20, true);
        view.setUint16(6, 0x0800, true);
        view.setUint16(8, 0, true);
        view.setUint32(14, crc, true);
        view.setUint32(18, data.length, true);
        view.setUint32(22, data.length, true);
        view.setUint16(26, nama.length, true);
        header.set(nama, 30);
        lokal.push(header, data);

        const central = new Uint8Array(46 + nama.length);
        const centralView = new DataView(central.buffer);
        centralView.setUint32(0, 0x02014b50, true);
        centralView.setUint16(4, 20, true);
        centralView.setUint16(6, 20, true);
        centralView.setUint16(8, 0x0800, true);
        centralView.setUint16(10, 0, true);
        centralView.setUint32(16, crc, true);
        centralView.setUint32(20, data.length, true);
        centralView.setUint32(24, data.length, true);
        centralView.setUint16(28, nama.length, true);
        centralView.setUint32(42, offset, true);
        central.set(nama, 46);
        pusat.push(central);
        offset += header.length + data.length;
    });

    const pusatBytes = gabungByte(pusat);
    const akhir = new Uint8Array(22);
    const akhirView = new DataView(akhir.buffer);
    akhirView.setUint32(0, 0x06054b50, true);
    akhirView.setUint16(8, files.length, true);
    akhirView.setUint16(10, files.length, true);
    akhirView.setUint32(12, pusatBytes.length, true);
    akhirView.setUint32(16, offset, true);
    return gabungByte(lokal.concat([pusatBytes, akhir]));
}

function buatFileShapefile(daftarSurat, namaDasar) {
    const fitur = ambilFiturEkspor(daftarSurat);
    if (fitur.length === 0) return [];

    const shapes = buatFileShp(fitur);
    const projection = new TextEncoder().encode(
        'GEOGCS["GCS_WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137,298.257223563]],' +
        'PRIMEM["Greenwich",0],UNIT["Degree",0.0174532925199433]]'
    );
    return [
        { name: `${namaDasar}.shp`, data: shapes.shp },
        { name: `${namaDasar}.shx`, data: shapes.shx },
        { name: `${namaDasar}.dbf`, data: buatFileDbf(fitur) },
        { name: `${namaDasar}.prj`, data: projection },
        { name: `${namaDasar}.cpg`, data: new TextEncoder().encode('UTF-8') }
    ];
}

/**
 * Unduh string sebagai file.
 */
function unduhFile(konten, namaFile, mimeType) {
    let url = '';
    let anchor = null;
    try {
        const blob = konten instanceof Blob
            ? konten
            : new Blob([konten], { type: mimeType + ';charset=utf-8' });
        url = URL.createObjectURL(blob);
        anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = namaFile;
        document.body.appendChild(anchor);
        anchor.click();
    } catch (err) {
        throw new Error('Gagal mengunduh file: ' + err.message);
    } finally {
        if (anchor && anchor.parentNode) anchor.parentNode.removeChild(anchor);
        if (url) URL.revokeObjectURL(url);
    }
}
/* ============================================================
   IMPORT DATA TERSIMPAN — XLS, KML, SHAPEFILE
   ============================================================ */

/**
 * Dipanggil dari tombol import pada popup data tersimpan.
 * Buka dialog pilih file.
 */
function picuImportData() {
    const input = document.getElementById('file-input-import-data');
    if (input) input.click();
}

function picuImportXls() {
    picuImportData();
}

/**
 * Impor XLS, KML, atau shapefile terkompresi ZIP.
 */
function bacaFileDataTersimpan(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    const ekstensi = file.name.split('.').pop().toLowerCase();

    reader.onload = async function (e) {
        try {
            let hasil;
            if (ekstensi === 'xls') {
                const baris = parseXlsKeBaris(e.target.result);
                hasil = groupBarisKeSurat(baris);
            } else if (ekstensi === 'kml') {
                const fitur = parseKmlFitur(e.target.result);
                hasil = await groupFiturKeSurat(fitur, file.name);
            } else if (ekstensi === 'zip') {
                hasil = await parseZipEkspor(e.target.result, file.name);
            } else if (ekstensi === 'xlsx') {
                throw new Error('Format XLSX belum didukung. Simpan file sebagai XLS lalu coba lagi.');
            } else {
                throw new Error('Pilih file XLS, KML, atau ZIP shapefile.');
            }

            if (!hasil || !hasil.surat || hasil.surat.length === 0) {
                showToast('File tidak berisi data yang bisa dibaca.');
                return;
            }

            simpanHasilImport(hasil);
        } catch (err) {
            console.error('Gagal mengimpor data tersimpan:', err);
            showToast('Gagal mengimpor file: ' + err.message);
        } finally {
            event.target.value = '';
        }
    };

    reader.onerror = function () {
        showToast('Gagal membaca file.');
        event.target.value = '';
    };

    if (ekstensi === 'zip') reader.readAsArrayBuffer(file);
    else reader.readAsText(file);
}

function bacaFileXls(event) {
    bacaFileDataTersimpan(event);
}

function parseKmlFitur(kml) {
    const doc = new DOMParser().parseFromString(kml, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length > 0) {
        throw new Error('Dokumen KML tidak valid.');
    }

    const placemarks = Array.from(doc.getElementsByTagNameNS('*', 'Placemark'));
    const fitur = [];
    placemarks.forEach((placemark) => {
        const properties = {};
        const name = placemark.getElementsByTagNameNS('*', 'name')[0];
        if (name) properties.Nama_Pemohon = (name.textContent || '').trim();

        Array.from(placemark.getElementsByTagNameNS('*', 'Data')).forEach((data) => {
            const key = data.getAttribute('name');
            const value = data.getElementsByTagNameNS('*', 'value')[0];
            if (key && value) properties[key] = (value.textContent || '').trim();
        });
        Array.from(placemark.getElementsByTagNameNS('*', 'SimpleData')).forEach((data) => {
            const key = data.getAttribute('name');
            if (key) properties[key] = (data.textContent || '').trim();
        });

        Array.from(placemark.getElementsByTagNameNS('*', 'Point')).forEach((point) => {
            const coordinates = point.getElementsByTagNameNS('*', 'coordinates')[0];
            if (!coordinates) return;
            (coordinates.textContent || '').trim().split(/\s+/).forEach((coordinate) => {
                const values = coordinate.split(',');
                if (values.length < 2 || values[0] === '' || values[1] === '') return;
                const longitude = Number(values[0]);
                const latitude = Number(values[1]);
                if (koordinatValid(longitude, latitude)) {
                    fitur.push({ longitude, latitude, properties });
                }
            });
        });
    });

    if (fitur.length === 0) throw new Error('Tidak ditemukan fitur titik berkoordinat di KML.');
    return fitur;
}

function byteView(bytes) {
    return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}

async function dekompresiZip(bytes, method) {
    if (method === 0) return bytes;
    if (method !== 8) throw new Error(`Metode kompresi ZIP ${method} tidak didukung.`);
    if (typeof DecompressionStream === 'undefined') {
        throw new Error('Browser ini tidak mendukung ZIP terkompresi. Coba ZIP tanpa kompresi.');
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function bacaArsipZip(buffer) {
    const bytes = new Uint8Array(buffer);
    const view = byteView(bytes);
    let eocd = -1;
    const awalCari = Math.max(0, bytes.length - 65557);
    for (let offset = bytes.length - 22; offset >= awalCari; offset--) {
        if (view.getUint32(offset, true) === 0x06054b50) {
            eocd = offset;
            break;
        }
    }
    if (eocd < 0) throw new Error('Struktur ZIP tidak valid.');

    const jumlah = view.getUint16(eocd + 10, true);
    let offset = view.getUint32(eocd + 16, true);
    const decoder = new TextDecoder();
    const files = new Map();
    for (let i = 0; i < jumlah; i++) {
        if (view.getUint32(offset, true) !== 0x02014b50) {
            throw new Error('Daftar isi ZIP tidak valid.');
        }
        const flags = view.getUint16(offset + 8, true);
        if (flags & 1) throw new Error('ZIP terenkripsi tidak dapat diimpor.');
        const method = view.getUint16(offset + 10, true);
        const compressedSize = view.getUint32(offset + 20, true);
        const expectedSize = view.getUint32(offset + 24, true);
        const expectedCrc = view.getUint32(offset + 16, true);
        const nameLength = view.getUint16(offset + 28, true);
        const extraLength = view.getUint16(offset + 30, true);
        const commentLength = view.getUint16(offset + 32, true);
        const localOffset = view.getUint32(offset + 42, true);
        const name = decoder.decode(bytes.slice(offset + 46, offset + 46 + nameLength));
        offset += 46 + nameLength + extraLength + commentLength;
        if (name.endsWith('/')) continue;

        if (view.getUint32(localOffset, true) !== 0x04034b50) {
            throw new Error(`Header ZIP untuk ${name} tidak valid.`);
        }
        const localNameLength = view.getUint16(localOffset + 26, true);
        const localExtraLength = view.getUint16(localOffset + 28, true);
        const dataStart = localOffset + 30 + localNameLength + localExtraLength;
        const compressed = bytes.slice(dataStart, dataStart + compressedSize);
        const content = await dekompresiZip(compressed, method);
        if (content.length !== expectedSize || hitungCrc32(content) !== expectedCrc) {
            throw new Error(`Isi ZIP ${name} rusak atau tidak lengkap.`);
        }
        files.set(name.toLowerCase(), content);
    }
    return files;
}

function parseDbf(bytes, cpg) {
    if (bytes.length < 33) throw new Error('File DBF tidak valid.');
    const view = byteView(bytes);
    const recordCount = view.getUint32(4, true);
    const headerLength = view.getUint16(8, true);
    const recordLength = view.getUint16(10, true);
    const fields = [];
    let offset = 32;
    while (offset < headerLength && bytes[offset] !== 0x0d) {
        const fieldName = new TextDecoder().decode(bytes.slice(offset, offset + 11))
            .replace(/\0.*$/, '').trim();
        fields.push({
            name: fieldName,
            type: String.fromCharCode(bytes[offset + 11]),
            width: bytes[offset + 16],
            decimals: bytes[offset + 17]
        });
        offset += 32;
    }

    let encoding = 'utf-8';
    const cpgText = cpg ? new TextDecoder().decode(cpg).trim() : '';
    if (/^(1252|ANSI 1252)$/i.test(cpgText)) encoding = 'windows-1252';
    else if (/^(ISO-8859-1|LATIN1)$/i.test(cpgText)) encoding = 'iso-8859-1';
    const decoder = new TextDecoder(encoding);
    const records = [];
    for (let row = 0; row < recordCount; row++) {
        const rowStart = headerLength + row * recordLength;
        if (rowStart + recordLength > bytes.length) break;
        if (bytes[rowStart] === 0x2a) {
            records.push(null);
            continue;
        }
        let cellOffset = rowStart + 1;
        const record = {};
        fields.forEach((field) => {
            const value = decoder.decode(bytes.slice(cellOffset, cellOffset + field.width)).trim();
            record[field.name] = field.type === 'N' || field.type === 'F'
                ? (value === '' ? '' : Number(value))
                : value;
            cellOffset += field.width;
        });
        records.push(record);
    }
    return records;
}

function parseShpTitik(bytes) {
    if (bytes.length < 100) throw new Error('File SHP tidak valid.');
    const view = byteView(bytes);
    if (view.getInt32(0, false) !== 9994) throw new Error('Header SHP tidak valid.');
    const headerType = view.getInt32(32, true);
    if (![1, 11, 21].includes(headerType)) {
        throw new Error('Shapefile harus berisi geometri titik (Point).');
    }

    const fitur = [];
    let offset = 100;
    while (offset + 8 <= bytes.length) {
        const contentLength = view.getInt32(offset + 4, false) * 2;
        const contentStart = offset + 8;
        if (contentLength < 4 || contentStart + contentLength > bytes.length) {
            throw new Error('Data geometri SHP terpotong atau tidak valid.');
        }
        const shapeType = view.getInt32(contentStart, true);
        if (shapeType === 0) {
            fitur.push(null);
        } else if ([1, 11, 21].includes(shapeType) && contentLength >= 20) {
            const longitude = view.getFloat64(contentStart + 4, true);
            const latitude = view.getFloat64(contentStart + 12, true);
            fitur.push(koordinatValid(longitude, latitude) ? { longitude, latitude } : null);
        } else {
            throw new Error('Shapefile harus berisi geometri titik (Point).');
        }
        offset = contentStart + contentLength;
    }
    return fitur;
}

function parseShapefileDariArsip(files, shpPath) {
    const base = shpPath.slice(0, -4);
    const shp = files.get(shpPath);
    const dbf = files.get(`${base}.dbf`);
    const prj = files.get(`${base}.prj`);
    const cpg = files.get(`${base}.cpg`);
    if (!dbf) throw new Error('File DBF tidak ditemukan di dalam ZIP shapefile.');
    if (!prj) throw new Error('File PRJ tidak ditemukan; proyeksi harus WGS84.');
    const projection = new TextDecoder().decode(prj).toUpperCase();
    const isGeographic = /^(GEOGCS|GEOGCRS|GEODCRS)\s*\[/.test(projection.trim());
    const isWgs84 = projection.includes('WGS_1984') || projection.includes('WGS 84');
    if (!isGeographic || !isWgs84) {
        throw new Error('Shapefile harus memakai proyeksi geografis WGS84 (EPSG:4326).');
    }

    const geometri = parseShpTitik(shp);
    const atribut = parseDbf(dbf, cpg);
    return geometri.reduce((hasil, titik, index) => {
        if (titik && atribut[index]) {
            hasil.push(Object.assign(titik, { properties: atribut[index] }));
        }
        return hasil;
    }, []);
}

async function parseZipEkspor(buffer, namaFile) {
    const files = await bacaArsipZip(buffer);
    const entries = Array.from(files.keys());
    const shpPaths = entries.filter((name) => name.endsWith('.shp'));
    const kmlPaths = entries.filter((name) => name.endsWith('.kml'));
    const xlsPaths = entries.filter((name) => name.endsWith('.xls'));
    const formats = [shpPaths, kmlPaths, xlsPaths].filter((paths) => paths.length > 0);
    if (formats.length === 0) {
        throw new Error('ZIP tidak berisi XLS, KML, atau shapefile yang didukung.');
    }
    if (formats.length > 1) {
        throw new Error('ZIP harus berisi satu jenis data: shapefile, KML, atau XLS.');
    }

    if (shpPaths.length > 0) {
        const fitur = [];
        shpPaths.forEach((path) => {
            fitur.push.apply(fitur, parseShapefileDariArsip(files, path));
        });
        return groupFiturKeSurat(fitur, namaFile);
    }

    if (kmlPaths.length > 0) {
        const decoder = new TextDecoder();
        const fitur = [];
        kmlPaths.forEach((path) => {
            fitur.push.apply(fitur, parseKmlFitur(decoder.decode(files.get(path))));
        });
        return groupFiturKeSurat(fitur, namaFile);
    }

    const decoder = new TextDecoder();
    const baris = [];
    xlsPaths.forEach((path) => {
        baris.push.apply(baris, parseXlsKeBaris(decoder.decode(files.get(path))));
    });
    return groupBarisKeSurat(baris);
}

function normalisasiNamaKolom(nama) {
    return String(nama || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function ambilPropertiFitur(properties, aliases) {
    const entries = Object.keys(properties || {}).map((key) => [normalisasiNamaKolom(key), properties[key]]);
    for (const alias of aliases) {
        const normalized = normalisasiNamaKolom(alias);
        const match = entries.find((entry) => entry[0] === normalized);
        if (match && match[1] !== '' && match[1] != null) return match[1];
    }
    return '';
}

function groupFiturKeSurat(fitur, namaFile) {
    if (!fitur.length) return Promise.resolve({ surat: [], dilewati: 0 });
    const fields = {
        id: ['ID_Surat', 'ID_SURAT'],
        namaData: ['Nama_Data', 'NAMA_DATA'],
        tanggal: ['Tanggal_Dibuat', 'TGL_BUAT'],
        nama: ['Nama_Pemohon', 'NAMA_PMHN', 'NAME'],
        pekerjaan: ['Pekerjaan'],
        noHp: ['No_HP', 'NO_HP'],
        alamat: ['Alamat_KTP'],
        keperluan: ['Keperluan'],
        jalan: ['Jalan_Dusun_Lahan', 'JLN_DUSUN'],
        desa: ['Desa_Kelurahan', 'DESA_KEL'],
        kecamatan: ['Kecamatan'],
        kabupaten: ['Kabupaten_Provinsi', 'KAB_PROV'],
        nomor: ['No_Titik', 'NO_TITIK'],
        akurasi: ['Akurasi_m', 'AKURASI_M'],
        waktu: ['Waktu_Ambil', 'WKT_AMBIL']
    };
    const fallbackName = namaFile.replace(/\.[^.]+$/, '') || 'Impor data';
    const groups = new Map();
    fitur.forEach((item) => {
        const properties = item.properties || {};
        const id = String(ambilPropertiFitur(properties, fields.id) || '').trim();
        const key = id ? `id:${id}` : 'file:no-id';
        if (!groups.has(key)) {
            groups.set(key, {
                id_surat: id,
                nama_data: String(ambilPropertiFitur(properties, fields.namaData) || ''),
                tanggal_dibuat: String(ambilPropertiFitur(properties, fields.tanggal) || ''),
                nama_pemohon: String(ambilPropertiFitur(properties, fields.nama) || fallbackName),
                pekerjaan: String(ambilPropertiFitur(properties, fields.pekerjaan) || ''),
                no_hp: String(ambilPropertiFitur(properties, fields.noHp) || ''),
                alamat_ktp: String(ambilPropertiFitur(properties, fields.alamat) || ''),
                keperluan: String(ambilPropertiFitur(properties, fields.keperluan) || ''),
                jalan_dusun: String(ambilPropertiFitur(properties, fields.jalan) || ''),
                desa: String(ambilPropertiFitur(properties, fields.desa) || ''),
                kecamatan: String(ambilPropertiFitur(properties, fields.kecamatan) || ''),
                kabupaten: String(ambilPropertiFitur(properties, fields.kabupaten) || ''),
                ttd_id: '',
                titik: []
            });
        }
        const surat = groups.get(key);
        const nomor = Number(ambilPropertiFitur(properties, fields.nomor));
        const akurasi = Number(ambilPropertiFitur(properties, fields.akurasi));
        surat.titik.push({
            no_titik: Number.isFinite(nomor) && nomor > 0 ? nomor : surat.titik.length + 1,
            longitude: item.longitude,
            latitude: item.latitude,
            akurasi: Number.isFinite(akurasi) ? akurasi : 0,
            waktu_ambil: String(ambilPropertiFitur(properties, fields.waktu) || '')
        });
    });

    return dbAmbilSemuaSurat().then((existing) => {
        const usedIds = new Set(existing.map((surat) => surat.id_surat));
        let index = 1;
        const now = new Date();
        const prefix = 'SRT-' + now.getFullYear() +
            String(now.getMonth() + 1).padStart(2, '0') +
            String(now.getDate()).padStart(2, '0') + '-';
        existing.forEach((surat) => {
            if (surat.id_surat && surat.id_surat.indexOf(prefix) === 0) {
                const number = parseInt(surat.id_surat.slice(prefix.length), 10);
                if (Number.isFinite(number)) index = Math.max(index, number + 1);
            }
        });
        const surat = Array.from(groups.values());
        surat.forEach((item) => {
            if (item.id_surat) {
                usedIds.add(item.id_surat);
                return;
            }
            let id;
            do {
                id = prefix + String(index++).padStart(3, '0');
            } while (usedIds.has(id));
            item.id_surat = id;
            usedIds.add(id);
        });
        return { surat, dilewati: 0 };
    });
}

/**
 * Parse isi HTML (dari file .xls) menjadi array baris.
 * Tiap baris = object dengan nama kolom sebagai key.
 *
 * @param {string} html
 * @returns {Array<Object>}
 */
function parseXlsKeBaris(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    const tabel = doc.querySelector('table');
    if (!tabel) throw new Error('Tabel tidak ditemukan di file.');

    const barisHtml = tabel.querySelectorAll('tr');
    if (barisHtml.length < 2) return [];

    // Baris pertama = header
    const headerSel = barisHtml[0].querySelectorAll('th, td');
    const header = [];
    headerSel.forEach((sel) => {
        header.push((sel.textContent || '').trim());
    });

    // Validasi kolom wajib
    const kolomWajib = ['ID_Surat', 'Nama_Pemohon', 'Longitude', 'Latitude'];
    for (const k of kolomWajib) {
        if (!header.includes(k)) {
            throw new Error(`Kolom "${k}" tidak ditemukan.`);
        }
    }

    // Baris data
    const hasil = [];
    for (let i = 1; i < barisHtml.length; i++) {
        const sel = barisHtml[i].querySelectorAll('td');
        if (sel.length === 0) continue;

        const obj = {};
        header.forEach((namaKolom, idx) => {
            const nilai = sel[idx] ? (sel[idx].textContent || '').trim() : '';
            obj[namaKolom] = nilai;
        });

        hasil.push(obj);
    }

    return hasil;
}

/**
 * Group baris berdasarkan ID_Surat.
 * @param {Array<Object>} baris
 * @returns {{ surat: Array<Object>, dilewati: number }}
 */
function groupBarisKeSurat(baris) {
    const peta = new Map(); // id_surat → { dataSurat, titik[] }
    let dilewati = 0;

    baris.forEach((b) => {
        const idSurat = (b.ID_Surat || '').trim();
        const nama = (b.Nama_Pemohon || '').trim();

        // Lewati baris tanpa ID atau tanpa nama
        if (!idSurat || !nama) {
            dilewati++;
            return;
        }

        if (!peta.has(idSurat)) {
            peta.set(idSurat, {
                id_surat: idSurat,
                nama_data: b.Nama_Data || b.Nama_Pemohon || '',
                tanggal_dibuat: b.Tanggal_Dibuat || '',
                nama_pemohon: nama,
                pekerjaan: b.Pekerjaan || '',
                no_hp: b.No_HP || '',
                alamat_ktp: b.Alamat_KTP || '',
                keperluan: b.Keperluan || '',
                jalan_dusun: b.Jalan_Dusun_Lahan || '',
                desa: b.Desa_Kelurahan || '',
                kecamatan: b.Kecamatan || '',
                kabupaten: b.Kabupaten_Provinsi || '',
                ttd_id: b.TTD_ID || '',
                titik: []
            });
        }

        // Tambah titik (kalau ada)
        const lng = parseFloat(b.Longitude);
        const lat = parseFloat(b.Latitude);

        if (Number.isFinite(lng) && Number.isFinite(lat)) {
            const grup = peta.get(idSurat);
            grup.titik.push({
                no_titik: parseInt(b.No_Titik, 10) || (grup.titik.length + 1),
                longitude: lng,
                latitude: lat,
                akurasi: parseFloat(b.Akurasi_m) || 0,
                waktu_ambil: b.Waktu_Ambil || ''
            });
        }
    });

    // Urutkan titik dalam tiap surat berdasarkan no_titik
    const surat = Array.from(peta.values());
    surat.forEach((s) => {
        s.titik.sort((a, b) => (a.no_titik || 0) - (b.no_titik || 0));
    });

    return { surat, dilewati };
}

/**
 * Simpan hasil import ke IndexedDB (mode: timpa kalau ID sama).
 */
function simpanHasilImport(hasil) {
    const { surat, dilewati } = hasil;

    let ditambah = 0;
    let ditimpa = 0;
    let rantai = Promise.resolve();

    surat.forEach((s) => {
        rantai = rantai.then(() => {
            return dbAmbilSurat(s.id_surat).then((lama) => {
                if (lama && lama.ttd_id && !s.ttd_id) {
                    s.ttd_id = lama.ttd_id;
                }
                // Kalau sudah ada, hapus TTD lamanya (kalau ada dan beda)
                if (lama && lama.ttd_id && lama.ttd_id !== s.ttd_id) {
                    return dbHapusTtd(lama.ttd_id).then(() => {
                        return dbSimpanSurat(s).then(() => { ditimpa++; });
                    });
                }
                return dbSimpanSurat(s).then(() => {
                    if (lama) ditimpa++;
                    else ditambah++;
                });
            });
        });
    });

    rantai.then(() => {
        let pesan = `✅ Import selesai.\n\n`;
        pesan += `• ${ditambah} surat ditambahkan\n`;
        pesan += `• ${ditimpa} surat ditimpa\n`;
        if (dilewati > 0) pesan += `• ${dilewati} baris dilewati (data tidak lengkap)`;

        showToast(pesan);
        muatDaftarData(); // refresh popup
    }).catch((err) => {
        console.error('Gagal simpan hasil import:', err);
        showToast('Gagal menyimpan hasil import: ' + err.message);
    });
}
/* ============================================================
   POPUP DATA TERSIMPAN
   ============================================================ */

let _daftarSuratCache = []; // cache hasil getAll() untuk filter & render
let _bukaDataKePeta = false;

function bukaPopupData(untukPeta = false) {
    _bukaDataKePeta = untukPeta;
    const modal = document.getElementById('modal-data-tersimpan');
    if (modal) modal.style.display = 'flex';
    const petunjuk = document.getElementById('petunjuk-daftar-data');
    if (petunjuk) {
        petunjuk.textContent = untukPeta
            ? 'Klik nama untuk membuka di peta'
            : 'Klik nama untuk membuka di surat';
    }
    muatDaftarData();
}
function pasangKlikLuarPopupData() {
    const modal = document.getElementById('modal-data-tersimpan');
    if (!modal) return;

    modal.addEventListener('click', function (event) {
        // Kalau yang diklik adalah overlay (modal itu sendiri),
        // bukan elemen di dalam box → tutup
        if (event.target === modal) {
            tutupPopupData();
        }
    });
}

function tutupPopupData() {
    const modal = document.getElementById('modal-data-tersimpan');
    if (modal) modal.style.display = 'none';
    _bukaDataKePeta = false;
}

function muatSuratKeFormState(surat, renderMapPoints = true) {
    tandaiDataTersimpanAktif(surat);
    isiFormDariSurat(surat);
    daftarTitik = (surat.titik || []).map((t, index) => ({
        nama: `Titik ${t.no_titik || index + 1}`,
        lat: Number(t.latitude).toFixed(6),
        lng: Number(t.longitude).toFixed(6),
        acc: t.akurasi,
        waktu: ambilJamDariIso(t.waktu_ambil)
    }));
    perbaruiMatchedTipe(surat.desa);

    if (surat.ttd_id) {
        muatTtdKePreview(surat.ttd_id);
    } else {
        ttdData = null;
        const preview = document.getElementById('preview-ttd');
        if (preview) preview.style.display = 'none';
    }

    updateTampilanLog(renderMapPoints);
    renderSuratWysiwyg();
}

function bukaTitikTersimpanDiPeta(idSurat) {
    if (!idSurat) return;

    dbAmbilSurat(idSurat).then((surat) => {
        if (!surat) {
            showToast('Data tidak ditemukan.');
            return;
        }

        const titikValid = (surat.titik || []).filter((t) =>
            Number.isFinite(Number(t.latitude)) && Number.isFinite(Number(t.longitude))
        );
        if (titikValid.length === 0) {
            tutupPopupData();
            showToast('Data ini tidak memiliki titik koordinat.');
            return;
        }

        initMap();
        muatSuratKeFormState(surat, false);
        savedRecordLayer.clearLayers();
        const posisiTitik = [];
        titikValid.forEach((t, index) => {
            const posisi = [Number(t.latitude), Number(t.longitude)];
            posisiTitik.push(posisi);
            const nomor = t.no_titik || index + 1;
            const indexData = surat.titik.indexOf(t);
            L.marker(posisi, { rotateWithView: true })
                .bindTooltip(`Titik ${nomor}`, {
                    permanent: true,
                    direction: 'top',
                    offset: [0, -28],
                    className: 'map-point-label'
                })
                .bindPopup(buatKontenPopupTitik(
                    `${surat.nama_pemohon || 'Data tersimpan'} — Titik ${nomor}`,
                    posisi[1],
                    posisi[0],
                    Number(t.akurasi) || 0,
                    indexData >= 0 ? indexData : index
                ))
                .addTo(savedRecordLayer);
        });

        tutupPopupData();
        tampilkanView('map');
        if (posisiTitik.length === 1) {
            mapInstance.setView(posisiTitik[0], 18);
        } else {
            mapInstance.fitBounds(L.latLngBounds(posisiTitik), { padding: [60, 60], maxZoom: 18 });
        }
        showToast(`✅ ${posisiTitik.length} titik dari "${surat.nama_pemohon || 'Data tersimpan'}" ditampilkan di peta.`);
    }).catch((err) => {
        console.error('Gagal membuka titik tersimpan di peta:', err);
        showToast('Gagal membuka titik: ' + err.message);
    });
}

function muatDaftarData() {
    dbAmbilSemuaSurat().then((semua) => {
        // Urutkan: terbaru di atas
        semua.sort((a, b) => (b.tanggal_dibuat || '').localeCompare(a.tanggal_dibuat || ''));
        _daftarSuratCache = semua;
        renderDaftarData(semua);
    }).catch((err) => {
    console.error('Gagal memuat daftar:', err);
    showToast('Gagal memuat data tersimpan.');
});
}

function renderDaftarData(daftar) {
    const wadah = document.getElementById('daftar-data');
    const kosong = document.getElementById('daftar-kosong');
    const kontrol = document.getElementById('daftar-kontrol');
    const cbInduk = document.getElementById('cb-pilih-semua');

    if (!wadah) return;

    // Reset checkbox induk
    if (cbInduk) {
        cbInduk.checked = false;
        cbInduk.indeterminate = false;
    }

    if (!daftar || daftar.length === 0) {
        wadah.innerHTML = '';
        if (kosong) kosong.style.display = 'block';
        if (kontrol) kontrol.style.display = 'none';
        return;
    }

    if (kosong) kosong.style.display = 'none';
    if (kontrol) kontrol.style.display = 'flex';

    const sumberLabel = _daftarSuratCache.length ? _daftarSuratCache : daftar;
    const labelTampilan = buatLabelTampilanUnik(sumberLabel);
    const labelById = new Map(sumberLabel.map((surat, index) => [surat.id_surat, labelTampilan[index]]));

    wadah.innerHTML = daftar.map((s) => {
        const nama = escapeHtml(labelById.get(s.id_surat) || labelDataTersimpan(s));
        const tgl = formatTanggalSingkat(s.tanggal_dibuat);
        const desa = escapeHtml(s.desa || '-');
        const jmlTitik = (s.titik && s.titik.length) ? s.titik.length : 0;

        return `
            <div class="item-data" data-id="${escapeHtml(s.id_surat)}">
                <input type="checkbox" class="item-checkbox"
                       onchange="perbaruiStatusPilihSemua()"
                       onclick="event.stopPropagation();">
                <div class="item-isi">
                    <div class="item-nama-row">
                        <div class="item-nama">${nama}</div>
                        <button type="button" class="btn-rename-data" title="Rename data tersimpan" aria-label="Rename data tersimpan">Rename</button>
                    </div>
                    <div class="item-meta">
                        ${tgl}<span class="pemisah">·</span>${desa}
                    </div>
                </div>
                <div class="item-titik">${jmlTitik} titik</div>
            </div>
        `;
    }).join('');

    // Pasang handler klik pada tiap baris (buka surat)
    wadah.querySelectorAll('.item-data').forEach((el) => {
        el.addEventListener('click', (ev) => {
            // Abaikan klik pada checkbox
            if (ev.target.classList.contains('item-checkbox')) return;
            const id = el.getAttribute('data-id');
            if (_bukaDataKePeta) {
                bukaTitikTersimpanDiPeta(id);
            } else {
                bukaSuratKeForm(id);
            }
        });
        const renameButton = el.querySelector('.btn-rename-data');
        renameButton.addEventListener('click', (ev) => {
            ev.stopPropagation();
            renameDataTersimpan(el.getAttribute('data-id'));
        });
    });
}

function buatLabelTampilanUnik(daftar) {
    const labels = daftar.map(labelDataTersimpan);
    const labelAsli = new Set(labels.map((label) => label.toLowerCase()));
    const labelTerpakai = new Set();
    const nomorPerLabel = new Map();

    return labels.map((label) => {
        const key = label.toLowerCase();
        const nomor = (nomorPerLabel.get(key) || 0) + 1;
        nomorPerLabel.set(key, nomor);
        if (nomor === 1) {
            labelTerpakai.add(key);
            return label;
        }

        let pembeda = nomor - 1;
        let hasil;
        do {
            hasil = `${label} (${pembeda++})`;
        } while (labelAsli.has(hasil.toLowerCase()) || labelTerpakai.has(hasil.toLowerCase()));
        labelTerpakai.add(hasil.toLowerCase());
        return hasil;
    });
}

function renameDataTersimpan(idSurat) {
    dbAmbilSurat(idSurat).then((surat) => {
        if (!surat) {
            showToast('Data tidak ditemukan.');
            return;
        }
        showPrompt('Ubah nama item data tersimpan:', labelDataTersimpan(surat), function (namaBaru) {
            const nama = String(namaBaru || '').trim();
            if (!nama) {
                showToast('Nama item tidak boleh kosong.');
                return;
            }
            surat.nama_data = nama;
            dbSimpanSurat(surat).then(() => {
                showToast('Nama item berhasil diperbarui.');
                muatDaftarData();
            }).catch((err) => {
                console.error('Gagal mengubah nama data tersimpan:', err);
                showToast('Gagal mengubah nama item: ' + err.message);
            });
        });
    }).catch((err) => {
        console.error('Gagal memuat data untuk rename:', err);
        showToast('Gagal memuat data: ' + err.message);
    });
}

function filterDaftarData() {
    const input = document.getElementById('cari-data-input');
    const kata = (input ? input.value : '').trim().toLowerCase();

    if (!kata) {
        renderDaftarData(_daftarSuratCache);
        return;
    }

    const hasil = _daftarSuratCache.filter((s) => {
        const nama = (s.nama_pemohon || '').toLowerCase();
        const label = (s.nama_data || '').toLowerCase();
        const desa = (s.desa || '').toLowerCase();
        return label.includes(kata) || nama.includes(kata) || desa.includes(kata);
    });

    renderDaftarData(hasil);
}

function togglePilihSemua(checked) {
    document.querySelectorAll('#daftar-data .item-checkbox').forEach((cb) => {
        cb.checked = checked;
    });
}

function perbaruiStatusPilihSemua() {
    const semua = document.querySelectorAll('#daftar-data .item-checkbox');
    const dipilih = document.querySelectorAll('#daftar-data .item-checkbox:checked');
    const induk = document.getElementById('cb-pilih-semua');
    if (!induk) return;

    if (dipilih.length === 0) {
        induk.checked = false;
        induk.indeterminate = false;
    } else if (dipilih.length === semua.length) {
        induk.checked = true;
        induk.indeterminate = false;
    } else {
        induk.checked = false;
        induk.indeterminate = true;
    }
}

/** Ambil daftar ID surat yang dicentang */
function ambilIdTerpilih() {
    const hasil = [];
    document.querySelectorAll('#daftar-data .item-checkbox:checked').forEach((cb) => {
        const baris = cb.closest('.item-data');
        if (baris) hasil.push(baris.getAttribute('data-id'));
    });
    return hasil;
}

/* ============================================================
   HELPER UMUM
   ============================================================ */

function escapeHtml(teks) {
    if (teks === null || teks === undefined) return '';
    return String(teks)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatTanggalSingkat(iso) {
    if (!iso) return '-';
    try {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return iso;
        const bulan = (window.I18N && I18N.bulan) || ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
        return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
    } catch (e) {
        return iso;
    }
}

/**
 * Panggil saat aplikasi mulai — buka database sekali.
 * Cek juga apakah browser mendukung IndexedDB.
 */
function inisialisasiDatabase() {
    if (!window.indexedDB) {
        alert('Browser Anda tidak mendukung IndexedDB. Aplikasi tidak dapat menyimpan data.');
        return;
    }
    bukaDatabase()
        .then(() => console.log('IndexedDB siap:', DB_NAMA))
        .catch((err) => console.error('Gagal membuka IndexedDB:', err));
}

// Jalankan saat halaman siap
document.addEventListener('DOMContentLoaded', inisialisasiDatabase);
document.addEventListener('DOMContentLoaded', () => {
    initMap();
});
document.addEventListener('DOMContentLoaded', () => {
    perbaruiCheckboxHalamanUtama();
    tampilkanView(ambilHalamanUtama());
});

/* ============================================================
   SIMPAN KE DAFTAR — dari form ke IndexedDB
   ============================================================ */

function ambilNilaiForm() {
    return {
        nama_pemohon: (document.getElementById('pemohon-nama')?.value || '').trim(),
        pekerjaan:    (document.getElementById('pemohon-pekerjaan')?.value || '').trim(),
        alamat_ktp:   (document.getElementById('pemohon-alamat')?.value || '').trim(),
        no_hp:        (document.getElementById('pemohon-hp')?.value || '').trim(),
        keperluan:    (document.getElementById('pemohon-keperluan')?.value || '').trim(),
        jalan_dusun:  (document.getElementById('lahan-jalan')?.value || '').trim(),
        desa:         (document.getElementById('lahan-desa-input')?.value || '').trim(),
        kecamatan:    (document.getElementById('lahan-kec')?.value || '').trim(),
        kabupaten:    (document.getElementById('lahan-kab')?.value || '').trim()
    };
}

function validasiForm(nilai) {
    if (!nilai.nama_pemohon) return 'Nama pemohon wajib diisi.';
    if (!nilai.no_hp)        return 'No. HP wajib diisi.';
    if (!nilai.desa)         return 'Desa/Kelurahan wajib diisi.';
    return null;
}

/**
 * Ambil titik dari `daftarTitik` (format lama) → ubah ke format skema IndexedDB.
 * Konversi string → angka untuk koordinat.
 */
function ubahTitikKeSkema() {
    return daftarTitik.map((t, i) => ({
        no_titik: i + 1,
        longitude: parseFloat(t.lng),
        latitude:  parseFloat(t.lat),
        akurasi:   Number(t.acc) || 0,
        waktu_ambil: gabungTanggalJam(t.waktu)
    }));
}

/**
 * "10:35:00" → "2026-09-20T10:35:00"
 * Pakai tanggal hari ini (karena titik diambil saat ini juga).
 */
function gabungTanggalJam(jamLokal) {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}T${jamLokal || '00:00:00'}`;
}

/**
 * Simpan TTD ke store "ttd", kembalikan ttd_id.
 * Kalau ttdData kosong, kembalikan null.
 */
function simpanTtdKeDb() {
    if (!ttdData) return Promise.resolve(null);

    const ttdId = buatIdTtd();
    const recordTtd = {
        ttd_id: ttdId,
        gambar: ttdData,                    // string data URL JPEG
        tanggal_dibuat: new Date().toISOString(),
        ukuran_byte: Math.round((ttdData.length * 3) / 4)  // estimasi dari base64
    };

    return dbSimpanTtd(recordTtd).then(() => ttdId);
}

function tandaiDataTersimpanAktif(surat) {
    dataTersimpanAktif = surat && surat.id_surat
        ? { id_surat: surat.id_surat, label: labelDataTersimpan(surat) }
        : null;
    dataTersimpanDihapus = false;
    ttdAktifId = surat && surat.ttd_id ? surat.ttd_id : '';
    ttdDihapus = false;
}

function bersihkanDataTersimpanAktif() {
    dataTersimpanAktif = null;
    dataTersimpanDihapus = false;
    ttdAktifId = '';
    ttdDihapus = false;
}

function tandaiDataTersimpanDihapus() {
    if (dataTersimpanAktif) dataTersimpanDihapus = true;
}

function bukaDialogPilihanSimpanData(onSimpan) {
    if (!dataTersimpanAktif) {
        showToast('Data tersimpan yang sedang dibuka tidak ditemukan.');
        return;
    }

    callbackSimpanData = onSimpan;
    const pilihanUpdate = document.querySelector('input[name="saved-data-save-mode"][value="update"]');
    const pilihanBaru = document.querySelector('input[name="saved-data-save-mode"][value="save-as"]');
    const labelUpdate = document.getElementById('label-simpan-update');
    const namaBaru = document.getElementById('custom-label-simpan');
    if (pilihanUpdate) pilihanUpdate.checked = true;
    if (pilihanBaru) pilihanBaru.checked = false;
    if (labelUpdate) labelUpdate.textContent = `“${dataTersimpanAktif.label}”`;
    if (namaBaru) namaBaru.value = '';
    perbaruiPilihanSimpanData();

    const modal = document.getElementById('modal-simpan-data');
    if (modal) modal.style.display = 'flex';
}

function perbaruiPilihanSimpanData() {
    const pilihan = document.querySelector('input[name="saved-data-save-mode"]:checked');
    const customLabelWrap = document.getElementById('custom-label-simpan-wrap');
    if (customLabelWrap) customLabelWrap.hidden = !pilihan || pilihan.value !== 'save-as';
}

function tutupDialogSimpanData() {
    const modal = document.getElementById('modal-simpan-data');
    if (modal) modal.style.display = 'none';
    callbackSimpanData = null;
}

function konfirmasiSimpanData() {
    const pilihan = document.querySelector('input[name="saved-data-save-mode"]:checked');
    if (!pilihan) {
        showToast('Pilih cara menyimpan data.');
        return;
    }

    const namaBaru = document.getElementById('custom-label-simpan');
    const labelBaru = namaBaru ? namaBaru.value.trim() : '';
    if (pilihan.value === 'save-as' && !labelBaru) {
        showToast('Nama label baru wajib diisi.');
        return;
    }

    const callback = callbackSimpanData;
    tutupDialogSimpanData();
    if (typeof callback !== 'function') {
        showToast('Pilihan simpan sudah tidak berlaku. Coba simpan kembali.');
        return;
    }
    callback(pilihan.value, labelBaru);
}

function siapkanTtdUntukSimpan(mode, suratLama) {
    const idTtdLama = suratLama.ttd_id || '';
    if (ttdDihapus) return Promise.resolve('');

    if (ttdData) {
        if (mode === 'update' && idTtdLama && ttdAktifId === idTtdLama) {
            return Promise.resolve(idTtdLama);
        }
        return simpanTtdKeDb().then((id) => id || '');
    }

    if (mode === 'update' || !idTtdLama) {
        return Promise.resolve(idTtdLama);
    }

    return dbAmbilTtd(idTtdLama).then((ttd) => {
        if (!ttd) return '';
        const salinan = Object.assign({}, ttd, {
            ttd_id: buatIdTtd(),
            tanggal_dibuat: new Date().toISOString()
        });
        return dbSimpanTtd(salinan).then(() => salinan.ttd_id);
    });
}

function simpanPerubahanDataTersimpan(mode, labelBaru, nilaiForm) {
    if (!dataTersimpanAktif) {
        showToast('Data tersimpan yang sedang dibuka tidak ditemukan.');
        return;
    }
    const idAktif = dataTersimpanAktif.id_surat;

    dbAmbilSurat(idAktif).then((suratLama) => {
        if (!suratLama) throw new Error('Data tersimpan tidak lagi tersedia.');
        const idPromise = mode === 'update' ? Promise.resolve(suratLama.id_surat) : buatIdSurat();

        return idPromise.then((idSurat) => siapkanTtdUntukSimpan(mode, suratLama).then((ttdId) => {
            const sekarang = new Date().toISOString();
            const recordSurat = Object.assign({}, suratLama, {
                id_surat: idSurat,
                tanggal_dibuat: mode === 'update' ? suratLama.tanggal_dibuat : sekarang,
                nama_data: mode === 'update' ? labelDataTersimpan(suratLama) : labelBaru,
                ttd_id: ttdId,
                titik: ubahTitikKeSkema()
            });

            if (nilaiForm) {
                Object.assign(recordSurat, {
                    nama_pemohon: nilaiForm.nama_pemohon,
                    pekerjaan: nilaiForm.pekerjaan,
                    no_hp: nilaiForm.no_hp,
                    alamat_ktp: nilaiForm.alamat_ktp,
                    keperluan: nilaiForm.keperluan,
                    jalan_dusun: nilaiForm.jalan_dusun,
                    desa: nilaiForm.desa,
                    kecamatan: nilaiForm.kecamatan,
                    kabupaten: nilaiForm.kabupaten
                });
            }

            return dbSimpanSurat(recordSurat).then(() => {
                if (mode === 'update' && suratLama.ttd_id && suratLama.ttd_id !== ttdId) {
                    return dbHapusTtd(suratLama.ttd_id).catch((err) => {
                        throw new Error('Perubahan tersimpan, tetapi tanda tangan lama gagal dibersihkan: ' + err.message);
                    });
                }
            }).then(() => recordSurat);
        }));
    }).then((recordSurat) => {
        tandaiDataTersimpanAktif(recordSurat);
        showToast(mode === 'update'
            ? `✅ Data "${labelDataTersimpan(recordSurat)}" berhasil diperbarui.`
            : `✅ Data baru "${labelDataTersimpan(recordSurat)}" berhasil disimpan.`);
    }).catch((err) => {
        console.error('Gagal menyimpan perubahan data tersimpan:', err);
        showToast('Gagal menyimpan data: ' + err.message);
    });
}

/**
 * Fungsi utama: simpan data form + titik + TTD ke IndexedDB.
 * Dipanggil dari tombol "💾 Simpan ke Daftar".
 */
function simpanKeDaftar() {
    const nilai = ambilNilaiForm();
    const pesanError = validasiForm(nilai);
    if (pesanError) {
        showToast(pesanError);
        return;
    }

    if (dataTersimpanAktif && !dataTersimpanDihapus) {
        bukaDialogPilihanSimpanData((mode, labelBaru) => {
            simpanPerubahanDataTersimpan(mode, labelBaru, nilai);
        });
        return;
    }

    simpanTtdKeDb().then((ttdId) => {
        return buatIdSurat().then((idSurat) => {
            const recordSurat = {
                id_surat: idSurat,
                tanggal_dibuat: new Date().toISOString(),
                nama_data: nilai.nama_pemohon,
                nama_pemohon: nilai.nama_pemohon,
                pekerjaan: nilai.pekerjaan,
                no_hp: nilai.no_hp,
                alamat_ktp: nilai.alamat_ktp,
                keperluan: nilai.keperluan,
                jalan_dusun: nilai.jalan_dusun,
                desa: nilai.desa,
                kecamatan: nilai.kecamatan,
                kabupaten: nilai.kabupaten,
                ttd_id: ttdId || '',
                titik: ubahTitikKeSkema()
            };
            return dbSimpanSurat(recordSurat).then(() => recordSurat);
        });
    }).then((recordSurat) => {
        tandaiDataTersimpanAktif(recordSurat);
        showToast('✅ Data berhasil disimpan ke daftar.');
    }).catch((err) => {
        console.error('Gagal menyimpan ke daftar:', err);
        showToast('Gagal menyimpan data: ' + err.message);
    });
}
/* ============================================================
   BUKA SURAT DARI DAFTAR → muat ke form
   ============================================================ */

/**
 * Dipanggil saat user klik baris di popup "Data Tersimpan".
 * @param {string} idSurat
 */
function bukaSuratKeForm(idSurat) {
    if (!idSurat) return;

    dbAmbilSurat(idSurat).then((surat) => {
        if (!surat) {
            showToast('Data tidak ditemukan.');
            return;
        }

        muatSuratKeFormState(surat);

        // 5) Tutup popup
        tutupPopupData();

        // 6) Scroll ke form supaya user langsung lihat
        const formView = document.getElementById('form-view');
        if (formView) {
            formView.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        showToast(`✅ Data "${surat.nama_pemohon}" berhasil dimuat.`);
    }).catch((err) => {
        console.error('Gagal membuka surat:', err);
        showToast('Gagal membuka data: ' + err.message);
    });
}

/**
 * Isi field form dari record surat.
 */
function isiFormDariSurat(surat) {
    setNilai('pemohon-nama',       surat.nama_pemohon);
    setNilai('pemohon-pekerjaan',  surat.pekerjaan);
    setNilai('pemohon-alamat',     surat.alamat_ktp);
    setNilai('pemohon-hp',         surat.no_hp);
    setNilai('pemohon-keperluan',  surat.keperluan);
    setNilai('lahan-jalan',        surat.jalan_dusun);
    setNilai('lahan-desa-input',   surat.desa);
    setNilai('lahan-kec',          surat.kecamatan);
    setNilai('lahan-kab',          surat.kabupaten);
}

function setNilai(id, nilai) {
    const el = document.getElementById(id);
    if (el) el.value = nilai || '';
}

/**
 * "2026-09-20T10:35:00" → "10:35:00"
 */
function ambilJamDariIso(iso) {
    if (!iso || typeof iso !== 'string') return '';
    const bagian = iso.split('T');
    return bagian[1] || '';
}

/**
 * Tentukan tipe wilayah (Desa/Kelurahan) dari nama desa.
 * Dipakai untuk label di PDF.
 */
function perbaruiMatchedTipe(namaDesa) {
    if (!namaDesa) {
        matchedTipe = null;
        return;
    }
    const cari = namaDesa.trim().toLowerCase();
    const found = databaseWilayah.find((item) => item.nama.toLowerCase() === cari);
    matchedTipe = found ? found.tipe : null;
}

/**
 * Ambil TTD dari store "ttd" berdasarkan ttd_id, tampilkan di preview.
 */
function muatTtdKePreview(ttdId) {
    dbAmbilTtd(ttdId).then((record) => {
        const preview = document.getElementById('preview-ttd');
        const imgPreview = document.getElementById('img-preview-ttd');

        if (record && record.gambar) {
            ttdData = record.gambar;
            ttdAktifId = ttdId;
            ttdDihapus = false;
            if (imgPreview) imgPreview.src = record.gambar;
            if (preview) preview.style.display = 'block';
        } else {
            // TTD_ID ada, tapi gambarnya tidak ada di store
            // (mungkin karena IndexedDB dihapus lalu restore dari XLS)
            ttdData = null;
            if (preview) preview.style.display = 'none';
            console.warn('TTD_ID ditemukan tapi gambar tidak ada:', ttdId);
        }
        renderSuratWysiwyg();
    }).catch((err) => {
        console.error('Gagal memuat TTD:', err);
        ttdData = null;
        const preview = document.getElementById('preview-ttd');
        if (preview) preview.style.display = 'none';
        renderSuratWysiwyg();
    });
}

/* ============================================================
   TOAST — notifikasi kecil yang hilang sendiri
   ============================================================ */

function showToast(pesan, tipe, durasi) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    if (tipe === 'sukses') toast.classList.add('toast-sukses');
    if (tipe === 'error') toast.classList.add('toast-error');
    toast.textContent = pesan;

    container.appendChild(toast);

    // Trigger animasi masuk
    requestAnimationFrame(() => {
        toast.classList.add('tampil');
    });

    // Hilang otomatis
    setTimeout(() => {
        toast.classList.remove('tampil');
        setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }, durasi || 2500);
}