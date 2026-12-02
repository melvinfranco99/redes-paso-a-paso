/* Utilidades comunes de la web: tema claro/oscuro, numeración y catálogo */
(function () {
  const q = new URLSearchParams(location.search);
  const saved = q.get('theme') || localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.dataset.theme = saved;
})();
function toggleTheme() {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; localStorage.setItem('theme', t); updThemeBtn();
}
function updThemeBtn() { document.querySelectorAll('.themebtn').forEach(b => { const d = document.documentElement.dataset.theme === 'dark'; b.innerHTML = d ? '☀️ Modo claro' : '🌙 Modo oscuro'; b.setAttribute('aria-label', d ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'); }); }
function numberShorts() {
  const order = MODULES.map(m => m.id); let g = 0;
  SHORTS.sort((a, b) => order.indexOf(a.m) - order.indexOf(b.m));
  const cnt = {}; SHORTS.forEach(s => { cnt[s.m] = (cnt[s.m] || 0) + 1; s.num = cnt[s.m]; s.g = ++g; const V = typeof VOICE !== 'undefined' && VOICE[s.id]; s.dur = V ? V.w.reduce((t, w) => t + w[1][w[1].length - 1], 0) : s.s.reduce((t, x) => t + x.d, 0) + 3; });
}
const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function scriptOf(s) {
  return s.s.map((sc, i) => ({ t: sc.t ? strip(sc.t) : '', lines: (typeof sc.c === 'string' ? [[0, sc.c]] : (sc.c || [])).map(c => c[1]) }));
}
function postText(s) {
  const m = MODULES.find(m => m.id === s.m) || {};
  const tags = ['#redes', '#networking', '#informatica', '#aprendeentiktok', '#ccna', '#linux', '#tecnologia', ...(s.tags || []).map(t => '#' + t.replace(/[^a-z0-9ñáéíóú]/gi, ''))];
  return `${strip(s.title)} (${m.short || ''} #${s.num})\n\n${s.desc || ''}\n\nSerie "Redes paso a paso": aprende redes desde cero hasta nivel profesional.\n\n${[...new Set(tags)].join(' ')}`;
}
