/* Kayana Souvenir — interactions
   EDIT DI SINI: ganti nomor WA & daftar produk tanpa menyentuh HTML. */
const CONFIG = {
  waNumber: "6281234567890", // nomor WhatsApp bisnis (format internasional tanpa +)
  waBaseMessage: "Halo Kayana, saya tertarik dengan souvenir {produk}. Boleh minta info lebih lanjut?",
};

const PRODUCTS = [
  { name: "Favor Pernikahan Kraft", cat: "pernikahan", catLabel: "Pernikahan", price: "Rp 6.500", img: "favor-pernikahan", alt: "Kotak kraft kecil souvenir pernikahan dengan bunga kering dan tag ucapan terima kasih" },
  { name: "Lilin Aromaterapi", cat: "pernikahan", catLabel: "Pernikahan", price: "Rp 25.000", img: "lilin", alt: "Lilin aromaterapi soy wax dalam toples kaca amber dengan label custom" },
  { name: "Tumbler Custom Nama", cat: "corporate", catLabel: "Corporate", price: "Rp 35.000", img: "tumbler", alt: "Tumbler botol minum warna sage dengan ukiran nama custom" },
  { name: "Tote Bag Kanvas", cat: "corporate", catLabel: "Corporate", price: "Rp 28.000", img: "tote", alt: "Tote bag kanvas natural dengan cetak line-art minimalis" },
  { name: "Mug Keramik Monogram", cat: "ultah", catLabel: "Ulang Tahun", price: "Rp 22.000", img: "mug", alt: "Mug keramik krem dengan cetak monogram custom di atas piring kecil" },
  { name: "Gift Hamper Pilihan", cat: "corporate", catLabel: "Corporate", price: "Rp 75.000", img: "hamper", alt: "Kotak gift hamper premium berisi aneka isian dengan pita" },
  { name: "Tanaman Mini Sukulen", cat: "wisuda", catLabel: "Wisuda", price: "Rp 15.000", img: "succulent", alt: "Tanaman sukulen mini dalam pot terakota kecil dengan pita dan tag" },
  { name: "Notebook Custom Nama", cat: "wisuda", catLabel: "Wisuda", price: "Rp 18.000", img: "notebook", alt: "Buku catatan hardcover custom dengan tali elastis dan pulpen" },
];

function waLink(produk) {
  const msg = CONFIG.waBaseMessage.replace("{produk}", produk || "yang ada di website");
  return `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(msg)}`;
}

const waIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.74-.86-2-.95-.27-.1-.46-.15-.66.15-.2.3-.76.95-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.66-1.6-.9-2.19-.24-.57-.48-.5-.66-.5-.17 0-.37-.02-.56-.02-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.74-.71 1.99-1.4.24-.69.24-1.28.17-1.4-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1 14.65-11.7 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.46-9.46 9.46zM20.52 3.45A11.36 11.36 0 0 0 12.04.02C5.8.02.72 5.1.72 11.35c0 2 .52 3.94 1.51 5.66L.6 23.5l6.63-1.74a11.3 11.3 0 0 0 5.4 1.38h.01c6.24 0 11.32-5.08 11.32-11.33 0-3.03-1.18-5.87-3.44-8.36z"/></svg>';
const starIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7L12 2z"/></svg>';
const zoomIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>';

function renderProducts() {
  const grid = document.getElementById("products");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map((p) => `
    <article class="card reveal" data-cat="${p.cat}">
      <div class="card-media">
        <img src="assets/img/${p.img}.jpg" width="600" height="600" loading="lazy" decoding="async" alt="${p.alt}">
        <button class="card-zoom" type="button" data-zoom="assets/img/${p.img}.jpg" data-alt="${p.alt}" aria-label="Lihat foto ${p.name} lebih besar">${zoomIcon}</button>
      </div>
      <div class="card-body">
        <span class="card-cat">${p.catLabel}</span>
        <h3>${p.name}</h3>
        <p class="card-price">mulai dari <b>${p.price}</b></p>
        <a class="btn btn-wa" href="${waLink(p.name)}" target="_blank" rel="noopener" aria-label="Pesan ${p.name} via WhatsApp">${waIcon} Pesan</a>
      </div>
    </article>`).join("");
}

function initFilters() {
  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => chip.addEventListener("click", () => {
    chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
    chip.setAttribute("aria-pressed", "true");
    const cat = chip.dataset.filter;
    document.querySelectorAll("#products .card").forEach((card) => {
      const show = cat === "all" || card.dataset.cat === cat;
      card.style.display = show ? "" : "none";
    });
  }));
}

function initFaq() {
  document.querySelectorAll(".faq-q").forEach((q) => q.addEventListener("click", () => {
    const open = q.getAttribute("aria-expanded") === "true";
    const panel = q.nextElementSibling;
    q.setAttribute("aria-expanded", String(!open));
    panel.style.maxHeight = open ? "0" : panel.scrollHeight + "px";
  }));
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoom]");
    if (trigger) {
      lbImg.src = trigger.dataset.zoom;
      lbImg.alt = trigger.dataset.alt || "";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      return;
    }
    if (e.target.closest(".lightbox-close") || e.target === lb) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}

function initWaLinks() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", waLink(el.dataset.wa));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initFilters();
  initFaq();
  initLightbox();
  initWaLinks();
  initReveal();
});
