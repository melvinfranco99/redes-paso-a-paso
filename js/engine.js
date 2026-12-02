/* =====================================================================
   Motor de shorts: escenas deterministas (todo con Web Animations API
   en pausa y controlado por tiempo → se puede "rebobinar" y renderizar)
   ===================================================================== */
const VW = 1080, VH = 960; // área de visualización
const MODULES = [];
const SHORTS = [];
function MOD(m) { MODULES.push(m); }
function S(s) { SHORTS.push(s); }

const COL = { cy: 'var(--cy)', pk: 'var(--pk)', ye: 'var(--ye)', gr: 'var(--gr)', rd: 'var(--rd)', or: 'var(--or)', vi: 'var(--vi)', bl: 'var(--bl)', mu: 'var(--mut)', ink: 'var(--ink)', li: 'var(--li)' };
// colores por protocolo
const PC = { arp: 'ye', icmp: 'cy', tcp: 'vi', udp: 'or', dns: 'gr', http: 'pk', dhcp: 'li', tls: 'bl', err: 'rd', ok: 'gr' };
const col = c => COL[c] || COL[PC[c]] || c || COL.cy;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* mini-markdown: **resaltado**, `código`, ==verde==, !!rojo!!, \n */
function md(s) {
  return esc(noemo(s))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/==(.+?)==/g, '<em class="g">$1</em>')
    .replace(/!!(.+?)!!/g, '<em class="r">$1</em>')
    .replace(/\n/g, '<br>');
}
const noemo = s => String(s).replace(/\p{Extended_Pictographic}|\uFE0F|\u20E3/gu, '').replace(/(==|\*\*|!!)\1/g, '').replace(/^\s+/, '').replace(/\s+$/, '');
const strip = s => String(s).replace(/\*\*|`|==|!!/g, '');

/* ---------- animación ---------- */
const EASE = 'cubic-bezier(.2,.8,.2,1)';
function A(el, kf, at, dur = .5, o = {}) {
  if (!isFinite(at) || !isFinite(dur)) { console.error('Tiempo no válido', at, dur, (el.outerHTML || '').slice(0, 160)); at = isFinite(at) ? at : 0; dur = isFinite(dur) ? dur : .5; }
  const a = el.animate(kf, { duration: Math.max(1, dur * 1000), delay: Math.max(0, at) * 1000, fill: o.fill || 'both', easing: o.ease || EASE, iterations: o.it || 1 });
  a.pause(); return a;
}
const FX = {
  pop: [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.08)', offset: .7 }, { opacity: 1, transform: 'scale(1)' }],
  fade: [{ opacity: 0 }, { opacity: 1 }],
  up: [{ opacity: 0, transform: 'translateY(50px)' }, { opacity: 1, transform: 'translateY(0)' }],
  down: [{ opacity: 0, transform: 'translateY(-50px)' }, { opacity: 1, transform: 'translateY(0)' }],
  left: [{ opacity: 0, transform: 'translateX(-80px)' }, { opacity: 1, transform: 'translateX(0)' }],
  right: [{ opacity: 0, transform: 'translateX(80px)' }, { opacity: 1, transform: 'translateX(0)' }],
  growx: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
  growy: [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }],
  zoom: [{ opacity: 0, transform: 'scale(2)' }, { opacity: 1, transform: 'scale(1)' }],
  draw: [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
  blink: [{ opacity: 1 }, { opacity: .15 }, { opacity: 1 }],
  pulse: [{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }],
  shake: [{ transform: 'translateX(0)' }, { transform: 'translateX(-14px)' }, { transform: 'translateX(14px)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(0)' }],
  out: [{ opacity: 1 }, { opacity: 0 }],
};
function fx(el, name, at, dur) {
  name = name || 'pop';
  if (name === 'draw') {
    el.setAttribute('pathLength', '1'); el.style.strokeDasharray = '1'; el.style.strokeDashoffset = '1';
    return A(el, FX.draw, at, dur || .8, { ease: 'ease-in-out' });
  }
  if (name === 'none') return;
  const it = ['blink', 'pulse', 'ring'].includes(name) ? 2 : 1;
  const fill = ['blink', 'pulse', 'shake', 'out', 'ring'].includes(name) ? 'forwards' : 'both';
  return A(el, FX[name] || FX.pop, at, dur || (name === 'pop' ? .55 : .6), { it, fill });
}
/* procesa atributos data-t / data-a / data-d / data-out en un subárbol */
function auto(root) {
  root.querySelectorAll('[data-t]').forEach(el => {
    fx(el, el.dataset.a, +el.dataset.t, el.dataset.d ? +el.dataset.d : 0);
  });
  root.querySelectorAll('[data-out]').forEach(el => A(el, FX.out, +el.dataset.out, .4, { fill: 'forwards' }));
  root.querySelectorAll('[data-mv]').forEach(el => { // data-mv="x,y@t,d"
    const [p, td] = el.dataset.mv.split('@'); const [x, y] = p.split(',').map(Number); const [t, d] = (td || '0,1').split(',').map(Number);
    A(el, [{ transform: 'translate(0px,0px)' }, { transform: `translate(${x}px,${y}px)` }], t, d, { ease: 'ease-in-out' });
  });
}
function h(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function svgEl(hh = VH, inner = '') {
  const d = document.createElement('div'); d.className = 'svgw';
  d.innerHTML = `<svg viewBox="0 0 ${VW} ${hh}" width="${VW}" height="${hh}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  return d;
}
const tw = (s, fs) => String(s).length * fs * .56; // ancho aproximado de texto

/* ====================== RENDERIZADORES DE VISUALES ====================== */
const R = {};

