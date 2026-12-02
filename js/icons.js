/* Iconos SVG dibujados a mano. Cada icono se dibuja centrado en (0,0) en una caja ~120x120 */
const IC = {
  pc: `<rect x="-58" y="-50" width="116" height="78" rx="8" class="f"/><rect x="-46" y="-38" width="92" height="54" rx="3" class="scr"/><path d="M0 28v14M-28 46h56"/>`,
  laptop: `<rect x="-46" y="-44" width="92" height="62" rx="6" class="f"/><rect x="-36" y="-34" width="72" height="42" rx="2" class="scr"/><path d="M-64 24h128l-9 16h-110z" class="f"/>`,
  phone: `<rect x="-31" y="-56" width="62" height="112" rx="13" class="f"/><rect x="-22" y="-42" width="44" height="74" rx="3" class="scr"/><path d="M-9 45h18"/>`,
  tablet: `<rect x="-46" y="-56" width="92" height="112" rx="10" class="f"/><rect x="-36" y="-44" width="72" height="84" rx="3" class="scr"/>`,
  server: `<g class="f"><rect x="-46" y="-58" width="92" height="34" rx="6"/><rect x="-46" y="-17" width="92" height="34" rx="6"/><rect x="-46" y="24" width="92" height="34" rx="6"/></g><g class="led"><circle cx="-30" cy="-41" r="5"/><circle cx="-30" cy="0" r="5"/><circle cx="-30" cy="41" r="5"/></g><path d="M-6 -41h34M-6 0h34M-6 41h34"/>`,
  router: `<path d="M-38 -4 L-48 -56 M38 -4 L48 -56"/><rect x="-62" y="-8" width="124" height="48" rx="12" class="f"/><g class="led"><circle cx="-38" cy="16" r="5"/><circle cx="-20" cy="16" r="5"/><circle cx="-2" cy="16" r="5"/></g><path d="M20 16h24"/>`,
  rcore: `<ellipse cx="0" cy="-16" rx="56" ry="20" class="f"/><path d="M-56 -16v34a56 20 0 0 0 112 0v-34" class="f"/><ellipse cx="0" cy="-16" rx="56" ry="20" class="f"/><path d="M-26 -22l18 8M26 -22l-18 8M-8 -26l-14 -6M8 -26l14 -6" class="ac"/>`,
  switch: `<rect x="-64" y="-28" width="128" height="56" rx="8" class="f"/><g class="port"><rect x="-50" y="-6" width="14" height="14"/><rect x="-30" y="-6" width="14" height="14"/><rect x="-10" y="-6" width="14" height="14"/><rect x="10" y="-6" width="14" height="14"/><rect x="30" y="-6" width="14" height="14"/></g><path d="M-30 -44h60m-12 -8l12 8-12 8M30 -44" class="ac"/>`,
  hub: `<rect x="-64" y="-28" width="128" height="56" rx="8" class="f"/><g class="port"><rect x="-50" y="2" width="14" height="14"/><rect x="-30" y="2" width="14" height="14"/><rect x="-10" y="2" width="14" height="14"/><rect x="10" y="2" width="14" height="14"/><rect x="30" y="2" width="14" height="14"/></g><text y="-6" class="it" font-size="20">HUB</text>`,
  ap: `<path d="M-24 -18a34 34 0 0 1 48 0M-42 -36a60 60 0 0 1 84 0M-8 0a12 12 0 0 1 16 0" class="wv"/><ellipse cx="0" cy="26" rx="56" ry="20" class="f"/><circle cx="0" cy="26" r="6" class="led"/>`,
  wifi: `<path d="M-50 -14a72 72 0 0 1 100 0M-32 6a46 46 0 0 1 64 0M-14 26a20 20 0 0 1 28 0" class="wv"/><circle cx="0" cy="42" r="7" class="ledc"/>`,
  cloud: `<path d="M-44 34H40A30 30 0 0 0 44 -26A42 42 0 0 0 -30 -32A32 32 0 0 0 -44 34Z" class="f"/>`,
  internet: `<path d="M-44 34H40A30 30 0 0 0 44 -26A42 42 0 0 0 -30 -32A32 32 0 0 0 -44 34Z" class="f"/><circle cx="0" cy="6" r="20" class="ac2"/><path d="M-20 6h40M0 -14c-10 12-10 28 0 40M0 -14c10 12 10 28 0 40" class="ac2"/>`,
  globe: `<circle r="48" class="f"/><ellipse rx="20" ry="48"/><path d="M-48 0h96M-40 -24h80M-40 24h80"/>`,
  isp: `<path d="M-46 56V-20h92v76" class="f"/><path d="M-30 -2h14M-6 -2h14M18 -2h14M-30 20h14M-6 20h14M18 20h14M-10 56V38h20v18"/><path d="M0 -20v-26" /><path d="M-16 -54a22 22 0 0 1 32 0M-28 -64a38 38 0 0 1 56 0" class="wv"/>`,
  dc: `<rect x="-60" y="-50" width="36" height="100" rx="4" class="f"/><rect x="-18" y="-50" width="36" height="100" rx="4" class="f"/><rect x="24" y="-50" width="36" height="100" rx="4" class="f"/><path d="M-52 -34h20M-52 -18h20M-52 -2h20M-10 -34h20M-10 -18h20M-10 -2h20M32 -34h20M32 -18h20M32 -2h20" class="ac"/>`,
  firewall: `<rect x="-58" y="-44" width="116" height="88" rx="6" class="fw"/><path d="M-58 -14h116M-58 14h116M-20 -44v30M24 -44v30M0 -14v28M-38 -14v28M40 -14v28M-20 14v30M24 14v30" class="bk"/>`,
  modem: `<rect x="-56" y="-30" width="112" height="60" rx="10" class="f"/><g class="led"><circle cx="-34" cy="0" r="5"/><circle cx="-16" cy="0" r="5"/><circle cx="2" cy="0" r="5"/></g><text x="30" y="8" class="it" font-size="18">MDM</text>`,
  ont: `<rect x="-56" y="-34" width="112" height="68" rx="10" class="f"/><text y="-4" class="it" font-size="24">ONT</text><g class="led"><circle cx="-26" cy="18" r="5"/><circle cx="-8" cy="18" r="5"/><circle cx="10" cy="18" r="5"/></g><rect x="38" y="-48" width="14" height="16" rx="2" class="fib"/>`,
  olt: `<rect x="-60" y="-40" width="120" height="80" rx="6" class="f"/><text y="-8" class="it" font-size="24">OLT</text><g class="fibs"><rect x="-46" y="10" width="12" height="16"/><rect x="-26" y="10" width="12" height="16"/><rect x="-6" y="10" width="12" height="16"/><rect x="14" y="10" width="12" height="16"/><rect x="34" y="10" width="12" height="16"/></g>`,
  tower: `<path d="M0 -40L-28 56M0 -40L28 56M-19 24h38M-12 -4h24M-19 24L12 -4M19 24L-12 -4"/><circle cx="0" cy="-44" r="7" class="ledc"/><path d="M-26 -62a36 36 0 0 0 0 36M26 -62a36 36 0 0 1 0 36M-42 -74a56 56 0 0 0 0 60M42 -74a56 56 0 0 1 0 60" class="wv"/>`,
  sat: `<rect x="-14" y="-14" width="28" height="28" rx="4" class="f" transform="rotate(45)"/><rect x="-62" y="-12" width="38" height="24" class="scr"/><rect x="24" y="-12" width="38" height="24" class="scr"/><path d="M-24 0h-0M14 -30a20 20 0 0 1 16 16" class="wv"/>`,
  printer: `<rect x="-36" y="-52" width="72" height="32" class="f"/><rect x="-58" y="-22" width="116" height="52" rx="8" class="f"/><rect x="-36" y="14" width="72" height="38" class="f"/><circle cx="40" cy="-6" r="5" class="led"/>`,
  tv: `<rect x="-62" y="-44" width="124" height="78" rx="6" class="f"/><rect x="-52" y="-34" width="104" height="58" rx="2" class="scr"/><path d="M-20 50h40M0 34v16"/>`,
  bulb: `<path d="M-22 22c0-18-20-24-20-48a42 42 0 0 1 84 0c0 24-20 30-20 48z" class="bl"/><path d="M-18 34h36M-14 46h28"/>`,
  headphones: `<path d="M-46 20v-14a46 46 0 0 1 92 0v14"/><rect x="-58" y="10" width="24" height="44" rx="8" class="f"/><rect x="34" y="10" width="24" height="44" rx="8" class="f"/>`,
  watch: `<rect x="-30" y="-36" width="60" height="72" rx="14" class="f"/><path d="M-18 -36l4-20h28l4 20M-18 36l4 20h28l4-20"/><path d="M0 -12v14l10 8" class="ac"/>`,
  speaker: `<rect x="-36" y="-54" width="72" height="108" rx="14" class="f"/><circle cy="14" r="22"/><circle cy="-30" r="8"/>`,
  cam: `<rect x="-50" y="-26" width="76" height="52" rx="8" class="f"/><path d="M26 -10l28-16v52l-28-16z" class="f"/><circle cx="-12" cy="0" r="12" class="ledc"/>`,
  user: `<circle cy="-26" r="24" class="f"/><path d="M-46 56c0-34 20-50 46-50s46 16 46 50z" class="f"/>`,
  db: `<ellipse cy="-38" rx="46" ry="16" class="f"/><path d="M-46 -38v76a46 16 0 0 0 92 0v-76" class="f"/><ellipse cy="-38" rx="46" ry="16" class="f"/><path d="M-46 0a46 16 0 0 0 92 0"/>`,
  lb: `<rect x="-58" y="-34" width="116" height="68" rx="10" class="f"/><path d="M-36 0h22M-14 0l30-18h16M-14 0h30M-14 0l30 18h16" class="ac"/>`,
  key: `<circle cx="-24" cy="0" r="22" class="f"/><path d="M-2 0h56M38 0v16M50 0v12"/>`,
  lock: `<rect x="-38" y="-8" width="76" height="62" rx="10" class="f"/><path d="M-24 -8v-18a24 24 0 0 1 48 0v18"/><circle cy="22" r="7" class="ledc"/>`,
  bt: `<path d="M-24 -26L24 22 0 46V-46l24 24-48 48" class="bt"/>`,
  car: `<path d="M-58 20v-18l14-28h88l14 28v18z" class="f"/><circle cx="-34" cy="24" r="12" class="f"/><circle cx="34" cy="24" r="12" class="f"/>`,
  house: `<path d="M-54 -4L0 -50 54 -4V52H-54z" class="f"/><rect x="-14" y="18" width="28" height="34"/>`,
  building: `<rect x="-44" y="-56" width="88" height="112" class="f"/><path d="M-28 -38h14M-6 -38h14M16 -38h14M-28 -16h14M-6 -16h14M16 -16h14M-28 6h14M-6 6h14M16 6h14M-10 56V34h20v22"/>`,
  hacker: `<path d="M-46 56c0-34 20-50 46-50s46 16 46 50z" class="hk"/><path d="M-36 -10c0-40 72-40 72 0v8h-72z" class="hk"/><circle cy="-22" r="22" class="f"/><path d="M-12 -24h8M4 -24h8" class="ac"/>`,
  proxy: `<rect x="-58" y="-34" width="116" height="68" rx="10" class="f"/><text y="9" class="it" font-size="22">PROXY</text>`,
  vpn: `<rect x="-58" y="-34" width="116" height="68" rx="10" class="f"/><text y="9" class="it" font-size="24">VPN</text>`,
  nas: `<rect x="-40" y="-56" width="80" height="112" rx="8" class="f"/><path d="M-26 -36h52M-26 -16h52M-26 4h52M-26 24h52"/><circle cx="20" cy="42" r="5" class="led"/>`,
  console: `<rect x="-58" y="-44" width="116" height="88" rx="10" class="f"/><path d="M-40 -18l18 16-18 16M-14 18h30" class="ac"/>`,
  mail: `<rect x="-58" y="-38" width="116" height="76" rx="8" class="f"/><path d="M-58 -34l58 40 58-40"/>`,
  doc: `<path d="M-38 -54h52l24 24v84h-76z" class="f"/><path d="M14 -54v24h24M-24 -10h48M-24 10h48M-24 30h32"/>`,
  game: `<path d="M-50 -18h100a16 16 0 0 1 16 16l6 36a14 14 0 0 1-26 8l-12-18h-60l-12 18a14 14 0 0 1-26-8l6-36a16 16 0 0 1 16-16z" class="f"/><path d="M-32 0v20M-42 10h20" /><circle cx="30" cy="4" r="5" class="ledc"/><circle cx="40" cy="16" r="5" class="ledc"/>`,
};
/* Caja con texto (OLT, NAT, CG-NAT, DNS, DHCP...) */
function boxIcon(t, w = 124) {
  const fs = t.length > 5 ? 22 : 28;
  return `<rect x="${-w / 2}" y="-36" width="${w}" height="72" rx="12" class="f"/><text y="${fs * 0.36}" class="it" font-size="${fs}">${t}</text>`;
}
function icon(name, s = 1, x = 0, y = 0, extra = '') {
  let body = IC[name];
  if (!body) body = boxIcon(name.replace(/^box:/, ''));
  return `<g class="icon" transform="translate(${x},${y}) scale(${s})" ${extra}>${body}</g>`;
}

