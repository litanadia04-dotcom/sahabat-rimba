// ===== A. FOTO LATAR BERGANTI (halaman Beranda) =====
var fotoLatar = document.querySelectorAll(".latar img");   // ambil semua foto latar
var nomorFoto = 0;                                          // foto yang sedang tampil
var timer = null;                                           // penyimpan pengatur waktu

function gantiFoto(){
  fotoLatar[nomorFoto].classList.remove("tampil");          // sembunyikan foto sekarang
  nomorFoto = (nomorFoto + 1) % fotoLatar.length;           // pindah ke foto berikutnya
  fotoLatar[nomorFoto].classList.add("tampil");             // tampilkan foto berikutnya
}

function mulaiSlide(){
  if (fotoLatar.length > 0) {
    timer = setInterval(gantiFoto, 5000);                   // ganti foto tiap 5 detik
  }
}

function jedaSlide(tombol){
  if (timer) {
    clearInterval(timer);
    timer = null;
    tombol.textContent = "Putar foto";
  } else {
    mulaiSlide();
    tombol.textContent = "Jeda foto";
  }
}
mulaiSlide();

// ===== B. SAPAAN PENGUNJUNG (halaman Beranda) =====
function sapa(){
  var nama = document.getElementById("namaTamu").value.trim();
  var jam = new Date().getHours();
  var salam;
  if (jam < 11) {
    salam = "Selamat pagi";
  } else if (jam < 15) {
    salam = "Selamat siang";
  } else if (jam < 18) {
    salam = "Selamat sore";
  } else {
    salam = "Selamat malam";
  }
  if (nama == "") {
    nama = "Sahabat Rimba";
  }
  document.getElementById("pesanSapa").textContent = salam + ", " + nama + "! Selamat menjelajah hewan langka Indonesia.";
}

function cekWaktu(){
  var sekarang = new Date();
  document.getElementById("pesanSapa").textContent = "Sekarang: " + sekarang.toLocaleString("id-ID");
}

// ===== C. TOMBOL "BACA SELENGKAPNYA" (halaman Hewan) =====
function bukaDetail(tombol){
  var detail = tombol.previousElementSibling;
  detail.hidden = !detail.hidden;
  if (detail.hidden) {
    tombol.textContent = "Baca selengkapnya";
  } else {
    tombol.textContent = "Tutup";
  }
}

// ===== D. FORM KONTAK + RIWAYAT PESAN (halaman Kontak) =====
var faktaHewan = {
  "Komodo": "Komodo adalah kadal terbesar di dunia dan hanya hidup di Nusa Tenggara Timur.",
  "Cendrawasih": "Cendrawasih jantan menari dan memamerkan bulunya untuk menarik perhatian betina.",
  "Anoa": "Anoa adalah kerbau kerdil khas Sulawesi dengan tinggi sekitar satu meter.",
  "Orangutan": "Orangutan membuat sarang baru dari ranting dan daun setiap malam.",
  "Harimau Sumatra": "Harimau Sumatra adalah harimau terkecil di dunia.",
  "Badak Jawa": "Badak Jawa hanya hidup di Taman Nasional Ujung Kulon, Banten."
};

// Fungsi bantu: membuat satu elemen berisi teks lalu memasukkannya ke induk
function tambahTeks(induk, tag, teks){
  var el = document.createElement(tag);
  el.textContent = teks;
  induk.appendChild(el);
}

function cekForm(){
  var nama = document.getElementById("nama").value.trim();
  var email = document.getElementById("email").value.trim();
  var favorit = document.getElementById("favorit").value;
  var pesan = document.getElementById("pesan").value.trim();
  var galat = document.getElementById("galat");
  galat.textContent = "";

  if (nama.length < 3) {
    galat.textContent = "Nama minimal 3 huruf.";
    return false;
  }
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    galat.textContent = "Email belum benar, contoh: nama@email.com";
    return false;
  }
  if (favorit == "") {
    galat.textContent = "Pilih hewan favoritmu dulu.";
    return false;
  }
  if (pesan.length < 10) {
    galat.textContent = "Pesan minimal 10 huruf.";
    return false;
  }

  // Semua isian benar: simpan data lalu tampilkan hasilnya
  var data = {
    nama: nama,
    email: email,
    favorit: favorit,
    pesan: pesan,
    waktu: new Date().toLocaleString("id-ID")
  };
  simpanRiwayat(data);
  tampilHasil(data);
  tampilRiwayat();
  document.getElementById("formKontak").reset();
  return false;   // supaya halaman tidak reload
}