/* --- Diagrama de red con paquetes animados --- */
R.net = (v, hh) => {
  const N = {}; let g = '', L = '', P = '', T = '';
  (v.nodes || []).forEach((n, i) => {
    const [id, ic, x, y, label = '', sub = '', at] = n;
    N[id] = { x, y, r: v.r || 74 };
    const t = at ?? (v.at ?? .2) + i * (v.ng ?? .18);
    const sc = (v.r || 74) / 74;
    g += `<g transform="translate(${x},${y})"><g class="an" data-t="${t}" id="n_${id}">
      <circle r="${70 * sc}" class="tile"/>${icon(ic, .82 * sc)}
      <text y="${(104 + (sc - 1) * 40)}" class="lbl" font-size="${v.fs || 32}">${esc(label)}</text>
      ${sub ? `<text y="${(140 + (sc - 1) * 40)}" class="sub" font-size="${(v.fs || 32) - 6}">${esc(sub)}</text>` : ''}
    </g></g>`;
  });
  const trim = (a, b, ra, rb) => {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    return [a.x + dx / d * ra, a.y + dy / d * ra, b.x - dx / d * rb, b.y - dy / d * rb];
  };
  const linkSvg = (l, i, atDef) => {
    const [a, b, st = 'eth', lab = '', at] = l; const A_ = N[a], B_ = N[b]; if (!A_ || !B_) return '';
    const [x1, y1, x2, y2] = trim(A_, B_, A_.r + 6, B_.r + 6);
    const t = at ?? atDef;
    let s = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="lk ${st}" data-t="${t}" data-a="${['wifi', 'net', 'vpn', 'bt'].includes(st) ? 'fade' : 'draw'}" data-d=".6"/>`;
    if (lab) s += `<g class="an" data-t="${t + .4}" data-a="fade"><rect x="${(x1 + x2) / 2 - tw(lab, 24) / 2 - 10}" y="${(y1 + y2) / 2 - 20}" width="${tw(lab, 24) + 20}" height="34" rx="8" class="lkb"/><text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 5}" class="lkl" font-size="24">${esc(lab)}</text></g>`;
    return s;
  };
  const nAt = (v.at ?? .2) + (v.nodes || []).length * (v.ng ?? .18);
  (v.links || []).forEach((l, i) => L += linkSvg(l, i, nAt + i * .1));
  // eventos
  (v.ev || []).forEach(e => {
    const at = e.at ?? 0;
    if (e.p) { // paquete
      const pts = e.p.map(id => typeof id === 'string' ? N[id] : { x: id[0], y: id[1] }).filter(Boolean);
      const lab = e.l || ''; const w = Math.max(60, tw(lab, 26) + 34); const c = col(e.c);
      let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); seg.push(d); tot += d; }
      const kf = [{ transform: `translate(${pts[0].x}px,${pts[0].y}px)`, offset: 0 }]; let acc = 0;
      seg.forEach((d, i) => { acc += d; kf.push({ transform: `translate(${pts[i + 1].x}px,${pts[i + 1].y}px)`, offset: Math.min(1, acc / tot) }); });
      const id = 'pk' + Math.random().toString(36).slice(2, 8);
      const dy = e.dy ?? -6;
      P += `<g class="pkt" data-kf='${JSON.stringify(kf)}' data-at="${at}" data-dur="${e.d || 1.4}" id="${id}"><g class="pin" data-at="${at}" data-dur="${e.d || 1.4}" data-keep="${e.keep ? 1 : 0}">
        <rect x="${-w / 2}" y="${-28 + dy}" width="${w}" height="54" rx="27" style="fill:${c}" class="pkr"/>
        <text y="${9 + dy}" class="pkt-t" font-size="26">${esc(lab)}</text></g></g>`;
    }
    if (e.hl) { const n = N[e.hl]; if (n) T += `<g transform="translate(${n.x},${n.y})"><circle r="${n.r + 6}" class="ring an" style="stroke:${col(e.c || 'ye')}" data-t="${at}" data-a="ring" data-d="1.2"/></g>`; }
    if (e.x) { const n = typeof e.x === 'string' ? N[e.x] : { x: e.x[0], y: e.x[1] }; T += `<g transform="translate(${n.x + (e.dx || 0)},${n.y + (e.dy || 0)})"><g class="an" data-t="${at}"><circle r="34" style="fill:var(--rd)"/><path d="M-14 -14L14 14M14 -14L-14 14" class="xmark"/></g></g>`; }
    if (e.ok) { const n = typeof e.ok === 'string' ? N[e.ok] : { x: e.ok[0], y: e.ok[1] }; T += `<g transform="translate(${n.x + (e.dx ?? 52)},${n.y + (e.dy ?? -52)})"><g class="an" data-t="${at}"><circle r="28" style="fill:var(--gr)"/><path d="M-12 0l8 9 15-17" class="xmark"/></g></g>`; }
    if (e.note) {
      let [x, y, txt] = e.note; if (typeof x === 'string') { const n = N[x]; txt = y; x = n.x + (e.dx || 0); y = n.y + (e.dy ?? -130); }
      const lines = String(txt).split('\n'); const fs = e.fs || 28; const w = Math.max(...lines.map(l => tw(strip(l), fs))) + 40; const hh2 = lines.length * fs * 1.25 + 24;
      T += `<g transform="translate(${x},${y})"><g class="an" data-t="${at}" ${e.out ? `data-out="${e.out}"` : ''}><rect x="${-w / 2}" y="${-hh2 / 2}" width="${w}" height="${hh2}" rx="14" class="note" style="stroke:${col(e.c || 'ye')}"/>
        ${lines.map((l, i) => `<text y="${-hh2 / 2 + 12 + fs * 1.25 * (i + .78)}" class="notet" font-size="${fs}" style="fill:${i === 0 && e.c ? col(e.c) : ''}">${esc(strip(l))}</text>`).join('')}</g></g>`;
    }
    if (e.link) L += linkSvg(e.link, 0, at);
    if (e.cut) { const [a, b] = e.cut; const x = (N[a].x + N[b].x) / 2, y = (N[a].y + N[b].y) / 2; T += `<g transform="translate(${x},${y})"><g class="an" data-t="${at}"><circle r="26" style="fill:var(--rd)"/><path d="M-10 -10L10 10M10 -10L-10 10" class="xmark"/></g></g>`; }
  });
  const bg = v.bg || '';
  const el = svgEl(hh, `${bg}<g>${L}</g><g>${g}</g><g>${T}</g><g>${P}</g>`);
  return el;
};

