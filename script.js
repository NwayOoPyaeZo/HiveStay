// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Year in footer
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Optional: Hide promo after offer period (3–10 Nov current year)
(function(){
  const promo = document.querySelector('.promo');
  if (!promo) return;
  const now = new Date();
  const year = now.getFullYear();
  const start = new Date(year, 10, 3);   // Nov is month 10 (0-index)
  const end = new Date(year, 10, 11);    // exclusive end
  if (now < start || now >= end) {
    // Comment the next line if you prefer to keep the banner visible year-round
    // promo.style.display = 'none';
  }
})();

