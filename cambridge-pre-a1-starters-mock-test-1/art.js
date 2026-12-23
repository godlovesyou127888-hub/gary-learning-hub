/* Gary Learning Hub · Pre A1 Starters Test 1 — original illustrations drawn in SVG.
   Every function returns an SVG fragment string. Scenes are composed in data.js / app.js. */
(function () {
"use strict";
const SK = "#f6cfa8", OUT = "#3b3b3b";
const g = (x, y, s, inner, extra) => `<g transform="translate(${x} ${y}) scale(${s || 1})"${extra || ""}>${inner}</g>`;
const ln = (x1, y1, x2, y2, c, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

/* ---------- people ----------
   o: {x, y (feet), s, skin, hair, hs: short|long|pony|bun|bald, shirt, bottom: trousers|skirt|shorts|dress, bc, armL, armR: down|up|out|fwd|hold,
       glasses, hat, sit, mood: happy|sad} ; arm end points in local units are in HAND below. */
const HAND = { down: [22, -46], up: [26, -120], out: [44, -72], fwd: [34, -58], hold: [30, -66] };
function person(o) {
  const skin = o.skin || SK, hair = o.hair || "#4a2c14", shirt = o.shirt || "#3b82f6", bc = o.bc || "#334155";
  let s = "";
  const armL = HAND[o.armL || "down"], armR = HAND[o.armR || "down"];
  // legs
  if (o.sit) {
    s += `<rect x="-14" y="-46" width="40" height="12" rx="5" fill="${bc}"/><rect x="18" y="-38" width="10" height="34" rx="4" fill="${o.bottom === "skirt" || o.bottom === "dress" ? skin : bc}"/><ellipse cx="27" cy="-3" rx="9" ry="4" fill="#333"/>`;
  } else if (o.bottom === "skirt" || o.bottom === "dress") {
    s += `<rect x="-12" y="-30" width="9" height="28" rx="3" fill="${skin}"/><rect x="3" y="-30" width="9" height="28" rx="3" fill="${skin}"/><path d="M-15 -50 L15 -50 L22 -24 L-22 -24 Z" fill="${o.bottom === "dress" ? shirt : bc}"/>`;
    s += `<ellipse cx="-9" cy="-2" rx="8" ry="4" fill="#333"/><ellipse cx="9" cy="-2" rx="8" ry="4" fill="#333"/>`;
  } else if (o.bottom === "shorts") {
    s += `<rect x="-13" y="-30" width="10" height="28" rx="3" fill="${skin}"/><rect x="3" y="-30" width="10" height="28" rx="3" fill="${skin}"/><rect x="-15" y="-46" width="30" height="20" rx="4" fill="${bc}"/>`;
    s += `<ellipse cx="-9" cy="-2" rx="8" ry="4" fill="#333"/><ellipse cx="9" cy="-2" rx="8" ry="4" fill="#333"/>`;
  } else {
    s += `<rect x="-14" y="-46" width="12" height="44" rx="4" fill="${bc}"/><rect x="2" y="-46" width="12" height="44" rx="4" fill="${bc}"/>`;
    s += `<ellipse cx="-9" cy="-2" rx="8" ry="4" fill="#333"/><ellipse cx="9" cy="-2" rx="8" ry="4" fill="#333"/>`;
  }
  // arms (behind body ends drawn after for hands)
  s += ln(-14, -78, -armL[0], armL[1], o.bottom === "dress" ? skin : shirt, 9) + ln(14, -78, armR[0], armR[1], o.bottom === "dress" ? skin : shirt, 9);
  s += `<circle cx="${-armL[0]}" cy="${armL[1]}" r="5" fill="${skin}"/><circle cx="${armR[0]}" cy="${armR[1]}" r="5" fill="${skin}"/>`;
  // body
  s += `<rect x="-16" y="-84" width="32" height="${o.bottom === "dress" ? 36 : 40}" rx="9" fill="${shirt}"/>`;
  // neck + head
  s += `<rect x="-4" y="-90" width="8" height="8" fill="${skin}"/><circle cx="0" cy="-104" r="17" fill="${skin}"/>`;
  // hair
  const hs = o.hs || "short";
  if (hs === "long") s += `<path d="M-18 -104 Q-20 -126 0 -124 Q20 -126 18 -104 L20 -78 L12 -78 L13 -104 Q0 -114 -13 -104 L-12 -78 L-20 -78 Z" fill="${hair}"/>`;
  else if (hs === "pony") s += `<path d="M-17 -104 Q-18 -124 0 -123 Q18 -124 17 -104 Q8 -114 -17 -104 Z" fill="${hair}"/><ellipse cx="22" cy="-108" rx="7" ry="12" fill="${hair}"/>`;
  else if (hs === "bun") s += `<path d="M-17 -104 Q-18 -124 0 -123 Q18 -124 17 -104 Q0 -114 -17 -104 Z" fill="${hair}"/><circle cx="0" cy="-125" r="8" fill="${hair}"/>`;
  else if (hs !== "bald") s += `<path d="M-17 -102 Q-19 -125 0 -123 Q19 -125 17 -102 Q12 -112 0 -112 Q-12 -112 -17 -102 Z" fill="${hair}"/>`;
  if (o.hat) s += `<path d="M-19 -114 Q0 -138 19 -114 Z" fill="${o.hat}"/><rect x="-24" y="-116" width="48" height="5" rx="2" fill="${o.hat}"/>`;
  // face
  s += `<circle cx="-6" cy="-104" r="2" fill="#222"/><circle cx="6" cy="-104" r="2" fill="#222"/>`;
  s += o.mood === "sad" ? `<path d="M-6 -93 Q0 -98 6 -93" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>` : `<path d="M-6 -96 Q0 -90 6 -96" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if (o.glasses) s += `<circle cx="-6" cy="-104" r="5.5" fill="none" stroke="#222" stroke-width="1.6"/><circle cx="6" cy="-104" r="5.5" fill="none" stroke="#222" stroke-width="1.6"/>${ln(-0.5, -104, 0.5, -104, "#222", 1.6)}`;
  return g(o.x, o.y, o.s || 1, s, o.flip ? "" : "");
}
// world coordinates of a person's hand ("L" or "R")
function handAt(o, side) { const a = HAND[side === "L" ? (o.armL || "down") : (o.armR || "down")], s = o.s || 1; return [o.x + (side === "L" ? -a[0] : a[0]) * s, o.y + a[1] * s]; }

/* ---------- nature & places ---------- */
const tree = (x, y, s) => g(x, y, s, `<rect x="-9" y="-70" width="18" height="70" rx="4" fill="#8b5a2b"/><circle cx="0" cy="-100" r="40" fill="#4caf50"/><circle cx="-30" cy="-80" r="26" fill="#43a047"/><circle cx="30" cy="-82" r="26" fill="#43a047"/><circle cx="0" cy="-128" r="24" fill="#5cbf60"/>`);
const sun = (x, y, s) => g(x, y, s, `${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="-30" x2="0" y2="-42" stroke="#f5b400" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/>`).join("")}<circle r="24" fill="#ffd21f"/>`);
const cloud = (x, y, s) => g(x, y, s, `<ellipse cx="0" cy="0" rx="34" ry="16" fill="#fff"/><circle cx="-12" cy="-10" r="14" fill="#fff"/><circle cx="10" cy="-14" r="17" fill="#fff"/>`);
const flower = (x, y, s, c) => g(x, y, s, `${ln(0, 0, 0, -26, "#3c9a3c", 3)}${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-36" rx="5" ry="8" fill="${c || "#ff6fa8"}" transform="rotate(${a} 0 -28)"/>`).join("")}<circle cx="0" cy="-28" r="4.5" fill="#ffd21f"/>`);
const bird = (x, y, s, c) => g(x, y, s, `<path d="M-14 0 Q-7 -10 0 0 Q7 -10 14 0" stroke="${c || "#333"}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
const bench = (x, y, s) => g(x, y, s, `<rect x="-60" y="-40" width="120" height="10" rx="3" fill="#a0672f"/><rect x="-60" y="-62" width="120" height="9" rx="3" fill="#a0672f"/><rect x="-52" y="-30" width="7" height="30" fill="#6b4420"/><rect x="45" y="-30" width="7" height="30" fill="#6b4420"/>`);
const table = (x, y, s, c) => g(x, y, s, `<rect x="-55" y="-52" width="110" height="10" rx="3" fill="${c || "#b9773a"}"/><rect x="-48" y="-42" width="8" height="42" fill="#7d4c20"/><rect x="40" y="-42" width="8" height="42" fill="#7d4c20"/>`);
const chair = (x, y, s, c) => g(x, y, s, `<rect x="-20" y="-80" width="7" height="80" fill="${c || "#7d4c20"}"/><rect x="-20" y="-40" width="40" height="8" fill="${c || "#7d4c20"}"/><rect x="13" y="-32" width="7" height="32" fill="${c || "#7d4c20"}"/><rect x="-20" y="-80" width="7" height="30" fill="${c || "#7d4c20"}"/>`);
const box = (x, y, s) => g(x, y, s, `<rect x="-30" y="-40" width="60" height="40" fill="#d9a066" stroke="#9c6b3a" stroke-width="2"/><path d="M-30 -40 L-42 -54 L-6 -54 L0 -40 Z" fill="#e8b47c" stroke="#9c6b3a" stroke-width="2"/><path d="M30 -40 L42 -54 L6 -54 L0 -40 Z" fill="#e8b47c" stroke="#9c6b3a" stroke-width="2"/>`);
const mat = (x, y, s) => g(x, y, s, `<ellipse cx="0" cy="0" rx="60" ry="12" fill="#c99ce0"/><ellipse cx="0" cy="0" rx="44" ry="7" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`);
/* ball: id + data attrs let the colouring game find it */
const ball = (x, y, r, fill, attrs) => `<g ${attrs || ""}><circle cx="${x}" cy="${y}" r="${r}" fill="${fill || "#fff"}" stroke="${OUT}" stroke-width="2.5"/><path d="M${x - r} ${y} Q${x} ${y - r * 0.55} ${x + r} ${y}" stroke="${OUT}" stroke-width="1.6" fill="none"/><path d="M${x} ${y - r} Q${x + r * 0.5} ${y} ${x} ${y + r}" stroke="${OUT}" stroke-width="1.6" fill="none"/></g>`;
const kite = (x, y, s, c) => g(x, y, s, `<path d="M0 -40 L26 0 L0 40 L-26 0 Z" fill="${c || "#e53935"}" stroke="${OUT}" stroke-width="2"/>${ln(0, -40, 0, 40, OUT, 1.5)}${ln(-26, 0, 26, 0, OUT, 1.5)}<path d="M0 40 Q10 55 0 68 Q-10 80 2 92" stroke="${OUT}" stroke-width="2" fill="none"/><path d="M-4 58 L4 62 L-4 66 Z" fill="#ffd21f"/><path d="M-3 80 L5 84 L-3 88 Z" fill="#1e88e5"/>`);
const balloon = (x, y, s, c) => g(x, y, s, `<ellipse cx="0" cy="-20" rx="16" ry="20" fill="${c || "#ec407a"}"/><path d="M-3 0 L3 0 L0 -3 Z" fill="${c || "#ec407a"}"/><path d="M0 0 Q6 15 0 30 Q-5 42 0 52" stroke="#555" stroke-width="1.5" fill="none"/>`);
const book = (x, y, s, c) => g(x, y, s, `<path d="M0 -6 Q-16 -14 -32 -10 L-32 14 Q-16 10 0 18 Q16 10 32 14 L32 -10 Q16 -14 0 -6 Z" fill="#fff" stroke="${c || "#1e88e5"}" stroke-width="4"/>${ln(0, -6, 0, 18, c || "#1e88e5", 2)}`);
const iceCream = (x, y, s) => g(x, y, s, `<path d="M-10 -12 L10 -12 L0 18 Z" fill="#d9a066" stroke="#9c6b3a" stroke-width="1.5"/><circle cx="0" cy="-18" r="11" fill="#7b4a2a"/>`);
const bike = (x, y, s, c) => g(x, y, s, `<circle cx="-30" cy="-18" r="18" fill="none" stroke="${OUT}" stroke-width="4"/><circle cx="30" cy="-18" r="18" fill="none" stroke="${OUT}" stroke-width="4"/><path d="M-30 -18 L-6 -50 L22 -50 L30 -18 M-6 -50 L4 -18 L-30 -18 M4 -18 L22 -50" stroke="${c || "#e53935"}" stroke-width="5" fill="none" stroke-linejoin="round"/>${ln(22, -50, 18, -62, OUT, 4)}${ln(10, -64, 26, -62, OUT, 4)}<rect x="-14" y="-56" width="16" height="5" rx="2" fill="${OUT}"/>`);
const water = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7ec8f0"/>${[0, 1, 2, 3].map(i => `<path d="M${x + 20 + i * w / 4} ${y + 20 + (i % 2) * 22} q10 -8 20 0 q10 8 20 0" stroke="#fff" stroke-width="2.5" fill="none"/>`).join("")}`;

/* ---------- animals ---------- */
const dog = (x, y, s, c) => g(x, y, s, `<rect x="-26" y="-44" width="9" height="40" rx="4" fill="${c || "#b07a45"}"/><rect x="12" y="-44" width="9" height="40" rx="4" fill="${c || "#b07a45"}"/><ellipse cx="0" cy="-46" rx="32" ry="17" fill="${c || "#b07a45"}"/><path d="M-30 -52 Q-48 -64 -44 -78" stroke="${c || "#b07a45"}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="34" cy="-64" r="17" fill="${c || "#b07a45"}"/><ellipse cx="26" cy="-64" rx="7" ry="14" fill="#6b4420"/><ellipse cx="49" cy="-60" rx="7" ry="5" fill="${c || "#b07a45"}"/><circle cx="55" cy="-61" r="3.5" fill="#222"/><circle cx="39" cy="-68" r="2.5" fill="#222"/>`);
const cat = (x, y, s, c) => g(x, y, s, `<ellipse cx="0" cy="-22" rx="26" ry="18" fill="${c || "#f29e38"}"/><path d="M24 -26 Q44 -30 38 -56" stroke="${c || "#f29e38"}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-24" cy="-42" r="16" fill="${c || "#f29e38"}"/><path d="M-38 -50 L-36 -66 L-26 -56 Z M-10 -50 L-12 -66 L-22 -56 Z" fill="${c || "#f29e38"}"/><circle cx="-30" cy="-44" r="2.3" fill="#222"/><circle cx="-18" cy="-44" r="2.3" fill="#222"/><path d="M-27 -37 Q-24 -34 -21 -37" stroke="#222" stroke-width="1.5" fill="none"/>${ln(-40, -38, -50, -40, "#555", 1)}${ln(-8, -38, 2, -40, "#555", 1)}`);
const fish = (x, y, s, c) => g(x, y, s, `<ellipse cx="0" cy="0" rx="26" ry="15" fill="${c || "#ff8a3d"}"/><path d="M22 0 L44 -16 L44 16 Z" fill="${c || "#ff8a3d"}"/><circle cx="-14" cy="-4" r="3" fill="#222"/><path d="M-4 -8 Q2 0 -4 8" stroke="#fff" stroke-width="2" fill="none"/>`);
const frog = (x, y, s) => g(x, y, s, `<ellipse cx="0" cy="-18" rx="30" ry="20" fill="#5cb85c"/><circle cx="-14" cy="-38" r="10" fill="#5cb85c"/><circle cx="14" cy="-38" r="10" fill="#5cb85c"/><circle cx="-14" cy="-39" r="5" fill="#fff"/><circle cx="14" cy="-39" r="5" fill="#fff"/><circle cx="-14" cy="-39" r="2.5" fill="#222"/><circle cx="14" cy="-39" r="2.5" fill="#222"/><path d="M-14 -16 Q0 -6 14 -16" stroke="#2e6b2e" stroke-width="2.5" fill="none"/><ellipse cx="-30" cy="-2" rx="12" ry="5" fill="#4a9e4a"/><ellipse cx="30" cy="-2" rx="12" ry="5" fill="#4a9e4a"/>`);
const duck = (x, y, s) => g(x, y, s, `<ellipse cx="0" cy="-18" rx="30" ry="18" fill="#ffd21f"/><path d="M24 -24 L40 -34 L30 -14 Z" fill="#ffd21f"/><circle cx="-22" cy="-44" r="15" fill="#ffd21f"/><path d="M-36 -46 L-54 -42 L-36 -38 Z" fill="#ff8a00"/><circle cx="-26" cy="-48" r="2.5" fill="#222"/><path d="M-6 -22 Q6 -30 16 -18" stroke="#e6b800" stroke-width="3" fill="none"/>`);
const snake = (x, y, s) => g(x, y, s, `<path d="M-50 -10 Q-35 -40 -15 -12 Q5 16 25 -12 Q38 -30 50 -20" stroke="#7cb342" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="52" cy="-22" r="10" fill="#7cb342"/><circle cx="55" cy="-25" r="2.2" fill="#222"/><path d="M61 -20 L70 -18 M68 -18 L72 -21 M68 -18 L72 -15" stroke="#e53935" stroke-width="2" stroke-linecap="round"/>${[-36, -4, 30].map(px => `<circle cx="${px}" cy="${px === -4 ? 6 : -22}" r="3" fill="#558b2f"/>`).join("")}`);
const mouse = (x, y, s) => g(x, y, s, `<path d="M26 -8 Q50 -4 52 -24" stroke="#c9a0a0" stroke-width="3" fill="none"/><ellipse cx="0" cy="-16" rx="28" ry="16" fill="#9e9e9e"/><circle cx="-24" cy="-36" r="9" fill="#9e9e9e"/><circle cx="-24" cy="-36" r="5" fill="#f4b6c2"/><path d="M-22 -24 L-44 -16 L-22 -8 Z" fill="#9e9e9e"/><circle cx="-44" cy="-16" r="3" fill="#f06292"/><circle cx="-30" cy="-18" r="2.4" fill="#222"/>`);
const spider = (x, y, s) => g(x, y, s, `${[-1, 1].map(d => [-30, -10, 10, 30].map(a => `<path d="M0 -20 Q${d * 26} ${-36 + a * 0.6} ${d * 40} ${-14 + a * 0.7}" stroke="#222" stroke-width="3.5" fill="none"/>`).join("")).join("")}<ellipse cx="0" cy="-18" rx="16" ry="18" fill="#333"/><circle cx="0" cy="-40" r="10" fill="#333"/><circle cx="-4" cy="-42" r="2.5" fill="#fff"/><circle cx="4" cy="-42" r="2.5" fill="#fff"/>`);
const elephant = (x, y, s) => g(x, y, s, `<rect x="-34" y="-36" width="14" height="36" rx="5" fill="#9aa5b1"/><rect x="18" y="-36" width="14" height="36" rx="5" fill="#9aa5b1"/><ellipse cx="0" cy="-48" rx="42" ry="28" fill="#9aa5b1"/><circle cx="-42" cy="-62" r="22" fill="#9aa5b1"/><ellipse cx="-30" cy="-62" rx="14" ry="20" fill="#b9c2cc"/><path d="M-58 -58 Q-70 -30 -58 -14" stroke="#9aa5b1" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="-48" cy="-68" r="2.8" fill="#222"/>`);
const giraffe = (x, y, s) => g(x, y, s, `<rect x="-26" y="-36" width="9" height="36" fill="#f3c04c"/><rect x="16" y="-36" width="9" height="36" fill="#f3c04c"/><ellipse cx="0" cy="-44" rx="32" ry="16" fill="#f3c04c"/><path d="M-22 -50 L-34 -116 L-22 -118 L-10 -52 Z" fill="#f3c04c"/><ellipse cx="-38" cy="-120" rx="16" ry="10" fill="#f3c04c"/>${ln(-34, -130, -36, -140, "#9c6b3a", 3)}${ln(-26, -128, -24, -138, "#9c6b3a", 3)}<circle cx="-40" cy="-123" r="2.5" fill="#222"/>${[[-8, -46], [10, -40], [-24, -80], [-28, -100], [14, -50]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#c47f2a"/>`).join("")}`);
const monkey = (x, y, s) => g(x, y, s, `<path d="M18 -20 Q46 -18 40 -46 Q36 -60 48 -62" stroke="#8b5a2b" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-26" rx="20" ry="24" fill="#8b5a2b"/><circle cx="-24" cy="-62" r="8" fill="#8b5a2b"/><circle cx="24" cy="-62" r="8" fill="#8b5a2b"/><circle cx="0" cy="-62" r="22" fill="#8b5a2b"/><ellipse cx="0" cy="-58" rx="15" ry="13" fill="#e8c39e"/><circle cx="-6" cy="-64" r="2.5" fill="#222"/><circle cx="6" cy="-64" r="2.5" fill="#222"/><path d="M-6 -54 Q0 -50 6 -54" stroke="#222" stroke-width="1.8" fill="none"/>`);

/* ---------- food & things ---------- */
const apple = (x, y, s, c) => g(x, y, s, `<path d="M0 -22 Q-26 -32 -26 -4 Q-24 22 0 18 Q24 22 26 -4 Q26 -32 0 -22 Z" fill="${c || "#e53935"}"/>${ln(0, -22, 3, -34, "#6b4420", 3)}<ellipse cx="10" cy="-30" rx="8" ry="4" fill="#43a047" transform="rotate(-25 10 -30)"/>`);
const banana = (x, y, s, r) => g(x, y, s, `<path d="M-26 -10 Q0 26 30 -14 Q4 8 -26 -10 Z" fill="#ffd21f" stroke="#c9a400" stroke-width="2" transform="rotate(${r || 0})"/>`);
const bananas = (x, y, s) => g(x, y, s, banana(0, 0, 1, -20) + banana(2, 4, 1, 0) + banana(4, 8, 1, 20) + `<rect x="-34" y="-24" width="8" height="10" rx="2" fill="#6b4420" transform="rotate(-30 -30 -19)"/>`);
const cake = (x, y, s) => g(x, y, s, `<rect x="-30" y="-30" width="60" height="30" rx="4" fill="#f8bbd0"/><path d="M-30 -30 Q-24 -20 -18 -30 Q-12 -20 -6 -30 Q0 -20 6 -30 Q12 -20 18 -30 Q24 -20 30 -30" fill="#fff"/><rect x="-3" y="-48" width="6" height="18" fill="#64b5f6"/><path d="M0 -58 Q5 -52 0 -48 Q-5 -52 0 -58 Z" fill="#ff9800"/>`);
const bag = (x, y, s, c, deco) => g(x, y, s, `<path d="M-14 -40 Q0 -58 14 -40" stroke="#555" stroke-width="4" fill="none"/><rect x="-28" y="-40" width="56" height="44" rx="8" fill="${c || "#ec407a"}" stroke="${OUT}" stroke-width="2"/>${deco || ""}`);
const guitar = (x, y, s) => g(x, y, s, `<rect x="-4" y="-80" width="8" height="54" fill="#6b4420"/><rect x="-7" y="-90" width="14" height="12" rx="2" fill="#4a2c14"/><circle cx="0" cy="-20" r="20" fill="#e0913c"/><circle cx="0" cy="-36" r="15" fill="#e0913c"/><circle cx="0" cy="-24" r="6" fill="#4a2c14"/>`);
const sock = (x, y, s, c, r) => g(x, y, s, `<path d="M-8 -40 L8 -40 L8 -10 Q8 2 -6 4 L-22 4 Q-30 -4 -20 -10 L-8 -14 Z" fill="${c || "#29b6f6"}" stroke="${OUT}" stroke-width="2" transform="rotate(${r || 0})"/><rect x="-8" y="-44" width="16" height="8" fill="#fff" stroke="${OUT}" stroke-width="2" transform="rotate(${r || 0})"/>`);
const socks = (x, y, s) => g(x, y, s, sock(-12, 4, 1, "#29b6f6", -8) + sock(16, 8, 1, "#29b6f6", 8));
const shoe = (x, y, s, c) => g(x, y, s, `<path d="M-30 0 L-30 -16 Q-30 -24 -20 -24 L-6 -24 Q4 -10 26 -8 Q34 -6 34 0 Z" fill="${c || "#8d6e63"}" stroke="${OUT}" stroke-width="2"/><rect x="-30" y="-3" width="64" height="5" fill="#333"/>`);
const boat = (x, y, s, c) => g(x, y, s, `<path d="M-50 -16 L50 -16 L36 8 L-36 8 Z" fill="${c || "#e53935"}" stroke="${OUT}" stroke-width="2"/>`);
const sailboat = (x, y, s, c) => g(x, y, s, boat(0, 0, 1, c) + `${ln(0, -16, 0, -80, "#6b4420", 4)}<path d="M4 -78 L40 -24 L4 -24 Z" fill="#fff" stroke="${OUT}" stroke-width="1.5"/>`);
const hand = (x, y, s) => g(x, y, s, `<path d="M-16 20 L-16 -6 Q-16 -12 -11 -12 L-11 -30 Q-11 -36 -6 -36 Q-1 -36 -1 -30 L-1 -36 Q-1 -42 4 -42 Q9 -42 9 -36 L9 -30 Q9 -36 14 -36 Q19 -36 19 -30 L19 0 Q22 -8 27 -6 Q31 -3 27 4 L16 24 Z" fill="${SK}" stroke="#c4946a" stroke-width="2"/>`);
const tailPic = (x, y, s) => g(x, y, s, `<ellipse cx="-30" cy="0" rx="18" ry="22" fill="#8b5a2b"/><path d="M-14 6 Q20 30 26 0 Q30 -26 10 -24 Q-2 -22 4 -12" stroke="#8b5a2b" stroke-width="8" fill="none" stroke-linecap="round"/>`);
const friends = (x, y, s) => g(x, y, s, person({ x: -24, y: 0, s: 0.7, shirt: "#ef5350", armR: "out", hs: "long", bottom: "skirt", bc: "#5c6bc0" }) + person({ x: 24, y: 0, s: 0.7, shirt: "#26a69a", armL: "out", hair: "#222" }));
const zoo = (x, y, s) => g(x, y, s, `<rect x="-46" y="-56" width="92" height="56" fill="#fff8e1" stroke="#6b4420" stroke-width="3"/>${[-30, -10, 10, 30].map(px => ln(px, -56, px, 0, "#6b4420", 3)).join("")}<rect x="-30" y="-82" width="60" height="22" rx="4" fill="#43a047"/><text x="0" y="-66" font-size="16" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">ZOO</text>`);
const clock = (x, y, s) => g(x, y, s, `<circle r="22" fill="#fff" stroke="${OUT}" stroke-width="3"/>${ln(0, 0, 0, -14, OUT, 3)}${ln(0, 0, 10, 4, OUT, 3)}`);
const window_ = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#bfe6ff" stroke="#fff" stroke-width="6"/>${ln(x + w / 2, y, x + w / 2, y + h, "#fff", 5)}${ln(x, y + h / 2, x + w, y + h / 2, "#fff", 5)}`;
const sofa = (x, y, s, c) => g(x, y, s, `<rect x="-80" y="-70" width="160" height="40" rx="12" fill="${c || "#5c6bc0"}"/><rect x="-80" y="-40" width="160" height="30" rx="6" fill="${c || "#5c6bc0"}" opacity=".9"/><rect x="-92" y="-56" width="22" height="50" rx="8" fill="${c || "#5c6bc0"}"/><rect x="70" y="-56" width="22" height="50" rx="8" fill="${c || "#5c6bc0"}"/><rect x="-80" y="-10" width="8" height="10" fill="#4a2c14"/><rect x="72" y="-10" width="8" height="10" fill="#4a2c14"/>`);
const tv = (x, y, s) => g(x, y, s, `<rect x="-44" y="-62" width="88" height="56" rx="5" fill="#263238"/><rect x="-38" y="-56" width="76" height="44" fill="#4fc3f7"/><path d="M-30 -20 L-12 -40 L4 -26 L14 -34 L32 -18 Z" fill="#81c784"/><rect x="-6" y="-6" width="12" height="6" fill="#263238"/>`);
const bed = (x, y, s, c) => g(x, y, s, `<rect x="-70" y="-40" width="140" height="26" rx="6" fill="${c || "#90caf9"}"/><rect x="-74" y="-70" width="10" height="70" rx="3" fill="#8b5a2b"/><rect x="64" y="-50" width="10" height="50" rx="3" fill="#8b5a2b"/><rect x="-62" y="-52" width="34" height="14" rx="6" fill="#fff"/>`);
const shelf = (x, y, s) => g(x, y, s, `<rect x="-60" y="-4" width="120" height="8" fill="#8b5a2b"/>${[["#e53935", -50], ["#43a047", -36], ["#1e88e5", -22], ["#fbc02d", -8]].map(b => `<rect x="${b[1]}" y="-38" width="12" height="34" fill="${b[0]}"/>`).join("")}`);
const pencil = (x, y, s) => g(x, y, s, `<rect x="-4" y="-40" width="8" height="34" fill="#fbc02d"/><path d="M-4 -6 L4 -6 L0 6 Z" fill="#f1d3a2"/><rect x="-4" y="-46" width="8" height="6" fill="#f48fb1"/>`);
const car = (x, y, s, c) => g(x, y, s, `<path d="M-48 -14 L-48 -30 L-26 -32 L-14 -50 L20 -50 L34 -32 L48 -28 L48 -14 Z" fill="${c || "#1e88e5"}"/><rect x="-10" y="-46" width="13" height="13" fill="#bfe6ff"/><rect x="7" y="-46" width="13" height="13" fill="#bfe6ff"/><circle cx="-28" cy="-12" r="11" fill="#333"/><circle cx="28" cy="-12" r="11" fill="#333"/>`);
const swimmer = (x, y, s, shirt) => g(x, y, s, `<circle cx="-30" cy="-12" r="14" fill="${SK}"/><path d="M-44 -16 Q-30 -32 -16 -16 Z" fill="#4a2c14"/><circle cx="-34" cy="-12" r="1.8" fill="#222"/><circle cx="-26" cy="-12" r="1.8" fill="#222"/>${ln(-16, -4, 20, -24, SK, 8)}${ln(-44, -4, -64, -26, SK, 8)}`);

const A = window.ART = { person, handAt, tree, sun, cloud, flower, bird, bench, table, chair, box, mat, ball, kite, balloon, book, iceCream, bike, water, dog, cat, fish, frog, duck, snake, mouse, spider, elephant, giraffe, monkey, apple, banana, bananas, cake, bag, guitar, socks, shoe, boat, sailboat, hand, tailPic, friends, zoo, clock, window_, sofa, tv, bed, shelf, pencil, car, swimmer };

/* small card picture: vb 0 0 120 100, content centred at (60, 80) baseline */
A.card = (inner, label) => `<svg viewBox="0 0 120 100" role="img" aria-label="${label || ""}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

/* ======================= scenes ======================= */
/* Listening Part 1: the park (people the child joins with names) */
A.park = function () {
  const P = {
    ben: { x: 120, y: 470, s: 0.8, shirt: "#1e88e5", bottom: "shorts", bc: "#455a64", hair: "#6d4c41", armL: "out", armR: "down" },
    anna: { x: 240, y: 330, s: 0.8, shirt: "#fdd835", bottom: "trousers", bc: "#3949ab", hs: "pony", hair: "#3e2723", armR: "up" },
    tom: { x: 560, y: 300, s: 1, shirt: "#8e24aa", bottom: "trousers", bc: "#37474f", glasses: true, hair: "#212121", sit: true, armL: "fwd", armR: "fwd" },
    lucy: { x: 430, y: 486, s: 0.8, shirt: "#e91e63", bottom: "dress", hs: "long", hair: "#5d4037", sit: true, armR: "hold" },
    girl: { x: 330, y: 486, s: 0.8, shirt: "#26a69a", bottom: "skirt", bc: "#00796b", hs: "bun", hair: "#212121", sit: true, armL: "up" },
    dan: { x: 690, y: 432, s: 0.8, shirt: "#43a047", bottom: "trousers", bc: "#263238", hair: "#4e342e", armL: "fwd", armR: "fwd" },
    may: { x: 840, y: 330, s: 1, shirt: "#fb8c00", bottom: "skirt", bc: "#6d4c41", hs: "long", hair: "#bf360c", armL: "down", armR: "out" }
  };
  let s = `<rect width="960" height="560" fill="#bfe8ff"/><rect y="250" width="960" height="310" fill="#9ccc65"/>`;
  s += sun(880, 60, 1) + cloud(160, 70, 1.1) + cloud(520, 50, 0.9);
  s += tree(560, 300, 1.25);
  s += `<path d="M0 520 Q300 480 960 530 L960 560 L0 560 Z" fill="#c5a572"/>`;
  s += bench(380, 486, 1.05);
  // people
  s += person(P.anna) + kite(330, 110, 0.9, "#e53935") + `<path d="M${handAt(P.anna, "R")[0]} ${handAt(P.anna, "R")[1]} Q 300 190 330 146" stroke="#555" stroke-width="1.5" fill="none"/>`;
  s += person(P.tom) + book(590, 252, 0.8, "#c62828");
  s += person(P.girl) + `${balloon(handAt(P.girl, "L")[0], handAt(P.girl, "L")[1] - 52, 1, "#ec407a")}`;
  s += person(P.lucy) + iceCream(handAt(P.lucy, "R")[0] + 2, handAt(P.lucy, "R")[1] - 6, 0.9);
  s += person(P.ben) + ball(195, 458, 13, "#fff");
  s += bike(700, 474, 1, "#e53935") + person(P.dan);
  s += person(P.may) + `${ln(handAt(P.may, "R")[0], handAt(P.may, "R")[1], 930, 296, "#d32f2f", 2.5)}` + dog(880, 330, 0.85, "#795548");
  return { svg: s, P };
};

/* Listening Part 4: seven balls in a playroom/garden */
A.balls = function () {
  let s = `<rect width="960" height="560" fill="#e3f4ff"/><rect y="340" width="960" height="220" fill="#a5d6a7"/>`;
  s += tree(140, 360, 1.3) + sun(880, 70, 0.9);
  s += table(470, 430, 1.4);
  s += chair(700, 440, 1.7, "#1565c0");
  s += box(300, 500, 1.2);
  s += mat(560, 520, 1.3);
  s += dog(820, 520, 0.9, "#b07a45");
  const boy = { x: 360, y: 400, s: 1, shirt: "#ef6c00", bottom: "trousers", bc: "#37474f", hair: "#3e2723", armL: "fwd", armR: "fwd" };
  s += person(boy);
  const B = [
    { id: "tree", x: 150, y: 200, r: 18 },
    { id: "chair", x: 706, y: 418, r: 18 },
    { id: "box", x: 300, y: 468, r: 20 },
    { id: "dog", x: 910, y: 502, r: 18 },
    { id: "boy", x: 360, y: 340, r: 20 },
    { id: "table", x: 500, y: 336, r: 20 },
    { id: "mat", x: 590, y: 506, r: 18 }
  ];
  return { svg: s, balls: B };
};

/* Reading & Writing Part 2: the beach */
A.beach = function () {
  let s = `<rect width="960" height="560" fill="#bfe8ff"/>` + water(0, 200, 960, 170) + `<rect y="360" width="960" height="200" fill="#f6dc9b"/>`;
  s += sun(840, 80, 1.1) + bird(300, 80, 1.3) + bird(380, 120, 1.1) + bird(460, 70, 1.2) + cloud(620, 70, 1);
  s += boat(600, 262, 1.4, "#e53935") + person({ x: 600, y: 240, s: 0.7, shirt: "#5e35b1", bc: "#5e35b1", hat: "#fbc02d", hair: "#333", armR: "up" }) + `${ln(624, 158, 700, 120, "#6b4420", 3)}<path d="M700 120 L700 236" stroke="#999" stroke-width="1"/>`;
  s += swimmer(260, 300, 1.4);
  s += `<rect x="690" y="510" width="170" height="16" rx="4" fill="#4dd0e1"/>` + person({ x: 760, y: 520, s: 1, shirt: "#d81b60", bottom: "skirt", bc: "#26a69a", hs: "long", hair: "#4e342e", sit: true, armL: "fwd", armR: "fwd" }) + book(790, 458, 0.9, "#1565c0");
  s += dog(420, 520, 0.9, "#fff8e1") + ball(500, 452, 14, "#42a5f5");
  s += person({ x: 160, y: 520, s: 0.85, shirt: "#43a047", bottom: "shorts", bc: "#1565c0", hair: "#212121", armL: "down", armR: "fwd" }) + iceCream(194, 462, 1);
  return s;
};

/* Reading & Writing Part 5: three-picture story — The red kite */
A.story = [
  () => `<rect width="320" height="240" fill="#bfe8ff"/><rect y="160" width="320" height="80" fill="#9ccc65"/>${tree(250, 200, 0.8)}${person({ x: 100, y: 225, s: 0.95, shirt: "#1e88e5", bc: "#37474f", hair: "#212121", armR: "up" })}${person({ x: 150, y: 225, s: 0.7, shirt: "#fdd835", bottom: "shorts", bc: "#455a64", hair: "#5d4037", armL: "up" })}${kite(150, 70, 0.7, "#e53935")}<path d="M132 141 Q128 120 150 98" stroke="#555" stroke-width="1.2" fill="none"/>${dog(60, 230, 0.5, "#795548")}`,
  () => `<rect width="320" height="240" fill="#bfe8ff"/><rect y="160" width="320" height="80" fill="#9ccc65"/>${tree(200, 225, 1.2)}${kite(230, 80, 0.55, "#e53935")}${person({ x: 80, y: 225, s: 0.7, shirt: "#fdd835", bottom: "shorts", bc: "#455a64", hair: "#5d4037", mood: "sad", armR: "up" })}${dog(130, 232, 0.5, "#795548")}`,
  () => `<rect width="320" height="240" fill="#bfe8ff"/><rect y="160" width="320" height="80" fill="#9ccc65"/>${tree(230, 225, 1.2)}${person({ x: 160, y: 225, s: 0.95, shirt: "#1e88e5", bc: "#37474f", hair: "#212121", armL: "up", armR: "down" })}${kite(122, 82, 0.5, "#e53935")}${person({ x: 70, y: 225, s: 0.7, shirt: "#fdd835", bottom: "shorts", bc: "#455a64", hair: "#5d4037", armL: "up", armR: "up" })}${dog(270, 232, 0.45, "#795548")}`
];

/* Speaking: the living room */
A.livingRoom = function () {
  let s = `<rect width="960" height="560" fill="#fff3e0"/><rect y="400" width="960" height="160" fill="#d7b48a"/>`;
  s += window_(80, 70, 220, 170) + clock(470, 90, 1.3) + shelf(720, 180, 1.4);
  s += sofa(250, 440, 1.5, "#5c6bc0");
  s += person({ x: 230, y: 420, s: 1, shirt: "#00897b", bottom: "skirt", bc: "#6d4c41", hs: "bun", hair: "#4e342e", sit: true, armL: "fwd", armR: "fwd" }) + book(262, 360, 0.8, "#e53935");
  s += tv(780, 380, 1.4) + table(780, 450, 1.3);
  s += table(520, 520, 1.1, "#a1887f");
  s += person({ x: 500, y: 520, s: 0.8, shirt: "#ffb300", bottom: "trousers", bc: "#3949ab", hs: "pony", hair: "#212121", armL: "fwd", armR: "fwd" }) + pencil(536, 466, 0.8);
  s += dog(600, 540, 0.7, "#795548");
  s += flower(120, 520, 1.2, "#ff7043") + flower(150, 528, 1, "#ab47bc") + `<rect x="100" y="512" width="70" height="40" rx="6" fill="#8d6e63"/>`;
  return s;
};
})();
