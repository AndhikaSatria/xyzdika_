// Cek Bootstrap
if (typeof bootstrap === "undefined") {
  console.error("Bootstrap JS belum dimuat! Cek <script src='...bootstrap.bundle.min.js'> di index.html");
}

// 1. Pencarian artikel 
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");

searchForm.addEventListener("submit", function (e) {
  e.preventDefault(); // biar halaman tidak reload
  filterPosts();
});

searchInput.addEventListener("input", filterPosts); // live search

function filterPosts() {
  const query = searchInput.value.trim().toLowerCase();
  let found = 0;

  document.querySelectorAll(".post-card").forEach(function (card) {
    const column = card.parentElement;
    const match = query === "" || card.textContent.toLowerCase().includes(query);
    column.style.display = match ? "" : "none";
    if (match) found++;
  });

  // sembunyikan seksi yang kartunya habis terfilter
  document.querySelectorAll(".section-posts").forEach(function (section) {
    const anyVisible = Array.from(section.querySelectorAll(".post-card"))
      .some(function (c) { return c.parentElement.style.display !== "none"; });
    section.classList.toggle("d-none", query !== "" && !anyVisible);
  });

  noResult.classList.toggle("d-none", found > 0);
}

// 2. Navbar beri bayangan saat di-scroll + tombol back to top
const mainNav = document.getElementById("mainNav");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  mainNav.classList.toggle("scrolled", window.scrollY > 10);
  backToTop.classList.toggle("show", window.scrollY > 300);
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 3. Tutup menu navbar (versi HP) setelah klik link — pakai API Bootstrap Collapse
document.querySelectorAll("#menuNav .nav-link:not(.dropdown-toggle), #menuNav .dropdown-item")
  .forEach(function (link) {
    link.addEventListener("click", function () {
      const collapseEl = document.getElementById("menuNav");
      const instance = bootstrap.Collapse.getInstance(collapseEl);
      if (instance) instance.hide();
    });
  });