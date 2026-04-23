// ── State ──────────────────────────────────────────────────
// 0 = page 1 visible (front page)
// 1 = page 1 flipped → page 2 visible
// 2 = page 2 flipped → page 3 visible
// 3 = page 3 flipped → page 4 visible

let state = 0;
const TOTAL = 4;

const pages = [
  document.getElementById('page1'),
  document.getElementById('page2'),
  document.getElementById('page3'),
  document.getElementById('page4'),
];

// ── Render ─────────────────────────────────────────────────
function render() {
  pages.forEach((page, i) => {
    // page i is flipped when state > i
    page.classList.toggle('flipped', state > i);
  });
}

// ── Navigation ─────────────────────────────────────────────
function nextPage() {
  if (state < TOTAL - 1) { state++; render(); }
}

function prevPage() {
  if (state > 0) { state--; render(); }
}

// ── Keyboard ───────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextPage();
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   prevPage();
});

// ── Init ───────────────────────────────────────────────────
render();
