// ======================================================================
// RaisGarage — app.js
// Katalog, filter/search, keranjang (localStorage), checkout, analytics dummy
// ======================================================================

const CART_KEY = "raisgarage_cart";
const fmtRupiah = (n) => "Rp " + n.toLocaleString("id-ID");

/* ---------- Analytics dummy (Google Analytics gtag stub) ---------- */
function trackEvent(name, params = {}) {
  // Dummy Google Analytics call — pada production diganti gtag('event', name, params)
  if (window.gtag) window.gtag("event", name, params);
  console.log("[analytics]", name, params);
}

/* ---------- State ---------- */
let cart = loadCart();
let activeCategory = "all";
let searchTerm = "";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartCount();
}

/* ---------- Render: Kategori chips ---------- */
function renderKategoriChips() {
  const wrap = document.getElementById("kategoriList");
  const cats = ["all", ...new Set(PRODUCTS.map((p) => p.kategori))];
  wrap.innerHTML = cats
    .map((c) => {
      const label = c === "all" ? "🔧 Semua" : KATEGORI_LABEL[c] || c;
      return `<button class="kat-item ${c === activeCategory ? "active" : ""}" data-cat="${c}">${label}</button>`;
    })
    .join("");
  wrap.querySelectorAll(".kat-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderKategoriChips();
      renderProdukGrid();
    });
  });
}

/* ---------- Render: Grid produk ---------- */
function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.kategori === activeCategory;
    const matchSearch =
      !searchTerm ||
      p.nama.toLowerCase().includes(searchTerm) ||
      p.kode.toLowerCase().includes(searchTerm);
    return matchCat && matchSearch;
  });
}

