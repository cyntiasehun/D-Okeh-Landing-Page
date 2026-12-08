const menu_hamburger = document.getElementById("menu-hamburger");
const menu = document.getElementById("menu");

menu.addEventListener("click", function () {
  menu_hamburger.classList.toggle("hidden");
});

menu_hamburger.addEventListener("click", function () {
  menu_hamburger.classList.toggle("hidden");
});

// bg-dokeh-biru text-dokeh-putih

const btn_semua = document.getElementById("btn-semua");
const btn_satuan = document.getElementById("btn-satuan");
const btn_paket = document.getElementById("btn-paket");
const menu_semua = document.getElementById("menu-semua");
const menu_satuan = document.getElementById("menu-satuan");
const menu_paket = document.getElementById("menu-paket");

// kategori semua
btn_semua.addEventListener("click", function () {
  menu_semua.classList.remove("hidden");
  menu_satuan.classList.add("hidden");
  menu_paket.classList.add("hidden");

  btn_semua.classList.add("bg-dokeh-biru");
  btn_semua.classList.add("text-dokeh-putih");

  btn_satuan.classList.remove("bg-dokeh-biru");
  btn_satuan.classList.remove("text-dokeh-putih");
  btn_paket.classList.remove("bg-dokeh-biru");
  btn_paket.classList.remove("text-dokeh-putih");
});

// satuan
btn_satuan.addEventListener("click", function () {
  menu_satuan.classList.remove("hidden");
  menu_semua.classList.add("hidden");
  menu_paket.classList.add("hidden");

  btn_satuan.classList.add("bg-dokeh-biru");
  btn_satuan.classList.add("text-dokeh-putih");

  btn_semua.classList.remove("bg-dokeh-biru");
  btn_semua.classList.remove("text-dokeh-putih");
  btn_paket.classList.remove("bg-dokeh-biru");
  btn_paket.classList.remove("text-dokeh-putih");
});

// paket
btn_paket.addEventListener("click", function () {
  menu_paket.classList.remove("hidden");
  menu_satuan.classList.add("hidden");
  menu_semua.classList.add("hidden");

  btn_paket.classList.add("bg-dokeh-biru");
  btn_paket.classList.add("text-dokeh-putih");

  btn_satuan.classList.remove("bg-dokeh-biru");
  btn_satuan.classList.remove("text-dokeh-putih");
  btn_semua.classList.remove("bg-dokeh-biru");
  btn_semua.classList.remove("text-dokeh-putih");
});

const btnKeranjang = document.getElementById("btn-keranjang");
const panelKeranjang = document.getElementById("panel-keranjang");
const tutupKeranjang = document.getElementById("tutup-keranjang");
const listKeranjang = document.getElementById("list-keranjang");
const totalHarga = document.getElementById("total-harga");
const btnWa = document.getElementById("btn-wa");

// keranjang

let keranjang = [];

btnKeranjang.addEventListener("click", function () {
  panelKeranjang.classList.toggle("hidden");
});

tutupKeranjang.addEventListener("click", function () {
  panelKeranjang.classList.toggle("hidden");
});

// btn menu +tambah
document.querySelectorAll("button").forEach((btn) => {
  if (btn.textContent.trim() === "+ Tambah") {
    btn.onclick = () => {
      const card = btn.closest("#card");
      const nama = card.querySelector("h1").textContent.trim();
      const harga = parseInt(
        card.querySelector(".text-dokeh-merah").textContent.replace(/\D/g, ""),
      );

      const cekMenu = keranjang.find((item) => item.nama === nama);
      if (cekMenu) {
        cekMenu.qty++;
      } else {
        keranjang.push({ nama, harga, qty: 1 });
      }
      updateKeranjang();
    };
  }
});

// operator sama tampilan
function updateKeranjang() {
  listKeranjang.innerHTML = "";
  let total = 0;

  keranjang.forEach((item, index) => {
    const subtotal = item.harga * item.qty;
    total += subtotal;

    listKeranjang.innerHTML += `
      <div class="flex justify-between items-center border-b border-gray-300 pb-1">
        <div>
          <p class="font-bold text-dokeh-biru">${item.nama}</p>
          <p class="text-xs text-gray-500">${item.qty}x Rp${item.harga.toLocaleString("id-ID")} = <b>Rp${subtotal.toLocaleString("id-ID")}</b></p>
        </div>
        <div class="flex gap-1">
          <button onclick="ubahJumlah(${index}, -1)" class="px-2 bg-gray-200 rounded font-bold">-</button>
          <button onclick="ubahJumlah(${index}, 1)" class="px-2 bg-dokeh-kuning rounded font-bold">+</button>
        </div>
      </div>
    `;
  });

  if (keranjang.length === 0) {
    listKeranjang.innerHTML = `<p class="text-gray-400">Belum ada pesanan.</p>`;
  }

  totalHarga.textContent = "Rp" + total.toLocaleString("id-ID");
}

// operator -+
function ubahJumlah(index, angka) {
  keranjang[index].qty += angka;
  if (keranjang[index].qty <= 0) {
    keranjang.splice(index, 1);
  }
  updateKeranjang();
}

// wangsap
btnWa.onclick = () => {
  if (keranjang.length === 0) {
    return alert("Keranjang masih kosong!");
  }

  let teks = "Halo D'Okeh, saya mau pesan:\n";
  let total = 0;

  keranjang.forEach((item) => {
    const subtotal = item.harga * item.qty;
    total += subtotal;
    teks += `- ${item.nama} (${item.qty}x) : Rp${subtotal.toLocaleString("id-ID")}\n`;
  });

  teks += `\nTotal: Rp${total.toLocaleString("id-ID")}`;
  window.open(
    `https://wa.me/6285135158185?text=${encodeURIComponent(teks)}`,
    "_blank",
  );
};