function tampilHasil(d){
  var kotak = document.getElementById("hasil");
  kotak.innerHTML = "";
  kotak.hidden = false;
  tambahTeks(kotak, "h3", "Pesan berhasil dikirim, " + d.nama + "!");
  tambahTeks(kotak, "p", "Email: " + d.email);
  tambahTeks(kotak, "p", "Hewan favorit: " + d.favorit);
  tambahTeks(kotak, "p", "Pesanmu: " + d.pesan);
  tambahTeks(kotak, "p", "Dikirim pada: " + d.waktu);
  tambahTeks(kotak, "p", "Tahukah kamu? " + faktaHewan[d.favorit]);
}

// Riwayat disimpan di localStorage (penyimpanan kecil milik browser)
function ambilRiwayat(){
  try {
    return JSON.parse(localStorage.getItem("riwayatPesan")) || [];
  } catch (e) {
    return [];
  }
}

function simpanRiwayat(data){
  var daftar = ambilRiwayat();
  daftar.push(data);
  try {
    localStorage.setItem("riwayatPesan", JSON.stringify(daftar));
  } catch (e) {}
}

function tampilRiwayat(){
  var kotak = document.getElementById("riwayat");
  if (!kotak) { return; }                       // halaman ini tidak punya riwayat
  kotak.innerHTML = "";
  var daftar = ambilRiwayat();
  if (daftar.length == 0) {
    tambahTeks(kotak, "p", "Belum ada pesan.");
    return;
  }
  for (var i = daftar.length - 1; i >= 0; i--) {   // dari yang terbaru
    var item = document.createElement("div");
    item.className = "item-riwayat";
    tambahTeks(item, "b", "Pesan ke-" + (i + 1) + " dari " + daftar[i].nama);
    tambahTeks(item, "p", "Hewan favorit: " + daftar[i].favorit + " | " + daftar[i].waktu);
    tambahTeks(item, "p", daftar[i].pesan);
    kotak.appendChild(item);
  }
}

function hapusRiwayat(){
  try {
    localStorage.removeItem("riwayatPesan");
  } catch (e) {}
  tampilRiwayat();
  document.getElementById("hasil").hidden = true;
}
tampilRiwayat();

// ===== E. CARI & FILTER HEWAN (halaman Hewan) =====
var statusAktif = "semua";

function aturFilter(status, tombol) {
  statusAktif = status;
  var semuaTombol = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < semuaTombol.length; i++) {
    semuaTombol[i].classList.remove("aktif");
  }
  if (tombol) {
    tombol.classList.add("aktif");
  }
  saringHewan();
}

function saringHewan() {
  var inputCari = document.getElementById("cariHewan");
  var kata = inputCari ? inputCari.value.toLowerCase().trim() : "";
  var kartu = document.querySelectorAll(".daftar .kartu");

  for (var i = 0; i < kartu.length; i++) {
    var nama = kartu[i].querySelector("h3").textContent.toLowerCase();
    var fakta = kartu[i].querySelector(".fakta").textContent.toLowerCase();

    var cocokNama = nama.indexOf(kata) !== -1;
    var cocokStatus = false;

    if (statusAktif === "semua") {
      cocokStatus = true;
    } else if (statusAktif === "sangat") {
      cocokStatus = fakta.indexOf("sangat terancam punah") !== -1;
    } else if (statusAktif === "terancam") {
      cocokStatus = fakta.indexOf("terancam punah") !== -1 && fakta.indexOf("sangat terancam punah") === -1;
    } else if (statusAktif === "dilindungi") {
      cocokStatus = fakta.indexOf("dilindungi") !== -1;
    }

    kartu[i].style.display = (cocokNama && cocokStatus) ? "" : "none";
  }
}

// ===== F. KUIS MINI SATWA (halaman Peduli) =====
function cekKuis() {
  var kunci = { q1: "b", q2: "c", q3: "a" };
  var skor = 0;
  var terjawab = 0;

  for (var soal in kunci) {
    var pilihan = document.querySelector('input[name="' + soal + '"]:checked');
    if (pilihan) {
      terjawab++;
      if (pilihan.value === kunci[soal]) {
        skor++;
      }
    }
  }

  var hasil = document.getElementById("hasilKuis");
  if (terjawab < 3) {
    hasil.textContent = "Jawab semua 3 pertanyaan dulu ya!";
    hasil.className = "galat";
    return;
  }

  hasil.className = "";
  if (skor === 3) {
    hasil.textContent = "Skor 3/3! Keren, kamu beneran Sahabat Rimba sejati!";
  } else if (skor === 2) {
    hasil.textContent = "Skor 2/3! Bagus, tinggal sedikit lagi sempurna.";
  } else {
    hasil.textContent = "Skor " + skor + "/3. Yuk baca lagi halaman Hewan biar makin kenal!";
  }
}