/* ================== CONECTORES Y CABLES (dibujos realistas) ================== */
const PAIRS = { // colores T568B pin1..8
  B: ['#f5f5f5|#f97316', '#f97316', '#f5f5f5|#22c55e', '#3b82f6', '#f5f5f5|#3b82f6', '#22c55e', '#f5f5f5|#8b5a2b', '#8b5a2b'],
  A: ['#f5f5f5|#22c55e', '#22c55e', '#f5f5f5|#f97316', '#3b82f6', '#f5f5f5|#3b82f6', '#f97316', '#f5f5f5|#8b5a2b', '#8b5a2b'],
};
let _pid = 0;
function wire(x, y, w, h, col) { // hilo (sólido o rayado blanco/color)
  if (col.includes('|')) {
    const [a, b] = col.split('|'); const id = 'st' + (_pid++);
    return `<defs><pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="14" height="14" fill="${a}"/><rect width="6" height="14" fill="${b}"/></pattern></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="url(#${id})" stroke="#0006" stroke-width="1.5"/>`;
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${col}" stroke="#0006" stroke-width="1.5"/>`;
}
const CON = {
  /* Conector RJ45 visto desde arriba (pestaña hacia abajo), con los 8 hilos */
  rj45(std = 'B', showNums = true) {
    const cols = PAIRS[std]; let w = '';
    for (let i = 0; i < 8; i++) w += wire(-84 + i * 22, -40, 16, 150, cols[i]);
    let pins = '', nums = '';
    for (let i = 0; i < 8; i++) {
      pins += `<rect x="${-82 + i * 22}" y="-118" width="12" height="40" rx="2" fill="#e0b84a" stroke="#8a6d1e" stroke-width="1.5"/>`;
      if (showNums) nums += `<text x="${-76 + i * 22}" y="-132" class="tx" font-size="22" text-anchor="middle">${i + 1}</text>`;
    }
    return `<g>
      <rect x="-60" y="150" width="120" height="160" rx="16" fill="#64748b"/>
      <path d="M-60 110 h120 v60 h-120z" fill="#475569"/>
      ${w}
      <path d="M-100 -124 h200 v190 l-20 40 h-160 l-20 -40z" fill="#cbd5e180" stroke="#94a3b8" stroke-width="4"/>
      ${pins}${nums}
    </g>`;
  },
  /* Puerto RJ45 hembra (en un switch/PC) */
  rj45port(label = '') {
    return `<g><rect x="-70" y="-60" width="140" height="120" rx="8" fill="#1f2937" stroke="#9ca3af" stroke-width="4"/>
      <path d="M-50 -40h100v60h-30v20h-40v-20h-30z" fill="#0b0f19"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${-42 + i * 11}" y="-40" width="6" height="18" fill="#e0b84a"/>`).join('')}
      <circle cx="-52" cy="-50" r="5" fill="#22c55e"/><circle cx="52" cy="-50" r="5" fill="#f59e0b"/>
      ${label ? `<text y="96" class="tx" font-size="26" text-anchor="middle">${label}</text>` : ''}</g>`;
  },
  rj11() {
    return `<g><rect x="-26" y="40" width="52" height="140" rx="10" fill="#e5e7eb"/>
      <path d="M-46 -60h92v110l-12 20h-68l-12-20z" fill="#cbd5e180" stroke="#94a3b8" stroke-width="4"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${-26 + i * 15}" y="-54" width="9" height="30" fill="#e0b84a"/>`).join('')}
      ${['#ef4444', '#22c55e', '#facc15', '#111827'].map((c, i) => `<rect x="${-25 + i * 15}" y="-20" width="8" height="80" rx="4" fill="${c}"/>`).join('')}
      <rect x="-14" y="-90" width="28" height="34" rx="4" fill="#cbd5e180" stroke="#94a3b8" stroke-width="3"/></g>`;
  },
  /* Fibra: conector LC dúplex */
  lc(color = '#38bdf8') {
    const one = (x) => `<g transform="translate(${x},0)"><rect x="-22" y="-60" width="44" height="90" rx="6" fill="${color}" stroke="#0369a1" stroke-width="3"/>
      <rect x="-8" y="-100" width="16" height="42" rx="3" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
      <path d="M-14 -50 l28 -34" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
      <rect x="-14" y="30" width="28" height="80" rx="8" fill="#e2e8f0"/></g>`;
    return `<g>${one(-30)}${one(30)}<rect x="-62" y="-6" width="124" height="22" rx="4" fill="#0ea5e9" opacity=".7"/>
      <path d="M-30 110 C-30 170 -6 190 -6 240 M30 110 C30 170 6 190 6 240" stroke="#facc15" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
  },
  /* Fibra: conector SC (cuadrado, push-pull) */
  sc(color = '#3b82f6') {
    return `<g><rect x="-42" y="-80" width="84" height="120" rx="8" fill="${color}" stroke="#1e3a8a" stroke-width="4"/>
      <rect x="-12" y="-120" width="24" height="44" rx="3" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
      <rect x="-30" y="-64" width="60" height="16" rx="3" fill="#ffffff55"/>
      <path d="M-24 40h48l-10 90h-28z" fill="#e2e8f0"/>
      <path d="M0 130v110" stroke="#facc15" stroke-width="14" stroke-linecap="round"/></g>`;
  },
  /* Fibra: conector ST (bayoneta, redondo) */
  st() {
    return `<g><rect x="-10" y="-130" width="20" height="50" rx="3" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
      <rect x="-36" y="-84" width="72" height="80" rx="10" fill="#9ca3af" stroke="#4b5563" stroke-width="4"/>
      <path d="M-36 -60h72M-36 -36h72" stroke="#4b5563" stroke-width="3"/>
      <path d="M-26 -4h52l-8 120h-36z" fill="#e2e8f0"/><path d="M0 116v120" stroke="#f97316" stroke-width="14" stroke-linecap="round"/></g>`;
  },
  mpo() {
    return `<g><rect x="-70" y="-70" width="140" height="110" rx="10" fill="#22d3ee" stroke="#0e7490" stroke-width="4"/>
      <rect x="-60" y="-100" width="120" height="36" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${-50 + i * 9.1}" cy="-82" r="3" fill="#0f172a"/>`).join('')}
      <path d="M-40 40h80l-10 90h-60z" fill="#e2e8f0"/><rect x="-26" y="130" width="52" height="110" rx="8" fill="#a3e635"/></g>`;
  },
  /* Módulo SFP / SFP+ */
  sfp(label = 'SFP+') {
    return `<g><rect x="-150" y="-36" width="230" height="72" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/>
      <path d="M-150 -20h-26v40h26" fill="#94a3b8" stroke="#64748b" stroke-width="3"/>
      <rect x="80" y="-40" width="70" height="80" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="4"/>
      <rect x="96" y="-26" width="16" height="22" rx="2" fill="#0b0f19"/><rect x="118" y="-26" width="16" height="22" rx="2" fill="#0b0f19"/>
      <rect x="150" y="-12" width="70" height="24" rx="10" fill="#3b82f6"/>
      <text x="-40" y="10" class="tx" font-size="28" text-anchor="middle" fill="#0f172a" style="fill:#0f172a">${label}</text></g>`;
  },
  /* Coaxial con conector F */
  coaxF() {
    return `<g><rect x="-14" y="-140" width="28" height="0" />
      <path d="M0 -150v40" stroke="#e5e7eb" stroke-width="6"/>
      <polygon points="-40,-110 40,-110 50,-70 40,-30 -40,-30 -50,-70" fill="#d4d4d8" stroke="#71717a" stroke-width="4"/>
      <path d="M-50 -90h100M-50 -50h100" stroke="#a1a1aa" stroke-width="3"/>
      <rect x="-30" y="-30" width="60" height="60" fill="#a1a1aa"/>
      <rect x="-22" y="30" width="44" height="210" rx="20" fill="#18181b"/></g>`;
  },
  usbc() {
    return `<g><rect x="-50" y="-30" width="100" height="22" rx="11" fill="#d4d4d8" stroke="#71717a" stroke-width="3"/>
      <rect x="-58" y="-8" width="116" height="80" rx="16" fill="#27272a"/><rect x="-14" y="72" width="28" height="160" rx="14" fill="#27272a"/></g>`;
  },
  /* Sección de cable UTP: 4 pares trenzados */
  utp(cat = 'Cat6') {
    const pairs = [['#f97316', '#fdba74'], ['#22c55e', '#86efac'], ['#3b82f6', '#93c5fd'], ['#8b5a2b', '#d6b18a']];
    let p = '';
    pairs.forEach((c, i) => {
      const y = -90 + i * 60; let a = '', b = '';
      for (let x = 0; x <= 360; x += 40) {
        a += `${x === 0 ? 'M' : ''}${x} ${y + (x / 40 % 2 ? 14 : -14)} ${x !== 360 ? 'C' + (x + 20) + ' ' + (y + (x / 40 % 2 ? 14 : -14)) + ' ' + (x + 20) + ' ' + (y + (x / 40 % 2 ? -14 : 14)) : ''} `;
      }
      // dos hilos trenzados como senoides
      let s1 = `M0 ${y}`, s2 = `M0 ${y}`;
      for (let x = 0; x < 360; x += 30) { s1 += ` Q${x + 15} ${y - 22} ${x + 30} ${y}`; s1 += ''; s2 += ` Q${x + 15} ${y + 22} ${x + 30} ${y}`; }
      // alternar curvas
      s1 = `M0 ${y}`; s2 = `M0 ${y}`;
      for (let k = 0; k < 12; k++) { const x = k * 30, d = k % 2 ? 22 : -22; s1 += ` Q${x + 15} ${y + d} ${x + 30} ${y}`; s2 += ` Q${x + 15} ${y - d} ${x + 30} ${y}`; }
      p += `<path d="${s1}" stroke="${c[0]}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="${s2}" stroke="${c[1]}" stroke-width="14" fill="none" stroke-linecap="round" opacity=".95"/>`;
    });
    return `<g><rect x="-260" y="-140" width="260" height="250" rx="40" fill="#60a5fa" stroke="#1d4ed8" stroke-width="4"/>
      <text x="-130" y="0" class="tx" font-size="34" text-anchor="middle" style="fill:#0f172a;font-weight:800">${cat}</text>
      <g transform="translate(0,-5)">${p}</g></g>`;
  },
  /* Corte transversal de fibra */
  fiberCross() {
    return `<g><circle r="150" fill="#facc15" stroke="#a16207" stroke-width="4"/><circle r="110" fill="#fde68a"/>
      <circle r="76" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/><circle r="22" fill="#38bdf8"/>
      <text y="-118" class="tx" font-size="22" text-anchor="middle" style="fill:#422006">Cubierta</text>
      <text y="-84" class="tx" font-size="20" text-anchor="middle" style="fill:#422006">Kevlar</text>
      <text y="-40" class="tx" font-size="20" text-anchor="middle" style="fill:#075985">Revestimiento</text>
      <text y="8" class="tx" font-size="20" text-anchor="middle" style="fill:#fff;font-weight:800">Núcleo</text></g>`;
  },
  coaxCross() {
    return `<g><circle r="150" fill="#18181b"/><circle r="122" fill="#d4d4d8" opacity=".85"/><circle r="104" fill="#a1a1aa"/>
      <circle r="90" fill="#f8fafc"/><circle r="22" fill="#d97706"/>
      <text y="-128" class="tx" font-size="20" text-anchor="middle" style="fill:#fff">Cubierta</text>
      <text y="-96" class="tx" font-size="20" text-anchor="middle" style="fill:#111">Malla</text>
      <text y="-46" class="tx" font-size="20" text-anchor="middle" style="fill:#111">Dieléctrico</text>
      <text y="54" class="tx" font-size="20" text-anchor="middle" style="fill:#111">Núcleo cobre</text></g>`;
  },
  /* Patch panel de 12 puertos */
  patch(n = 12, w = 900) {
    let p = ''; const step = (w - 80) / n;
    for (let i = 0; i < n; i++) p += `<g transform="translate(${-w / 2 + 40 + step * i + step / 2},10)"><rect x="-22" y="-20" width="44" height="40" rx="4" fill="#0b0f19" stroke="#6b7280" stroke-width="2"/><text y="-30" class="tx" font-size="18" text-anchor="middle">${i + 1}</text></g>`;
    return `<g><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="8" fill="#374151" stroke="#9ca3af" stroke-width="4"/><circle cx="${-w / 2 + 18}" cy="0" r="8" fill="#9ca3af"/><circle cx="${w / 2 - 18}" cy="0" r="8" fill="#9ca3af"/>${p}</g>`;
  },
  /* Switch frontal con N puertos + 2 SFP */
  switchFront(n = 12, w = 900) {
    let p = ''; const step = (w - 260) / n;
    for (let i = 0; i < n; i++) p += `<g transform="translate(${-w / 2 + 40 + step * i + step / 2},10)"><rect x="-22" y="-20" width="44" height="40" rx="4" fill="#0b0f19" stroke="#6b7280" stroke-width="2"/><circle cx="-12" cy="-30" r="4" fill="#22c55e"/></g>`;
    return `<g><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="8" fill="#1e3a5f" stroke="#60a5fa" stroke-width="4"/>${p}
      <rect x="${w / 2 - 200}" y="-14" width="70" height="40" rx="3" fill="#0b0f19" stroke="#cbd5e1" stroke-width="3"/><rect x="${w / 2 - 115}" y="-14" width="70" height="40" rx="3" fill="#0b0f19" stroke="#cbd5e1" stroke-width="3"/>
      <text x="${w / 2 - 122}" y="-26" class="tx" font-size="18" text-anchor="middle">SFP+</text></g>`;
  },
  /* Roseta de pared con keystone */
  wall() {
    return `<g><rect x="-90" y="-120" width="180" height="240" rx="18" fill="#f1f5f9" stroke="#94a3b8" stroke-width="4"/>
      <rect x="-50" y="-70" width="100" height="70" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/><path d="M-30 -56h60v34h-18v12h-24v-12h-18z" fill="#0b0f19"/>
      <rect x="-50" y="20" width="100" height="70" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/><path d="M-30 34h60v34h-18v12h-24v-12h-18z" fill="#0b0f19"/></g>`;
  },
  keystone() {
    return `<g><rect x="-60" y="-70" width="120" height="140" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="4"/>
      <path d="M-36 -50h72v50h-22v18h-28v-18h-22z" fill="#0b0f19"/>
      ${['#f97316', '#fdba74', '#22c55e', '#86efac', '#3b82f6', '#93c5fd', '#8b5a2b', '#d6b18a'].map((c, i) => `<rect x="${-56 + (i % 4) * 30}" y="${30 + Math.floor(i / 4) * 22}" width="22" height="14" rx="3" fill="${c}"/>`).join('')}
      <path d="M-60 70 l-14 30 M60 70 l14 30" stroke="#64748b" stroke-width="5"/></g>`;
  },
  crimper() {
    return `<g><path d="M-30 -40 L-200 120 L-170 150 L0 -10z" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>
      <path d="M30 -40 L200 120 L170 150 L0 -10z" fill="#1f2937" stroke="#000" stroke-width="4"/>
      <rect x="-60" y="-130" width="120" height="100" rx="14" fill="#9ca3af" stroke="#4b5563" stroke-width="4"/>
      <rect x="-40" y="-110" width="40" height="30" rx="3" fill="#111827"/><rect x="8" y="-110" width="30" height="30" rx="3" fill="#111827"/><circle cy="-30" r="10" fill="#4b5563"/></g>`;
  },
  tester() {
    const leds = (x) => Array.from({ length: 8 }, (_, i) => `<circle cx="${x}" cy="${-60 + i * 18}" r="6" fill="#22c55e"/><text x="${x - 16}" y="${-54 + i * 18}" class="tx" font-size="14" text-anchor="middle">${i + 1}</text>`).join('');
    return `<g><rect x="-150" y="-100" width="140" height="200" rx="14" fill="#facc15" stroke="#a16207" stroke-width="4"/>${leds(-60)}
      <rect x="10" y="-100" width="140" height="200" rx="14" fill="#facc15" stroke="#a16207" stroke-width="4"/>${leds(100)}
      <rect x="-110" y="70" width="60" height="22" rx="3" fill="#111827"/><rect x="50" y="70" width="60" height="22" rx="3" fill="#111827"/></g>`;
  },
  poe() {
    return `<g><rect x="-110" y="-60" width="220" height="120" rx="14" fill="#334155" stroke="#94a3b8" stroke-width="4"/>
      <text y="-14" class="tx" font-size="30" text-anchor="middle" style="fill:#fde047;font-weight:800">PoE</text>
      <text y="22" class="tx" font-size="20" text-anchor="middle" style="fill:#e2e8f0">DATA IN   →   DATA+PWR OUT</text></g>`;
  },
  /* Router doméstico visto por detrás */
  routerBack() {
    const port = (x, c, t) => `<g transform="translate(${x},0)"><rect x="-26" y="-22" width="52" height="44" rx="4" fill="#0b0f19" stroke="${c}" stroke-width="4"/><text y="56" class="tx" font-size="20" text-anchor="middle">${t}</text></g>`;
    return `<g><rect x="-470" y="-70" width="940" height="140" rx="20" fill="#1f2937" stroke="#9ca3af" stroke-width="4"/>
      <g transform="translate(-400,0)"><circle r="20" fill="#0b0f19" stroke="#9ca3af" stroke-width="4"/><text y="56" class="tx" font-size="20" text-anchor="middle">DC 12V</text></g>
      <g transform="translate(-320,0)"><circle r="8" fill="#0b0f19" stroke="#9ca3af" stroke-width="3"/><text y="56" class="tx" font-size="20" text-anchor="middle">RESET</text></g>
      <g transform="translate(-240,0)"><rect x="-26" y="-12" width="52" height="24" rx="4" fill="#0b0f19" stroke="#9ca3af" stroke-width="3"/><text y="56" class="tx" font-size="20" text-anchor="middle">USB</text></g>
      ${port(-140, '#3b82f6', 'WAN')}${port(-40, '#facc15', 'LAN1')}${port(40, '#facc15', 'LAN2')}${port(120, '#facc15', 'LAN3')}${port(200, '#facc15', 'LAN4')}
      <g transform="translate(290,0)"><rect x="-22" y="-16" width="44" height="32" rx="6" fill="#64748b"/><text y="56" class="tx" font-size="20" text-anchor="middle">WPS</text></g>
      <g transform="translate(380,0)"><rect x="-26" y="-18" width="52" height="36" rx="18" fill="#64748b"/><text y="56" class="tx" font-size="20" text-anchor="middle">ON/OFF</text></g></g>`;
  },
  /* Roseta óptica de fibra (PTRO) */
  ptro() {
    return `<g><rect x="-90" y="-110" width="180" height="220" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="4"/>
      <text y="-70" class="tx" font-size="22" text-anchor="middle" style="fill:#0f172a">PTRO</text>
      <rect x="-26" y="-40" width="52" height="60" rx="4" fill="#22c55e" stroke="#166534" stroke-width="3"/><rect x="-10" y="-30" width="20" height="40" fill="#14532d"/>
      <text y="80" class="tx" font-size="18" text-anchor="middle" style="fill:#475569">SC/APC</text></g>`;
  },
};
