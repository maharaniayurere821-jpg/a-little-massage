let name = "";

const massages = {
  "rani": "semoga semua yg membuatmu sakit, insecure, atau semacamnya menjadi bahan bakar mimpimu, tidak ada yg sia sia",
  "fattah": "Mekarlah di mana pun tumbuhnya.",
  "khoiruz": "When you begin to love yourself, life begins to love you back."
};

function sapa() {
  const inputNama = document.getElementById("input-nama").value.trim();
  if (inputNama === "") return;

  name = inputNama;
  document.getElementById("hasil-sapa").innerText = "hallo, " + name;
  document.getElementById("bagian-nama").style.display = "none";

  const bagianMakanan = document.getElementById("bagian-makanan");
  bagianMakanan.style.display = "block";
  bagianMakanan.classList.add("animasi-masuk");
}

function cekMakanan() {
  const makanan = document.getElementById("input-makanan").value.trim();
  if (makanan === "") return;

  document.getElementById("hasil-makanan").innerText =
    "selera kita sama " + name + "! aku juga suka " + makanan;
  document.getElementById("bagian-makanan").style.display = "none";

  const bagianPesan = document.getElementById("bagian-pesan");
  bagianPesan.style.display = "block";
  bagianPesan.classList.add("animasi-masuk");
}

function cekPesan() {
  const nickname = document.getElementById("input-panggilan").value.toLowerCase().trim();
  if (nickname === "") return;

  const hasilPesan = document.getElementById("hasil-pesan");
  hasilPesan.style.display = "block";
  hasilPesan.classList.remove("animasi-masuk");
  void hasilPesan.offsetWidth;
  hasilPesan.classList.add("animasi-masuk");

  if (nickname in massages) {
    hasilPesan.innerText = "pesan khusus untukmu:\n" + massages[nickname];
  } else {
    hasilPesan.innerText = "nama panggilanmu memang itu? coba lagi";
  }
}

