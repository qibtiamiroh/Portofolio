/* ==========================================================================
   Portfolio Website — script.js
   Navigasi antarhalaman (single page), tombol prev/next, menu mobile,
   dan penanganan foto profil yang gagal dimuat.
   Untuk menambah halaman: cukup tambahkan <section class="page" id="..."> di
   HTML dan satu tombol nav dengan data-page yang sama. Daftar halaman dan
   nomor halaman dibuat otomatis.
   ========================================================================== */

(() => {
  "use strict";

  /* ---------- Elemen & data ---------- */
  const pageEls = [...document.querySelectorAll(".page")];
  const pages = pageEls.map((el) => el.id);
  const total = pages.length;

  const nav = document.getElementById("mainNav");
  const mobileMenu = document.getElementById("mobileMenu");
  const counter = document.getElementById("pageCounter");
  const prevBtn = document.getElementById("prevPage");
  const nextBtn = document.getElementById("nextPage");
  const navLinks = [...document.querySelectorAll(".nav-link")];

  let current = 0;

  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Nomor halaman di pojok tiap section ---------- */
  pageEls.forEach((el, i) => {
    const index = document.createElement("div");
    index.className = "page-index";
    index.setAttribute("aria-hidden", "true");
    index.innerHTML = `${pad(i + 1)} <span>/</span> ${pad(total)}`;
    el.append(index);
  });

  /* ---------- Menu mobile ---------- */
  function closeMenu() {
    nav.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
  }

  function toggleMenu() {
    const opened = nav.classList.toggle("open");
    mobileMenu.setAttribute("aria-expanded", String(opened));
  }

  /* ---------- Pindah halaman ---------- */
  function showPage(id, { updateHistory = true } = {}) {
    const index = pages.indexOf(id);
    if (index < 0) return;
    current = index;

    pageEls.forEach((el) => el.classList.toggle("active", el.id === id));

    navLinks.forEach((link) => {
      const isActive = link.dataset.page === id;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    counter.textContent = `${pad(current + 1)} / ${pad(total)}`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    closeMenu();
    pageEls[index].scrollTop = 0; // desktop: tiap halaman punya scroll sendiri
    window.scrollTo(0, 0);        // mobile: scroll milik browser

    // Simpan di URL (#about) agar refresh dan tombol Back tetap berfungsi
    if (updateHistory && location.hash !== `#${id}`) {
      try {
        history.pushState(null, "", `#${id}`);
      } catch (_) {
        /* abaikan jika browser memblokir (mis. mode tertentu) */
      }
    }
  }

  function goTo(index) {
    if (index >= 0 && index < total) showPage(pages[index]);
  }

  function pageFromHash() {
    const id = location.hash.slice(1);
    return pages.includes(id) ? id : pages[0];
  }

  /* ---------- Event ---------- */
  // Semua elemen ber-atribut data-page (nav, logo, tombol di Home)
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-page]");
    if (target) {
      event.preventDefault();
      showPage(target.dataset.page);
      return;
    }
    // Klik di luar menu mobile → tutup menu
    if (!event.target.closest("#mainNav, #mobileMenu")) closeMenu();
  });

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  mobileMenu.addEventListener("click", toggleMenu);

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target.closest("input, textarea, select, [contenteditable]")) return;

    if (event.key === "ArrowRight") goTo(current + 1);
    else if (event.key === "ArrowLeft") goTo(current - 1);
    else if (event.key === "Escape") closeMenu();
  });

  // Tombol Back/Forward browser
  window.addEventListener("popstate", () => showPage(pageFromHash(), { updateHistory: false }));

  /* ---------- Foto profil: tampilkan teks pengganti jika gagal dimuat ---------- */
  document.querySelectorAll(".photo-frame img, .project-media img").forEach((img) => {
    const showFallback = () => img.closest(".photo-frame, .project-media").classList.add("is-fallback");

    if (img.complete && img.naturalWidth === 0) showFallback(); // sudah gagal sebelum script jalan
    else img.addEventListener("error", showFallback, { once: true });
  });

  /* ---------- Mulai ---------- */
  showPage(pageFromHash(), { updateHistory: false });
})();