/* --- Diagrama de secuencia (escalera) --- */
R.seq = (v, hh) => {
  const n = v.actors.length, m = v.m ?? 130; const X = {};
  v.actors.forEach((a, i) => X[a[0]] = n === 1 ? VW / 2 : m + i * (VW - 2 * m) / (n - 1));
  const top = v.top ?? 190; let g = '';
  v.actors.forEach((a, i) => {
    const [id, ic, lab, sub] = a; const x = X[id];
    g += `<g transform="translate(${x},78)"><g class="an" data-t="${.1 + i * .15}"><circle r="58" class="tile"/>${icon(ic, .66)}
      <text y="88" class="lbl" font-size="28">${esc(lab || '')}</text>${sub ? `<text y="118" class="sub" font-size="22">${esc(sub)}</text>` : ''}</g></g>
      <line x1="${x}" y1="${top + (sub ? 20 : 0)}" x2="${x}" y2="${hh - 10}" class="life" data-t="${.3 + i * .15}" data-a="draw" data-d=".8"/>`;
  });
  const msgs = v.msgs; const y0 = top + 70; const step = v.step ?? Math.min(130, (hh - y0 - 20) / Math.max(1, msgs.length - .5));
  let t = v.at ?? 1;
  msgs.forEach((ms, i) => {
    const [a, b, lab, c = 'cy', o = {}] = ms; const at = o.at ?? t; t = at + (o.gap ?? v.gap ?? 1.3);
    const y = y0 + i * step; const cc = col(c);
    const [l1, l2] = String(lab).split('|');
    if (a === b) { // nota sobre línea de vida
      const x = X[a], w = Math.max(tw(l1, 26), l2 ? tw(l2, 22) : 0) + 34;
      g += `<g class="an" data-t="${at}"><rect x="${x - w / 2}" y="${y - 30}" width="${w}" height="${l2 ? 70 : 48}" rx="10" class="note" style="stroke:${cc}"/>
        <text x="${x}" y="${y + 3}" class="notet" font-size="26" style="fill:${cc}">${esc(l1)}</text>${l2 ? `<text x="${x}" y="${y + 31}" class="sub" font-size="22">${esc(l2)}</text>` : ''}</g>`;
      return;
    }
    const x1 = X[a], x2 = X[b]; const dir = x2 > x1 ? 1 : -1;
    const xe = o.lost ? (x1 + x2) / 2 : x2 - dir * 6;
    g += `<line x1="${x1}" y1="${y}" x2="${xe}" y2="${y}" class="arr ${o.dash ? 'dash' : ''}" style="stroke:${cc}" data-t="${at}" data-a="${o.dash ? 'fade' : 'draw'}" data-d=".55"/>`;
    if (!o.lost) g += `<g transform="translate(${xe},${y}) scale(${dir},1)"><path d="M0 0 L-22 -13 L-22 13Z" style="fill:${cc}" class="an" data-t="${at + .45}" data-a="fade" data-d=".1"/></g>`;
    else g += `<g transform="translate(${xe},${y})"><g class="an" data-t="${at + .5}"><circle r="24" style="fill:var(--rd)"/><path d="M-9 -9L9 9M9 -9L-9 9" class="xmark"/></g></g>`;
    const mx = (x1 + (o.lost ? xe : x2)) / 2; const fs = v.fs || 28;
    const w = Math.max(tw(l1, fs), l2 ? tw(l2, fs - 6) : 0) + 24;
    g += `<g class="an" data-t="${at + .15}" data-a="fade"><rect x="${mx - w / 2}" y="${y - (l2 ? 72 : 48)}" width="${w}" height="${l2 ? 66 : 40}" rx="8" class="lkb"/>
      <text x="${mx}" y="${y - (l2 ? 46 : 18)}" class="seqt" font-size="${fs}" style="fill:${cc}">${esc(l1)}</text>
      ${l2 ? `<text x="${mx}" y="${y - 16}" class="sub" font-size="${fs - 6}">${esc(l2)}</text>` : ''}</g>`;
  });
  return svgEl(hh, g);
};

