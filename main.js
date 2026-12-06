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
