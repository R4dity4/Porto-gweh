// Mengambil elemen tombol menu dan daftar menu mobile berdasarkan ID
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// 1. Buka / tutup menu mobile saat tombol diklik
menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
  const menuIsOpen = !mobileMenu.classList.contains("hidden");
  menuBtn.setAttribute("aria-expanded", menuIsOpen);
});

// 2. Tutup menu mobile otomatis saat salah satu link menu diklik
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// =========================================================
// Tulis kode JavaScript tambahan kamu di bawah baris ini
// =========================================================

// Tahun footer mengikuti tahun saat halaman dibuka.
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

// Sapaan singkat saat tombol di area Hero ditekan.
const greetBtn = document.getElementById("greetBtn");
greetBtn.addEventListener("click", function () {
  alert("Halo, terima kasih sudah mampir. Semoga harimu menyenangkan!");
});
