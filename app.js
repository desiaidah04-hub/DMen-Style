// =======================================================
// DMEN'STYLE STORE
// app.js
// Data produk (homepage) + Banner Slider + Fungsi Keranjang
// =======================================================

// ================================
// DATA PRODUK
// Ganti gambar/nama/harga sesuai produk asli kamu.
// Field "id" harus unik untuk tiap produk.
// ================================
const daftarProduk = [
  {
    id: "P001",
    nama: "Kaos Oversize Basic",
    harga: 129000,
    gambar: "images/produk1.jpg",
    ukuran: "L",
    warna: "Hitam",
  },
  {
    id: "P002",
    nama: "Kemeja Flanel Premium",
    harga: 219000,
    gambar: "images/produk2.jpg",
    ukuran: "M",
    warna: "Merah Kotak",
  },
  {
    id: "P003",
    nama: "Hoodie Fleece",
    harga: 259000,
    gambar: "images/produk3.jpg",
    ukuran: "XL",
    warna: "Abu",
  },
  {
    id: "P004",
    nama: "Jaket Bomber",
    harga: 349000,
    gambar: "images/produk4.jpg",
    ukuran: "L",
    warna: "Navy",
  },
];

// ================================
// FORMAT RUPIAH
// ================================
function rupiahApp(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ================================
// RENDER PRODUK KE HOMEPAGE (#product-grid)
// ================================
function renderProdukHome() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = daftarProduk
    .map(
      (item) => `
        <div class="home-product-card">
            <div class="thumb">
                <img src="${item.gambar}" alt="${item.nama}" onerror="this.src='https://placehold.co/400x400?text=${encodeURIComponent(item.nama)}'">
            </div>
            <div class="info">
                <h3>${item.nama}</h3>
                <p style="margin-bottom:10px;color:#8c8578;font-size:13.5px;">${rupiahApp(item.harga)}</p>
                <a href="#" class="btn-tambah-keranjang" data-id="${item.id}">Tambah ke Keranjang</a>
            </div>
        </div>
    `,
    )
    .join("");

  // pasang event listener setelah kartu dirender
  grid.querySelectorAll(".btn-tambah-keranjang").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = btn.dataset.id;
      const produk = daftarProduk.find((p) => p.id === id);
      if (produk) tambahKeKeranjang(produk);
    });
  });
}

// ================================
// FUNGSI KERANJANG (localStorage "cart")
// Format tiap item harus cocok dengan yang dibaca checkout.js:
// { id, nama, harga, gambar, ukuran, warna, qty }
// ================================
function bacaKeranjang() {
  try {
    const data = localStorage.getItem("cart");
    const parsed = data ? JSON.parse(data) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Data keranjang rusak, direset ke kosong.", err);
    return [];
  }
}

function simpanKeranjang(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  perbaruiJumlahKeranjang();
}

function tambahKeKeranjang(produk, qty = 1) {
  const cart = bacaKeranjang();

  const existing = cart.find(
    (it) =>
      it.id === produk.id && it.ukuran === produk.ukuran && it.warna === produk.warna,
  );

  if (existing) {
    existing.qty = (existing.qty || 1) + qty;
  } else {
    cart.push({ ...produk, qty });
  }

  simpanKeranjang(cart);

  if (typeof trackAddToCart === "function") {
    trackAddToCart(produk, qty);
  }

  showToastApp(`${produk.nama} ditambahkan ke keranjang`);
}

// update badge jumlah item di ikon keranjang (kalau ada di halaman ini)
function perbaruiJumlahKeranjang() {
  const el = document.getElementById("cartCount");
  if (!el) return;

  const cart = bacaKeranjang();
  const totalQty = cart.reduce((sum, it) => sum + (it.qty || 1), 0);
  el.textContent = totalQty;
}

// ================================
// TOAST NOTIFIKASI SEDERHANA
// ================================
function showToastApp(text) {
  let toast = document.createElement("div");
  toast.textContent = text;
  toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: #141414;
        color: #fff;
        padding: 12px 22px;
        border-radius: 4px;
        font-size: 13px;
        z-index: 3000;
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
    `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// ================================
// BANNER SLIDER
// ================================
function initBannerSlider() {
  const slidesWrap = document.querySelector(".banner-slider .slides");
  const slides = document.querySelectorAll(".banner-slider .slide");
  const prevBtn = document.querySelector(".banner-slider .prev");
  const nextBtn = document.querySelector(".banner-slider .next");

  if (!slidesWrap || slides.length === 0) return;

  let current = 0;

  function goToSlide(index) {
    current = (index + slides.length) % slides.length;
    slidesWrap.style.transform = `translateX(-${current * 100}%)`;

    slides.forEach((s, i) => s.classList.toggle("active", i === current));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSlide(current + 1));
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSlide(current - 1));
  }

  // auto-slide tiap 5 detik
  setInterval(() => goToSlide(current + 1), 5000);
}

// ================================
// INISIALISASI SAAT HALAMAN SIAP
// ================================
document.addEventListener("DOMContentLoaded", () => {
  renderProdukHome();
  initBannerSlider();
  perbaruiJumlahKeranjang();
});