function renderProdukGrid() {
  const grid = document.getElementById("produkGrid");
  const list = getFilteredProducts();
  document.getElementById("resultCount").textContent = `${list.length} produk ditemukan`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state">🔍 Tidak ada produk yang cocok. Coba kata kunci atau kategori lain.</div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p, i) => `
    <div class="kartu" style="animation-delay:${i * 0.03}s" data-id="${p.id}">
      <div class="kartu-media">
        <span class="kartu-kode mono">${p.kode}</span>
        <span class="kartu-kat">${KATEGORI_LABEL[p.kategori]}</span>
        <img src="${p.gambar}" alt="${p.nama}" loading="lazy" />
      </div>
      <div class="kartu-body">
        <h3>${p.nama}</h3>
        <span class="kartu-stok ${p.stok < 15 ? "low" : ""}">${p.stok < 15 ? "⚠ Stok terbatas" : "✓ Stok tersedia"} (${p.stok})</span>
      </div>
      <div class="harga-row">
        <span class="harga">${fmtRupiah(p.harga)}</span>
        <button class="btn-detail" data-detail="${p.id}">Detail</button>
      </div>
      <button class="btn-keranjang" data-add="${p.id}">+ Tambah ke Keranjang</button>
    </div>`
    )
    .join("");

  grid.querySelectorAll("[data-add]").forEach((btn) =>
    btn.addEventListener("click", () => addToCart(btn.dataset.add, 1))
  );
  grid.querySelectorAll("[data-detail]").forEach((btn) =>
    btn.addEventListener("click", () => openProductModal(btn.dataset.detail))
  );
}

/* ---------- Cart operations ---------- */
function addToCart(id, qty) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, product.stok);
  } else {
    cart.push({ id, qty: Math.min(qty, product.stok) });
  }
  saveCart();
  showToast(`✓ ${product.nama} ditambahkan ke keranjang`);
  trackEvent("add_to_cart", { item_id: id, item_name: product.nama, value: product.harga, qty });
}

function updateQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  const product = PRODUCTS.find((p) => p.id === id);
  if (!item) return;
  item.qty = Math.max(1, Math.min(item.qty + delta, product.stok));
  saveCart();
  renderCartDrawer();
}

function removeFromCart(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  renderCartDrawer();
  showToast(`Produk dihapus dari keranjang`);
  trackEvent("remove_from_cart", { item_id: id, item_name: product?.nama });
}

function cartTotals() {
  const items = cart
    .map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.id) }))
    .filter((c) => c.product);
  const subtotal = items.reduce((sum, c) => sum + c.product.harga * c.qty, 0);
  const ongkir = items.length === 0 ? 0 : subtotal >= 300000 ? 0 : 15000;
  const total = subtotal + ongkir;
  return { items, subtotal, ongkir, total };
}

function renderCartCount() {
  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
}

function renderCartDrawer() {
  const { items, subtotal, ongkir, total } = cartTotals();
  const container = document.getElementById("cartItems");
  const summary = document.getElementById("cartSummary");

  if (items.length === 0) {
    container.innerHTML = `<div class="cart-empty">🧰 Keranjang masih kosong.<br>Yuk pilih sparepart dulu.</div>`;
    summary.style.display = "none";
    return;
  }
  summary.style.display = "block";

  container.innerHTML = items
    .map(
      (c) => `
    <div class="cart-item" data-id="${c.id}">
      <img src="${c.product.gambar}" alt="${c.product.nama}" />
      <div>
        <div class="cart-item-name">${c.product.nama}</div>
        <div class="cart-item-price mono">${fmtRupiah(c.product.harga)}</div>
        <div class="cart-item-qty">
          <button data-dec="${c.id}">−</button>
          <span>${c.qty}</span>
          <button data-inc="${c.id}">+</button>
        </div>
        <button class="remove-btn" data-remove="${c.id}">Hapus</button>
      </div>
      <div class="cart-item-total mono">${fmtRupiah(c.product.harga * c.qty)}</div>
    </div>`
    )
    .join("");

  document.getElementById("sumSubtotal").textContent = fmtRupiah(subtotal);
  document.getElementById("sumOngkir").textContent = ongkir === 0 ? "Gratis" : fmtRupiah(ongkir);
  document.getElementById("sumTotal").textContent = fmtRupiah(total);

  container.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => updateQty(b.dataset.inc, 1)));
  container.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => updateQty(b.dataset.dec, -1)));
  container.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => removeFromCart(b.dataset.remove)));
}

/* ---------- Product modal ---------- */
function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const overlay = document.getElementById("modalOverlay");
  overlay.innerHTML = `
    <div class="product-modal">
      <button class="modal-close" id="modalCloseBtn" aria-label="Tutup">✕</button>
      <div class="modal-media"><img src="${p.gambar}" alt="${p.nama}" /></div>
      <div class="modal-body">
        <span class="modal-kode mono">PART NO. ${p.kode}</span>
        <h2>${p.nama}</h2>
        <div class="modal-harga">${fmtRupiah(p.harga)}</div>
        <p class="modal-desc">${p.deskripsi}</p>
        <ul class="spec-list">${p.spesifikasi.map((s) => `<li>${s}</li>`).join("")}</ul>
        <div class="qty-row">
          <button id="modalQtyDec">−</button>
          <input type="number" id="modalQtyInput" value="1" min="1" max="${p.stok}" />
          <button id="modalQtyInc">+</button>
          <span class="mono" style="font-size:.78rem;color:var(--text-muted)">stok: ${p.stok}</span>
        </div>
        <button class="btn" id="modalAddBtn" style="width:100%;text-align:center;">Tambah ke Keranjang</button>
      </div>
    </div>`;
  overlay.classList.add("open");

  document.getElementById("modalCloseBtn").addEventListener("click", closeProductModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeProductModal(); });

  const qtyInput = document.getElementById("modalQtyInput");
  document.getElementById("modalQtyDec").addEventListener("click", () => {
    qtyInput.value = Math.max(1, parseInt(qtyInput.value || "1") - 1);
  });
  document.getElementById("modalQtyInc").addEventListener("click", () => {
    qtyInput.value = Math.min(p.stok, parseInt(qtyInput.value || "1") + 1);
  });
  document.getElementById("modalAddBtn").addEventListener("click", () => {
    addToCart(p.id, Math.max(1, parseInt(qtyInput.value || "1")));
    closeProductModal();
  });

  trackEvent("view_item", { item_id: p.id, item_name: p.nama, value: p.harga });
}
function closeProductModal() {
  const overlay = document.getElementById("modalOverlay");
  overlay.classList.remove("open");
  overlay.innerHTML = "";
}

/* ---------- Cart drawer open/close ---------- */
function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
  renderCartDrawer();
}
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}

/* ---------- View switching (home <-> checkout) ---------- */
function showView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${name}`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToCheckout() {
  const { items } = cartTotals();
  if (items.length === 0) {
    showToast("Keranjang masih kosong");
    return;
  }
  closeCart();
  renderCheckoutSummary();
  showView("checkout");
  trackEvent("begin_checkout", { value: cartTotals().total, items: items.length });
}

function renderCheckoutSummary() {
  const { items, subtotal, ongkir, total } = cartTotals();
  const list = document.getElementById("checkoutLines");
  list.innerHTML = items
    .map(
      (c) => `<div class="order-line"><span>${c.product.nama} × ${c.qty}</span><span>${fmtRupiah(c.product.harga * c.qty)}</span></div>`
    )
    .join("");
  document.getElementById("checkoutSubtotal").textContent = fmtRupiah(subtotal);
  document.getElementById("checkoutOngkir").textContent = ongkir === 0 ? "Gratis" : fmtRupiah(ongkir);
  document.getElementById("checkoutTotal").textContent = fmtRupiah(total);
}

/* ---------- Checkout form validation ---------- */
function validateCheckoutForm() {
  const fields = [
    { id: "ckNama", test: (v) => v.trim().length >= 3, msg: "Nama minimal 3 karakter" },
    { id: "ckTelepon", test: (v) => /^0[0-9]{9,13}$/.test(v.trim()), msg: "Nomor telepon tidak valid (contoh: 08123456789)" },
    { id: "ckAlamat", test: (v) => v.trim().length >= 10, msg: "Alamat minimal 10 karakter" },
    { id: "ckKota", test: (v) => v.trim().length >= 2, msg: "Kota wajib diisi" },
  ];
  let valid = true;
  fields.forEach(({ id, test, msg }) => {
    const input = document.getElementById(id);
    const group = input.closest(".form-group");
    const errorEl = group.querySelector(".field-error");
    if (!test(input.value)) {
      group.classList.add("invalid");
      errorEl.textContent = msg;
      valid = false;
    } else {
      group.classList.remove("invalid");
    }
  });
  return valid;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (!validateCheckoutForm()) {
    showToast("Periksa kembali data yang diisi");
    return;
  }
  const { total } = cartTotals();
  const orderId = "RG" + Date.now().toString().slice(-8);
  document.getElementById("orderIdOut").textContent = orderId;
  document.getElementById("orderTotalOut").textContent = fmtRupiah(total);

  trackEvent("purchase", { transaction_id: orderId, value: total, currency: "IDR" });

  cart = [];
  saveCart();
  showView("success");
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderKategoriChips();
  renderProdukGrid();
  renderCartCount();

  document.getElementById("cartOpenBtn").addEventListener("click", openCart);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);
  document.getElementById("checkoutBtn").addEventListener("click", goToCheckout);
  document.getElementById("backToShopBtn").addEventListener("click", () => showView("home"));
  document.getElementById("continueShoppingBtn").addEventListener("click", () => { showView("home"); });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    renderProdukGrid();
    trackEvent("search", { search_term: searchTerm });
  });

  document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

  // ESC closes modal / cart
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeProductModal(); closeCart(); }
  });
});
