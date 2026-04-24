// ================= DATA DATABASE =================
const databaseNama = [
    "Ahmad Santoso", "Ahmad Fauzi", "Budi Wijaya", "Siti Nurhaliza",
    "Dewi Lestari", "Eko Prasetyo", "Fitri Handayani", "Gunawan",
    "Indah Permata", "Joko Widodo", "Kartini", "Lina Marlina",
    "Muhammad Rizki", "Nurul Hidayah", "Putri Ayu", "Rahmat Hidayat",
    "Sari Dewi", "Tono Sumarno", "Wiwik Lestari", "Yuni Shara"
];

const databaseKodePos = {
    "DKI Jakarta": {
        "Jakarta Pusat": { "Gambir": "10110", "Tanah Abang": "10230", "Menteng": "10310", "Senen": "10410" },
        "Jakarta Selatan": { "Kebayoran Baru": "12110", "Cilandak": "12430", "Pasar Minggu": "12510", "Tebet": "12810" },
        "Jakarta Barat": { "Kebon Jeruk": "11530", "Grogol": "11450", "Cengkareng": "11730", "Palmerah": "11480" }
    },
    "Jawa Barat": {
        "Bandung": { "Bandung Wetan": "40114", "Cicendo": "40171", "Coblong": "40132", "Sumur Bandung": "40121" },
        "Bogor": { "Bogor Tengah": "16121", "Bogor Utara": "16151", "Bogor Selatan": "16131", "Bogor Barat": "16111" },
        "Bekasi": { "Bekasi Barat": "17141", "Bekasi Timur": "17113", "Medan Satria": "17132", "Pondok Gede": "17411" }
    },
    "Jawa Tengah": {
        "Semarang": { "Semarang Tengah": "50131", "Semarang Utara": "50174", "Candisari": "50254", "Tembalang": "50275" },
        "Surakarta": { "Laweyan": "57141", "Banjarsari": "57134", "Jebres": "57126", "Pasar Kliwon": "57118" }
    },
    "Jawa Timur": {
        "Surabaya": { "Genteng": "60275", "Gubeng": "60281", "Wonokromo": "60243", "Sukolilo": "60111" },
        "Malang": { "Klojen": "65111", "Lowokwaru": "65141", "Blimbing": "65126", "Sukun": "65147" }
    },
    "Bali": {
        "Denpasar": { "Denpasar Selatan": "80221", "Denpasar Utara": "80116", "Denpasar Barat": "80117" },
        "Badung": { "Kuta": "80361", "Mengwi": "80351", "Kuta Selatan": "80364" }
    }
};

// ================= FITUR 1: AUTOCOMPLETE NAMA =================
const inputNama = document.getElementById('nama');
const listAutocomplete = document.getElementById('nama-autocomplete');

inputNama.addEventListener('input', function() {
    const val = this.value.trim();
    listAutocomplete.innerHTML = '';
    listAutocomplete.style.display = 'none';

    if (val.length < 1) return;

    const filtered = databaseNama.filter(nama => 
        nama.toLowerCase().includes(val.toLowerCase())
    );

    if (filtered.length > 0) {
        listAutocomplete.style.display = 'block';
        filtered.forEach(nama => {
            const div = document.createElement('div');
            div.className = 'autocomplete-item';
            // Highlight huruf yang cocok
            const regex = new RegExp(`(${val})`, 'gi');
            div.innerHTML = nama.replace(regex, '<strong>$1</strong>');
            
            div.addEventListener('click', () => {
                inputNama.value = nama;
                listAutocomplete.style.display = 'none';
            });
            listAutocomplete.appendChild(div);
        });
    }
});

// Tutup autocomplete jika klik di luar
document.addEventListener('click', (e) => {
    if (!e.target.closest('.autocomplete-wrapper')) {
        listAutocomplete.style.display = 'none';
    }
});

// ================= FITUR 2: FORM REGISTRASI =================
document.getElementById('formMahasiswa').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const data = {
        nama: document.getElementById('nama').value,
        nim: document.getElementById('nim').value,
        matkul: document.getElementById('matkul').value,
        dosen: document.getElementById('dosen').value
    };

    const hasilDiv = document.getElementById('hasil-registrasi');
    hasilDiv.innerHTML = `
        <h3>✅ Registrasi Berhasil!</h3>
        <p><strong>Nama:</strong> ${data.nama}</p>
        <p><strong>NIM:</strong> ${data.nim}</p>
        <p><strong>Mata Kuliah:</strong> ${data.matkul}</p>
        <p><strong>Dosen:</strong> ${data.dosen}</p>
    `;
    hasilDiv.classList.add('show');
    this.reset();
});

// ================= FITUR 3: DYNAMIC DROPDOWN KODE POS =================
const selectProvinsi = document.getElementById('provinsi');
const selectKabupaten = document.getElementById('kabupaten');
const selectKecamatan = document.getElementById('kecamatan');
const btnCari = document.getElementById('btn-cari');
const hasilKodePos = document.getElementById('hasil-kodepos');

// Isi dropdown Provinsi saat load
Object.keys(databaseKodePos).forEach(prov => {
    const opt = document.createElement('option');
    opt.value = prov; opt.textContent = prov;
    selectProvinsi.appendChild(opt);
});

// Event: Ganti Provinsi
selectProvinsi.addEventListener('change', function() {
    const prov = this.value;
    selectKabupaten.innerHTML = '<option value="">-- Pilih Kabupaten/Kota --</option>';
    selectKecamatan.innerHTML = '<option value="">-- Pilih Kabupaten/Kota --</option>';
    selectKabupaten.disabled = true;
    selectKecamatan.disabled = true;
    btnCari.disabled = true;
    hasilKodePos.classList.remove('show');

    if (prov && databaseKodePos[prov]) {
        Object.keys(databaseKodePos[prov]).forEach(kab => {
            const opt = document.createElement('option');
            opt.value = kab; opt.textContent = kab;
            selectKabupaten.appendChild(opt);
        });
        selectKabupaten.disabled = false;
    }
});

// Event: Ganti Kabupaten
selectKabupaten.addEventListener('change', function() {
    const prov = selectProvinsi.value;
    const kab = this.value;
    selectKecamatan.innerHTML = '<option value="">-- Pilih Kecamatan --</option>';
    selectKecamatan.disabled = true;
    btnCari.disabled = true;
    hasilKodePos.classList.remove('show');

    if (kab && databaseKodePos[prov][kab]) {
        Object.keys(databaseKodePos[prov][kab]).forEach(kec => {
            const opt = document.createElement('option');
            opt.value = kec; opt.textContent = kec;
            selectKecamatan.appendChild(opt);
        });
        selectKecamatan.disabled = false;
    }
});

// Event: Ganti Kecamatan
selectKecamatan.addEventListener('change', function() {
    btnCari.disabled = !this.value;
    hasilKodePos.classList.remove('show');
});

// Event: Klik Cari
btnCari.addEventListener('click', function() {
    const prov = selectProvinsi.value;
    const kab = selectKabupaten.value;
    const kec = selectKecamatan.value;
    const kode = databaseKodePos[prov][kab][kec];

    hasilKodePos.innerHTML = `
        <h3>📍 Hasil Pencarian</h3>
        <p><strong>Kode Pos:</strong> <span style="font-size:1.4rem; color:var(--primary); font-weight:bold;">${kode}</span></p>
        <p><strong>Provinsi:</strong> ${prov}</p>
        <p><strong>Kabupaten/Kota:</strong> ${kab}</p>
        <p><strong>Kecamatan:</strong> ${kec}</p>
    `;
    hasilKodePos.classList.add('show');
});