/* --- Tabla --- */
R.table = (v, hh) => {
  const d = h('div', 'tblw' + (v.small ? ' small' : '') + (v.xs ? ' xs' : ''));
  const at = v.at ?? .3, gap = v.gap ?? .45;
  let html = '<table>';
  if (v.head) html += `<thead><tr class="an" data-t="${at - .2 < 0 ? 0 : at - .2}" data-a="fade">${v.head.map((c, i) => `<th ${v.w ? `style="width:${v.w[i]}%"` : ''}>${md(c)}</th>`).join('')}</tr></thead>`;
  html += '<tbody>' + v.rows.map((r, i) => `<tr class="an" data-t="${(Array.isArray(r) ? at + i * gap : r.at)}" data-a="left">${(r.c || r).map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
  if (v.foot) html += `<div class="tfoot an" data-t="${v.footAt ?? at + v.rows.length * gap + .3}" data-a="up">${md(v.foot)}</div>`;
  d.innerHTML = html; d.style.height = hh + 'px';
  (v.hl || []).forEach(([ri, t, c]) => {
    const tr = d.querySelectorAll('tbody tr')[ri]; if (!tr) return;
    tr._hl = [t, c];
  });
  d._post = () => d.querySelectorAll('tbody tr').forEach(tr => { if (tr._hl) A(tr, [{ boxShadow: 'inset 0 0 0 0 transparent', background: 'transparent' }, { boxShadow: `inset 8px 0 0 0 ${col(tr._hl[1] || 'ye')}`, background: 'var(--hlbg)' }], tr._hl[0], .4, { fill: 'forwards' }); });
  return d;
};

/* --- Terminal Linux con escritura --- */
R.term = (v, hh) => {
  const d = h('div', 'term'); d.style.height = (v.h || hh - 20) + 'px';
  d.innerHTML = `<div class="tbar"><i></i><i></i><i></i><span>${esc(v.title || 'usuario@linux: ~')}</span></div><div class="tbody"><div class="tin"></div></div>`;
  const tin = d.querySelector('.tin');
  const COLS = v.cols || 50; const LH = v.lh || 42; const maxRows = Math.floor(((v.h || hh - 20) - 90) / LH);
  const norm = ln => { let [k, txt = '', o] = ln; if (typeof o === 'number') o = { at: o }; return [k, txt, o || {}]; };
  const isCmd = k => k === '$' || k === '#';
  // tiempo total con velocidad k (para comprimir si no cabe en la escena)
  const total = kk => { let t = v.at ?? .4; v.lines.map(norm).forEach(([k, txt, o]) => { if (o.at != null) t = o.at; if (isCmd(k)) { const per = Math.min(.045, 1.6 / Math.max(1, txt.length)) * kk; t += .15 * kk + txt.length * per + (o.pause ?? .45) * kk; } else t += (o.gap ?? (v.og ?? .12)) * kk; if (o.wait) t += o.wait * kk; }); return t; };
  let K = 1; const budget = (v._d || 99) - .9; const T1 = total(1); if (T1 > budget) K = Math.max(.25, budget / T1);
  let t = v.at ?? .4; let rows = 0; const scroll = [];
  v.lines.map(norm).forEach(([k, txt, o]) => {
    if (o.at != null) t = o.at;
    const line = h('div', 'tl ' + ({ '$': 'cmd', '#': 'cmd root', 'o': 'out', 'c': 'cmt', 'h': 'hil', 'e': 'err', 'g': 'okl', 'w': 'warn' }[k] || 'out'));
    const nrows = Math.max(1, Math.ceil(((isCmd(k) ? 2 : 0) + txt.length) / COLS));
    if (rows + nrows > maxRows) scroll.push([t, rows + nrows - maxRows]);
    rows += nrows;
    if (isCmd(k)) {
      const pr = k === '#' ? (v.rp || 'root@linux:~# ') : (v.p || '$ ');
      line.innerHTML = `<span class="pr">${esc(pr)}</span>`;
      const per = Math.min(.045, 1.6 / Math.max(1, txt.length)) * K;
      A(line, FX.fade, t, .05);
      [...txt].forEach((ch, i) => { const sp = h('span', 'ch'); sp.textContent = ch; line.appendChild(sp); A(sp, [{ opacity: 0 }, { opacity: 1 }], t + .15 * K + i * per, .01, { ease: 'linear' }); });
      t += .15 * K + txt.length * per + (o.pause ?? .45) * K;
    } else {
      line.innerHTML = txt ? (txt.match(/^ */)[0] + md(txt)) : '&nbsp;';
      A(line, FX.fade, t, .12);
      t += (o.gap ?? (v.og ?? .12)) * K;
    }
    if (o.wait) t += o.wait * K;
    tin.appendChild(line);
  });
  if (scroll.length) {
    const kf = [{ transform: 'translateY(0px)', offset: 0 }]; const tot = Math.max(t, ...scroll.map(s => s[0])) + 1;
    scroll.forEach(([st, r]) => { kf.push({ transform: kf[kf.length - 1].transform, offset: Math.max(kf[kf.length - 1].offset, Math.min(1, (st - .05) / tot)) }); kf.push({ transform: `translateY(${-r * LH}px)`, offset: Math.min(1, st / tot) }); });
    kf.push({ transform: kf[kf.length - 1].transform, offset: 1 });
    A(tin, kf, 0, tot, { ease: 'linear' });
  }
  return d;
};

/* --- Gráfica de barras horizontales --- */
R.bar = (v, hh) => {
  const data = v.data; const n = data.length; const top = v.title ? 90 : 30; const bh = Math.min(90, (hh - top - 60) / n - 22);
  const max = v.max || Math.max(...data.map(d => v.log ? Math.log10(d[1]) + 1 : d[1]));
  const x0 = v.lw || 300, W = VW - x0 - 170; let g = '';
  if (v.title) g += `<text x="${VW / 2}" y="50" class="lbl" font-size="38" data-t="0" data-a="fade">${esc(v.title)}</text>`;
  data.forEach((d, i) => {
    const [lab, val, c = 'cy', vl] = d; const y = top + i * (bh + 22); const at = (v.at ?? .4) + i * (v.gap ?? .35);
    const w = Math.max(6, W * ((v.log ? Math.log10(val) + 1 : val) / max));
    g += `<text x="${x0 - 20}" y="${y + bh / 2 + 11}" class="blbl" font-size="${v.fs || 32}" data-t="${at}" data-a="fade">${esc(lab)}</text>
      <rect x="${x0}" y="${y}" width="${w}" height="${bh}" rx="10" style="fill:${col(c)};transform-origin:${x0}px 0;transform-box:view-box" class="bar" data-t="${at}" data-a="growx" data-d=".9"/>
      <text x="${x0 + w + 16}" y="${y + bh / 2 + 11}" class="bval" font-size="${v.fs || 32}" data-t="${at + .7}" data-a="fade">${esc(vl ?? (val + (v.unit || '')))}</text>`;
  });
  return svgEl(hh, g);
};

/* --- Gráfica de líneas --- */
R.line = (v, hh) => {
  const L = 130, Rr = VW - 60, T = 70, B = hh - 120; const [x0, x1] = v.xr, [y0, y1] = v.yr;
  const X = x => L + (x - x0) / (x1 - x0) * (Rr - L), Y = y => B - (y - y0) / (y1 - y0) * (B - T);
  let g = `<line x1="${L}" y1="${B}" x2="${Rr}" y2="${B}" class="axis"/><line x1="${L}" y1="${T - 20}" x2="${L}" y2="${B}" class="axis"/>`;
  (v.yt || []).forEach(y => g += `<line x1="${L}" x2="${Rr}" y1="${Y(y)}" y2="${Y(y)}" class="gridl"/><text x="${L - 14}" y="${Y(y) + 9}" class="tick" text-anchor="end">${y}</text>`);
  (v.xt || []).forEach(x => g += `<text x="${X(x)}" y="${B + 40}" class="tick" text-anchor="middle">${x}</text>`);
  if (v.xl) g += `<text x="${(L + Rr) / 2}" y="${B + 90}" class="sub" font-size="28">${esc(v.xl)}</text>`;
  if (v.yl) g += `<text x="${L}" y="${T - 34}" class="sub" font-size="28" text-anchor="start" style="text-anchor:start">${esc(v.yl)}</text>`;
  (v.zones || []).forEach(z => g += `<rect x="${L}" width="${Rr - L}" y="${Y(z[1])}" height="${Y(z[0]) - Y(z[1])}" style="fill:${col(z[2])};opacity:.12" data-t="${z[4] ?? .3}" data-a="fade"/><text x="${Rr - 10}" y="${Y(z[1]) + 34}" class="sub" font-size="26" style="text-anchor:end;fill:${col(z[2])}">${esc(z[3] || '')}</text>`);
  (v.series || []).forEach((s, i) => {
    const d = s.pts.map((p, j) => (j ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1])).join(' ');
    const at = s.at ?? (.5 + i * 1.2);
    g += `<path d="${d}" class="ln" style="stroke:${col(s.c || 'cy')}" data-t="${at}" data-a="draw" data-d="${s.d || 2}"/>`;
    if (s.name) { const p = s.pts[s.pts.length - 1]; g += `<text x="${X(p[0]) - 10}" y="${Y(p[1]) - 18}" class="seqt" font-size="28" style="fill:${col(s.c || 'cy')};text-anchor:end" data-t="${at + (s.d || 2)}" data-a="fade">${esc(s.name)}</text>`; }
  });
  (v.marks || []).forEach(m => g += `<g transform="translate(${X(m[0])},${Y(m[1])})"><g class="an" data-t="${m[3] ?? 2}"><circle r="12" style="fill:${col(m[4] || 'ye')}"/><text y="-24" class="seqt" font-size="26" style="fill:${col(m[4] || 'ye')}">${esc(m[2])}</text></g></g>`);
  return svgEl(hh, g);
};

/* --- Lista con iconos/números --- */
R.list = (v, hh) => {
  const d = h('div', 'list'); d.style.height = hh + 'px'; if (v.compact) d.classList.add('compact');
  d.innerHTML = v.items.map((it, i) => {
    const [ic, t, s, c] = it; const at = (v.at ?? .3) + i * (v.gap ?? .6);
    const badge = IC[ic] || String(ic).startsWith('box:') ? `<svg viewBox="-70 -70 140 140" width="96" height="96">${icon(ic, .9)}</svg>` : `<span class="num" style="background:${col(c || 'cy')}">${esc(ic)}</span>`;
    return `<div class="li an" data-t="${at}" data-a="left"><div class="lic">${badge}</div><div><div class="lit">${md(t)}</div>${s ? `<div class="lis">${md(s)}</div>` : ''}</div></div>`;
  }).join('');
  return d;
};

/* --- Pila de capas (OSI / TCP-IP) --- */
R.layers = (v, hh) => {
  const n = v.l.length; const gap = 14; const lh = Math.min(120, (hh - 40 - gap * n) / n); let g = ''; const x0 = v.x ?? 60, w = v.w ?? VW - 120;
  v.l.forEach((l, i) => {
    const [num, name, prot, c] = l; const y = 20 + i * (lh + gap); const at = (v.at ?? .3) + (v.rev ? (n - 1 - i) : i) * (v.gap ?? .3);
    g += `<g class="an" data-t="${at}" data-a="${v.anim || 'left'}" id="ly${i}"><rect x="${x0}" y="${y}" width="${w}" height="${lh}" rx="16" class="layer" style="stroke:${col(c)}"/>
      <rect x="${x0}" y="${y}" width="${lh}" height="${lh}" rx="16" style="fill:${col(c)}"/><text x="${x0 + lh / 2}" y="${y + lh / 2 + 14}" class="lnum" font-size="${Math.min(44, lh * .45)}">${esc(num)}</text>
      <text x="${x0 + lh + 26}" y="${y + lh / 2 + (prot ? -2 : 12)}" class="lname" font-size="${Math.min(40, lh * .36)}">${esc(name)}</text>
      ${prot ? `<text x="${x0 + lh + 26}" y="${y + lh / 2 + 32}" class="lprot" font-size="${Math.min(28, lh * .26)}">${esc(prot)}</text>` : ''}</g>`;
  });
  (v.hl || []).forEach(([i, at, c]) => { const y = 20 + i * (lh + gap); g += `<rect x="${x0 - 8}" y="${y - 8}" width="${w + 16}" height="${lh + 16}" rx="20" class="lhl" style="stroke:${col(c || 'ye')}" data-t="${at}" data-a="fade" ${v.hlOut ? '' : ''}/>`; });
  if (v.arrow) { const [dir, at, lab] = v.arrow; const y1 = 20, y2 = 20 + n * (lh + gap) - gap; const xa = VW - 40;
    g += `<line x1="${xa}" y1="${dir === 'down' ? y1 : y2}" x2="${xa}" y2="${dir === 'down' ? y2 : y1}" class="arr" style="stroke:var(--ye);stroke-width:8" data-t="${at}" data-a="draw" data-d="1.5"/>`; }
  return svgEl(hh, g);
};

/* --- Bloques (encapsulación, campos de cabecera, tramas) --- */
R.blocks = (v, hh) => {
  let g = ''; const n = v.rows.length; const rh = v.rh || Math.min(150, (hh - 40) / n); const bh = v.bh || Math.min(80, rh - 50);
  v.rows.forEach((r, i) => {
    const y = 20 + i * rh; const at = r.at ?? (v.at ?? .3) + i * (v.gap ?? 1);
    const tot = r.b.reduce((s, b) => s + (b[2] || 1), 0); const W = r.w || VW - 80; let x = r.x ?? (VW - W) / 2;
    if (r.l) g += `<text x="${(VW - W) / 2}" y="${y + 30}" class="blab" font-size="30" data-t="${at}" data-a="fade" style="fill:${col(r.lc || 'mu')}">${md(r.l).replace(/<[^>]+>/g, '')}</text>`;
    const by = y + (r.l ? 44 : 10);
    r.b.forEach((b, j) => {
      const [txt, c = 'cy', wt = 1, sub, bat] = b; const w = W * wt / tot;
      const t2 = bat ?? at + (v.bgap ?? .12) * j;
      const fs = Math.min(v.fs || 30, w / Math.max(1, String(txt).length) * 1.7);
      g += `<g class="an" data-t="${t2}" data-a="${r.a || v.a || 'pop'}"><rect x="${x + 3}" y="${by}" width="${w - 6}" height="${bh}" rx="10" style="fill:${col(c)}" class="blk"/>
        <text x="${x + w / 2}" y="${by + bh / 2 + (sub ? -2 : fs * .36)}" class="blkt" font-size="${fs}">${esc(txt)}</text>
        ${sub ? `<text x="${x + w / 2}" y="${by + bh / 2 + 26}" class="blks" font-size="${Math.min(22, fs * .8)}">${esc(sub)}</text>` : ''}</g>`;
      x += w;
    });
  });
  return svgEl(hh, g);
};

/* --- IP en binario con máscara --- */
R.bits = (v, hh) => {
  const oct = v.ip.split('.').map(Number); const mask = v.mask; let g = '';
  const cw = 78, x0 = 330, top = 100, rh = (v.rh || 150);
  const W = [128, 64, 32, 16, 8, 4, 2, 1];
  W.forEach((w, j) => g += `<text x="${x0 + j * cw + cw / 2}" y="${top - 30}" class="sub" font-size="26" data-t=".2" data-a="fade">${w}</text>`);
  oct.forEach((o, i) => {
    const y = top + i * rh; const at = (v.at ?? .4) + i * (v.gap ?? 1.1);
    const b = o.toString(2).padStart(8, '0');
    g += `<g class="an" data-t="${at}" data-a="left"><text x="160" y="${y + 66}" class="bigd" font-size="66">${o}</text><path d="M232 ${y + 43}h50m-14 -12l14 12-14 12" class="arr" style="stroke:var(--mut)"/></g>`;
    [...b].forEach((bit, j) => {
      const k = i * 8 + j; const isNet = mask != null && k < mask; const cls = mask == null ? (bit === '1' ? 'b1' : 'b0') : (isNet ? 'bn' : 'bh');
      g += `<g class="an" data-t="${at + .3 + j * .06}"><rect x="${x0 + j * cw + 4}" y="${y}" width="${cw - 8}" height="86" rx="12" class="bitc ${bit === '1' ? 'b1' : 'b0'}"/>
        <text x="${x0 + j * cw + cw / 2}" y="${y + 60}" class="bitt" font-size="46">${bit}</text></g>`;
      if (mask != null) g += `<rect x="${x0 + j * cw + 4}" y="${y}" width="${cw - 8}" height="86" rx="12" class="bitm ${isNet ? 'bn' : 'bh'}" data-t="${v.maskAt ?? 5}" data-a="fade"/>`;
    });
    if (i < 3) g += `<text x="${x0 + 8 * cw + 30}" y="${y + 60}" class="sub" font-size="40" data-t="${at}" data-a="fade">.</text>`;
  });
  if (mask != null) {
    const y = top + 4 * rh - 20;
    g += `<g class="an" data-t="${(v.maskAt ?? 5) + .4}" data-a="up"><rect x="120" y="${y}" width="40" height="40" rx="8" class="bitm bn" style="opacity:1"/><text x="175" y="${y + 31}" class="lbl" font-size="32" style="text-anchor:start">Red (${mask} bits)</text>
      <rect x="600" y="${y}" width="40" height="40" rx="8" class="bitm bh" style="opacity:1"/><text x="655" y="${y + 31}" class="lbl" font-size="32" style="text-anchor:start">Host (${32 - mask} bits)</text></g>`;
  }
  return svgEl(hh, g);
};

/* --- Pesos binarios: convertir un número --- */
R.weights = (v, hh) => {
  const W = [128, 64, 32, 16, 8, 4, 2, 1]; const n = v.n; const b = n.toString(2).padStart(8, '0'); let g = ''; const cw = 120, x0 = 60;
  let rest = n; let t = v.at ?? .5; let sum = [];
  g += `<text x="${VW / 2}" y="90" class="bigd" font-size="110" data-t=".1">${n}</text>`;
  W.forEach((w, j) => {
    const on = b[j] === '1';
    g += `<g class="an" data-t="${.4 + j * .08}" data-a="fade"><rect x="${x0 + j * cw + 6}" y="200" width="${cw - 12}" height="90" rx="14" class="tile2"/><text x="${x0 + j * cw + cw / 2}" y="258" class="lbl" font-size="38">${w}</text></g>`;
    const tt = 1.4 + j * (v.gap ?? .7);
    g += `<g class="an" data-t="${tt}"><rect x="${x0 + j * cw + 6}" y="320" width="${cw - 12}" height="110" rx="14" class="bitc ${on ? 'b1' : 'b0'}"/><text x="${x0 + j * cw + cw / 2}" y="395" class="bitt" font-size="62">${b[j]}</text></g>`;
    if (on) sum.push([w, tt]);
  });
  // suma
  const st = 1.4 + 8 * (v.gap ?? .7) + .2;
  g += `<text x="${VW / 2}" y="560" class="seqt" font-size="46" style="fill:var(--ye)" data-t="${st}" data-a="up">${sum.map(s => s[0]).join(' + ')} = ${n}</text>`;
  g += `<text x="${VW / 2}" y="680" class="bigd" font-size="72" style="fill:var(--cy)" data-t="${st + .8}" data-a="pop">${b.slice(0, 4)} ${b.slice(4)}</text>`;
  return svgEl(hh, g);
};

/* --- Texto grande / gancho --- */
R.big = (v, hh) => {
  const d = h('div', 'big'); d.style.height = hh + 'px';
  d.innerHTML = `${v.icon ? `<div class="bigic an" data-t="${v.it ?? .1}"><svg viewBox="-80 -80 160 160" width="${v.is || 300}" height="${v.is || 300}">${icon(v.icon, 1)}</svg></div>` : ''}
    ${v.pre ? `<div class="bigpre an" data-t="${v.pt ?? .2}" data-a="down">${md(v.pre)}</div>` : ''}
    <div class="bigt an" data-t="${v.at ?? .3}" data-a="${v.a || 'zoom'}" style="${v.fs ? `font-size:${v.fs}px` : ''}">${md(v.text)}</div>
    ${v.sub ? `<div class="bigs an" data-t="${v.st ?? .9}" data-a="up">${md(v.sub)}</div>` : ''}`;
  return d;
};

/* --- Comparativa A vs B --- */
R.vs = (v, hh) => {
  const d = h('div', 'vs'); d.style.height = hh + 'px';
  const col1 = (s, side, base) => `<div class="vsc" style="--c:${col(s.c || (side ? 'pk' : 'cy'))}"><div class="vsh an" data-t="${base}" data-a="down">${s.icon ? `<svg viewBox="-70 -70 140 140" width="110" height="110">${icon(s.icon, .9)}</svg>` : ''}<div>${md(s.t)}</div></div>
    ${s.items.map((it, i) => `<div class="vsi an" data-t="${base + .5 + i * (v.gap ?? .9)}" data-a="${side ? 'right' : 'left'}">${md(it)}</div>`).join('')}</div>`;
  d.innerHTML = col1(v.a, 0, v.at ?? .2) + `<div class="vsx an" data-t="${(v.at ?? .2) + .3}">VS</div>` + col1(v.b, 1, (v.at ?? .2) + (v.gap ?? .9) / 2 + .1);
  return d;
};

/* --- Rejilla de tarjetas --- */
R.grid = (v, hh) => {
  const d = h('div', 'grid c' + (v.cols || 2)); d.style.height = hh + 'px';
  d.innerHTML = v.items.map((it, i) => {
    const [ic, t, s, c] = it; const at = (v.at ?? .3) + i * (v.gap ?? .4);
    return `<div class="card an" data-t="${at}" data-a="pop" style="--c:${col(c || 'cy')}">${ic ? `<svg viewBox="-70 -70 140 140" width="${v.is || 110}" height="${v.is || 110}">${icon(ic, .9)}</svg>` : ''}<div class="ct">${md(t)}</div>${s ? `<div class="cs">${md(s)}</div>` : ''}</div>`;
  }).join('');
  return d;
};

/* --- SVG libre con data-t --- */
R.svg = (v, hh) => svgEl(hh, typeof v.body === 'function' ? v.body() : v.body);

/* --- Varias visuales apiladas --- */
R.stack = (v, hh) => {
  const d = h('div', 'stack'); d.style.height = hh + 'px';
  v.parts.forEach(p => { const ph = p.h || hh / v.parts.length; const e = R[p.type](p, ph); e.style.height = ph + 'px'; e.classList.add('part'); if (p.pad) e.style.marginTop = p.pad + 'px'; d.appendChild(e); });
  return d;
};

/* ============================ PLAYER ============================ */
class Player {
  constructor(stage, short, opts = {}) {
    this.st = stage; this.s = short; this.o = opts;
    const outro = { d: 3, c: [[0, opts.nextTitle ? 'Sígueme para no perderte el **siguiente**' : '¡Sígueme para más redes!']], v: { type: 'outro' } };
    this.scenes = [...short.s, outro];
    // sincronización con la voz: VOICE[id].w[i] = [[tiempos de autor], [tiempos reales]] por escena
    const V = (typeof VOICE !== 'undefined' && VOICE[short.id]) || null; this.V = V;
    this.warp = this.scenes.map((sc, i) => (V && V.w[i] && V.w[i][0].length > 1) ? V.w[i] : [[0, sc.d], [0, sc.d]]);
    this.starts = []; let t = 0; this.scenes.forEach((sc, i) => { this.starts.push(t); const w = this.warp[i][1]; t += w[w.length - 1]; }); this.total = t;
    this.cur = -1; this.t = 0; this.playing = false;
    stage.innerHTML = `<div class="bgfx"></div><div class="prog"></div><div class="hdr"><div class="chip"></div><div class="ttl"></div></div><div class="scenet"></div><div class="viz"></div><div class="cap"></div><div class="brand"><span class="bdot"></span>Redes paso a paso</div>`;
    this.$ = sel => stage.querySelector(sel);
  }
  toAuthor(i, rt) { // tiempo real → tiempo de autor (lineal a trozos)
    const [B, Rr] = this.warp[i]; let j = 0; while (j < Rr.length - 2 && rt >= Rr[j + 1]) j++;
    const r0 = Rr[j], r1 = Rr[j + 1], b0 = B[j], b1 = B[j + 1]; return b0 + (r1 > r0 ? (rt - r0) / (r1 - r0) * (b1 - b0) : 0);
  }
  sceneAt(t) { let i = 0; while (i < this.starts.length - 1 && t >= this.starts[i + 1]) i++; return i; }
  build(i) {
    this.cur = i; const sc = this.scenes[i]; const s = this.s; const st = this.st;
    // progreso tipo "historias"
    const prog = this.$('.prog'); prog.innerHTML = this.scenes.map((x, j) => `<div class="seg"><div class="fill" style="transform:scaleX(${j < i ? 1 : 0})"></div></div>`).join('');
    const f = prog.children[i].firstChild; A(f, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 0, sc.d, { ease: 'linear' });
    // cabecera
    const m = MODULES.find(m => m.id === s.m) || {};
    const chip = this.$('.chip'); chip.innerHTML = `<span style="background:${col(m.c)}"></span>${esc(m.short || m.name || '')} · #${s.num}`;
    const ttl = this.$('.ttl'); ttl.innerHTML = md(s.title); ttl.style.fontSize = (s.title.length > 34 ? 60 : s.title.length > 24 ? 70 : 80) + 'px';
    if (i === 0) { A(chip, FX.down, 0, .5); A(ttl, FX.up, .1, .6); }
    const sct = this.$('.scenet'); sct.innerHTML = sc.t ? md(sc.t) : ''; if (sc.t) A(sct, FX.fade, 0, .4);
    // visual
    const viz = this.$('.viz'); viz.innerHTML = '';
    let v = sc.v; if (v && v.type === 'outro') v = { type: 'outro' };
    if (v) {
      const vh = sc.t ? VH - 40 : VH;
      v._d = sc.d; (v.parts || []).forEach(p => p._d = sc.d);
      const el = v.type === 'outro' ? this.outro() : R[v.type](v, vh);
      if (sc.t) el.style.marginTop = '40px';
      viz.appendChild(el);
      auto(el);
      if (el._post) el._post(); el.querySelectorAll('.tblw').forEach(t => t._post && t._post());
      // paquetes
      el.querySelectorAll('.pkt').forEach(p => {
        const kf = JSON.parse(p.dataset.kf); A(p, kf, +p.dataset.at, +p.dataset.dur, { ease: 'ease-in-out' });
        const pin = p.firstElementChild; const keep = pin.dataset.keep === '1';
        A(pin, keep ? [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)', offset: .1 }, { opacity: 1, transform: 'scale(1)' }]
          : [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)', offset: .1 }, { opacity: 1, transform: 'scale(1)', offset: .9 }, { opacity: 0, transform: 'scale(.6)' }], +pin.dataset.at, +pin.dataset.dur, { ease: 'linear' });
      });
      el.querySelectorAll('[data-a="ring"]').forEach(r => { });
    }
    // subtítulos
    const cap = this.$('.cap'); cap.innerHTML = '';
    let caps = sc.c || []; if (typeof caps === 'string') caps = [[0, caps]];
    caps.forEach((c, j) => {
      const [t, txt] = c; const end = j < caps.length - 1 ? caps[j + 1][0] : sc.d + 1;
      const e = h('div', 'cl', '<span>' + md(txt) + '</span>'); cap.appendChild(e);
      const dur = end - t; const fi = Math.min(.3, dur / 4) / dur;
      A(e, j < caps.length - 1 ? [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'translateY(0)', offset: fi }, { opacity: 1, transform: 'translateY(0)', offset: 1 - fi * .6 }, { opacity: 0, transform: 'translateY(-20px)' }]
        : [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'translateY(0)', offset: Math.min(.99, fi) }, { opacity: 1, transform: 'translateY(0)' }], t, dur, { ease: 'linear' });
    });
    this.anims = st.getAnimations({ subtree: true });
    // anillos: animación especial
  }
  outro() {
    const d = h('div', 'big outro'); d.style.height = VH + 'px';
    d.innerHTML = `<div class="bigic an" data-t=".05"><svg viewBox="-80 -80 160 160" width="230" height="230">${icon('internet', 1)}</svg></div>
      <div class="bigt an" data-t=".2" data-a="zoom" style="font-size:84px">¡Ya lo sabes!</div>
      ${this.o.nextTitle ? `<div class="bigs an" data-t=".7" data-a="up">Siguiente short:</div><div class="nextt an" data-t="1" data-a="pop">${md(this.o.nextTitle)}</div>` : `<div class="bigs an" data-t=".7" data-a="up">Guárdalo y compártelo con quien esté aprendiendo redes</div>`}`;
    return d;
  }
  seek(t) {
    t = Math.max(0, Math.min(this.total - .001, t)); this.t = t;
    const i = this.sceneAt(t); if (i !== this.cur) this.build(i);
    const lt = this.toAuthor(i, t - this.starts[i]) * 1000; for (const a of this.anims) a.currentTime = lt;
    if (this.onTime) this.onTime(t);
  }
  play() { if (this.playing) return; this.playing = true; if (this.t >= this.total - .05) this.t = 0; let last = performance.now();
    const loop = now => { if (!this.playing) return; const dt = (now - last) / 1000 * (this.rate || 1); last = now; let nt = this.t + dt;
      if (nt >= this.total) { this.seek(this.total - .001); this.playing = false; this.onEnd && this.onEnd(); return; }
      this.seek(nt); requestAnimationFrame(loop); };
    requestAnimationFrame(loop); }
  pause() { this.playing = false; }
}
/* anillo de resaltado */
FX.ring = [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }];
const _fx = fx;
