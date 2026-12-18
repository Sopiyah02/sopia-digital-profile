// 1) Highlight the nav link of the section you are viewing.
var links = document.querySelectorAll('.links a');
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      links.forEach(function (l) {
        l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach(function (s) { observer.observe(s); });

// 2) Click a certificate to view it large. Click anywhere (or press Esc) to close.
var box = document.getElementById('lightbox');
var big = box.querySelector('img');
document.querySelectorAll('.cert img').forEach(function (img) {
  img.addEventListener('click', function () { big.src = img.src; big.alt = img.alt; box.classList.add('open'); });
});
box.addEventListener('click', function () { box.classList.remove('open'); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('open'); });

// 3) Fade-in effect: cards, headings and certificates rise into view as you scroll.
var items = document.querySelectorAll('.card, .cert, .timeline article, .stats > div, section h2, .eyebrow');
var reveal = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } });
}, { threshold: 0.12 });
items.forEach(function (el, i) {
  el.classList.add('reveal');
  el.style.animationDelay = (i % 4) * 0.08 + 's';
  reveal.observe(el);
});
