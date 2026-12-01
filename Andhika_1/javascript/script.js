// ===== MENU HAMBURGER (MOBILE) =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const dropdown = document.getElementById('dropdown');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Tutup menu saat link diklik + toggle dropdown di mobile
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.parentElement.classList.contains('dropdown') && window.innerWidth <= 992) {
      e.preventDefault();
      dropdown.classList.toggle('open');
      return;
    }
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
    dropdown.classList.remove('open');

    // Dropdown nav -> aktifkan filter tab otomatis
    const jump = link.dataset.jump;
    if (jump) {
      const tab = document.querySelector(`.tab[data-filter="${jump}"]`);
      if (tab) tab.click();
    }
  });
});

// ===== FILTER PROJECT =====
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.project-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none';
    });
  });
});

// ===== FORM KONTAK -> WHATSAPP =====
document.getElementById('formWA').addEventListener('submit', function (e) {
  e.preventDefault();
  const nama = this.nama.value.trim();
  const pesan = this.pesan.value.trim();
  const teks = `Halo, saya ${nama}.\n\n${pesan}`;
  window.open(`https://wa.me/6285708120049?text=${encodeURIComponent(teks)}`, '_blank');
  this.reset();
});

// ===== ANIMASI ANGKA STATISTIK =====
const counters = document.querySelectorAll('.count');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.target;
      let current = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current;
      }, 30);
      observer.unobserve(el);
    }
  });
});
counters.forEach(c => observer.observe(c));

// ===== ANIMASI SKILL BAR =====
const fills = document.querySelectorAll('.skill-fill');
const obsSkill = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width;
      obsSkill.unobserve(entry.target);
    }
  });
});
fills.forEach(f => obsSkill.observe(f));