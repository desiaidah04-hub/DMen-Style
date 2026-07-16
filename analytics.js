// =======================================================
// DMEN'STYLE STORE
// analytics.js
// Wrapper aman untuk Google Analytics 4 (gtag.js)
// Semua fungsi di sini aman dipanggil walau GA belum siap /
// walau script gtag gagal load (tidak akan melempar error).
// =======================================================

window.dataLayer = window.dataLayer || [];

function gtag() {
  dataLayer.push(arguments);
}

// Ganti G-DUMMY123456 (di index.html) dengan Measurement ID GA4 asli saat go-live
if (typeof window.gtag !== "function") {
  window.gtag = gtag;
}

gtag("js", new Date());
gtag("config", "G-DUMMY123456");

function amanKirimEvent(namaEvent, params) {
  try {
    if (typeof gtag === "function") {
      gtag("event", namaEvent, params || {});
    }
  } catch (err) {
    console.warn("Analytics event gagal dikirim:", namaEvent, err);
  }
}

// dipanggil saat produk dilihat di halaman detail
function trackViewItem(item) {
  amanKirimEvent("view_item", {
    currency: "IDR",
    value: item.harga,
    items: [
      {
        item_id: item.id,
        item_name: item.nama,
        price: item.harga,
      },
    ],
  });
}

// dipanggil saat produk ditambahkan ke keranjang
function trackAddToCart(item, qty) {
  amanKirimEvent("add_to_cart", {
    currency: "IDR",
    value: item.harga * (qty || 1),
    items: [
      {
        item_id: item.id,
        item_name: item.nama,
        quantity: qty || 1,
        price: item.harga,
      },
    ],
  });
}

// dipanggil saat user masuk ke halaman checkout
function trackBeginCheckout(grandTotal, items) {
  amanKirimEvent("begin_checkout", {
    currency: "IDR",
    value: grandTotal,
    items: items,
  });
}

// dipanggil saat user memilih metode pembayaran
function trackAddPaymentInfo(metode, grandTotal) {
  amanKirimEvent("add_payment_info", {
    currency: "IDR",
    value: grandTotal,
    payment_type: metode,
  });
}

// dipanggil saat pembayaran berhasil (konversi utama)
function trackPurchase(orderId, grandTotal, metode, items) {
  amanKirimEvent("purchase", {
    transaction_id: orderId,
    currency: "IDR",
    value: grandTotal,
    payment_type: metode,
    items: items,
  });
}
