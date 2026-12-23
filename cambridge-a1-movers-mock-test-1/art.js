/* Gary's Cambridge A1 Movers Mock Test 1 — original illustrations (hand-coded SVG, no copied artwork). */
(function (root) {
"use strict";
const SKIN = "#f6c9a0", SKIN2 = "#d9a273", INK = "#3b3b4f";
const g = (x, y, s, inner, extra) => `<g transform="translate(${x},${y}) scale(${s || 1})"${extra ? " " + extra : ""}>${inner}</g>`;
const rad = d => d * Math.PI / 180;
function limb(x, y, len, deg, color, w) {
  const ex = x + Math.sin(rad(deg)) * len, ey = y + Math.cos(rad(deg)) * len;
  return { svg: `<line x1="${x}" y1="${y}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`, ex, ey };
}
/* person: feet at (0,0), about 110 units tall at s=1. o = {hair, hairColor, shirt, pants, skirt, glasses, armL, armR, legs:'stand'|'sit'|'kick'|'walk', mood, cap, skin, label} */
function person(x, y, s, o) {
  o = Object.assign({ hair: "short", hairColor: "#5a3a22", shirt: "#4f8de0", pants: "#36507a", armL: 15, armR: -15, legs: "stand", mood: "smile", skin: SKIN }, o || {});
  let h = "";
  const hipY = -40, shY = -74, headY = -90;
  // legs
  const legC = o.skirt ? o.skin : o.pants;
  if (o.legs === "sit") {
    h += `<path d="M-6 ${hipY} h22 v28" stroke="${legC}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 ${hipY} h22 v28" stroke="${legC}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else {
    const a = o.legs === "kick" ? [8, -55] : o.legs === "walk" ? [18, -18] : [6, -6];
    h += limb(-5, hipY, 38, a[0], legC, 8).svg + limb(5, hipY, 38, a[1], legC, 8).svg;
  }
  if (o.skirt) h += `<path d="M-15 ${hipY + 12} L-10 ${hipY - 6} L10 ${hipY - 6} L15 ${hipY + 12} Z" fill="${o.skirt}"/>`;
  else h += `<rect x="-11" y="${hipY - 6}" width="22" height="10" rx="3" fill="${o.pants}"/>`;
  // long hair behind
  if (o.hair === "long" || o.hair === "pony") h += o.hair === "long" ? `<rect x="-16" y="${headY - 6}" width="32" height="34" rx="12" fill="${o.hairColor}"/>` : `<ellipse cx="17" cy="${headY + 4}" rx="6" ry="12" fill="${o.hairColor}"/>`;
  // body
  h += `<path d="M-13 ${shY} Q0 ${shY - 6} 13 ${shY} L11 ${hipY} L-11 ${hipY} Z" fill="${o.shirt}"/>`;
  // arms
  const al = limb(-11, shY + 3, 32, 180 + o.armL, o.skin, 7), ar = limb(11, shY + 3, 32, 180 + o.armR, o.skin, 7);
  // arm angles: 0 = straight down; positive armL swings left/outward; use mirrored values for right
  const L = limb(-11, shY + 3, 32, -o.armL, o.skin, 7), R = limb(11, shY + 3, 32, -o.armR, o.skin, 7);
  void al; void ar;
  h += sleeve(-11, shY + 3, -o.armL, o.shirt) + sleeve(11, shY + 3, -o.armR, o.shirt);
  h += L.svg + R.svg;
  // head
  h += `<rect x="-4" y="${headY + 10}" width="8" height="8" fill="${o.skin}"/><circle cx="0" cy="${headY}" r="15" fill="${o.skin}"/>`;
  // hair on top
  const hc = o.hairColor;
  if (o.hair === "short" || o.hair === "long" || o.hair === "pony") h += `<path d="M-15 ${headY - 1} Q-15 ${headY - 17} 0 ${headY - 17} Q15 ${headY - 17} 15 ${headY - 1} Q8 ${headY - 9} -2 ${headY - 10} Q-10 ${headY - 9} -15 ${headY - 1} Z" fill="${hc}"/>`;
  if (o.hair === "curly") { for (let i = -14; i <= 14; i += 7) h += `<circle cx="${i}" cy="${headY - 12 + Math.abs(i) / 3}" r="7" fill="${hc}"/>`; h += `<circle cx="-15" cy="${headY - 2}" r="6" fill="${hc}"/><circle cx="15" cy="${headY - 2}" r="6" fill="${hc}"/>`; }
  if (o.hair === "bald") h += `<path d="M-15 ${headY + 2} q-2 -8 3 -10 M15 ${headY + 2} q2 -8 -3 -10" stroke="#ddd" stroke-width="4" fill="none"/>`;
  if (o.cap) h += `<path d="M-15 ${headY - 4} Q-15 ${headY - 19} 0 ${headY - 19} Q15 ${headY - 19} 15 ${headY - 4} Z" fill="${o.cap}"/><rect x="0" y="${headY - 7}" width="24" height="5" rx="2" fill="${o.cap}"/>`;
  // face
  h += `<circle cx="-5" cy="${headY}" r="1.8" fill="${INK}"/><circle cx="5" cy="${headY}" r="1.8" fill="${INK}"/>`;
  if (o.glasses) h += `<circle cx="-5" cy="${headY}" r="5" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="5" cy="${headY}" r="5" fill="none" stroke="${INK}" stroke-width="1.6"/><line x1="0" y1="${headY}" x2="0" y2="${headY}" stroke="${INK}"/>`;
  if (o.mood === "sad" || o.mood === "cry") h += `<path d="M-5 ${headY + 9} Q0 ${headY + 5} 5 ${headY + 9}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  else if (o.mood === "open") h += `<ellipse cx="0" cy="${headY + 8}" rx="3" ry="2.5" fill="${INK}"/>`;
  else h += `<path d="M-5 ${headY + 6} Q0 ${headY + 10} 5 ${headY + 6}" stroke="${INK}" stroke-width="1.6" fill="none"/>`;
  if (o.mood === "cry") h += `<path d="M-6 ${headY + 3} q-2 5 0 7 q2 -2 0 -7" fill="#59b6f0"/><path d="M6 ${headY + 3} q-2 5 0 7 q2 -2 0 -7" fill="#59b6f0"/>`;
  if (o.beard) h += `<path d="M-13 ${headY + 2} Q0 ${headY + 24} 13 ${headY + 2} Q0 ${headY + 12} -13 ${headY + 2}" fill="${o.beard}"/>`;
  if (o.extra) h += o.extra;
  let out = g(x, y, s, h);
  if (o.label) out += labelTag(x + 20 * s, y - 112 * s, o.label);
  return out;
}
function sleeve(x, y, deg, c) { return limb(x, y, 12, deg, c, 9).svg; }
function handPos(side, deg) { const x = side === "L" ? -11 : 11; return { x: x + Math.sin(rad(-deg)) * 32, y: -71 + Math.cos(rad(-deg)) * 32 }; }
function labelTag(x, y, t) { return `<g class="tag"><circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" font-family="Arial, sans-serif" fill="${INK}">${t}</text></g>`; }

/* ---------- objects (each drawn around its own origin) ---------- */
const O = {
  tree: (x, y, s) => g(x, y, s, `<rect x="-8" y="-60" width="16" height="60" fill="#8a5a2b"/><circle cx="0" cy="-80" r="34" fill="#5fae4f"/><circle cx="-24" cy="-62" r="20" fill="#5fae4f"/><circle cx="24" cy="-62" r="20" fill="#5fae4f"/>`),
  bush: (x, y, s) => g(x, y, s, `<circle cx="-14" cy="-12" r="14" fill="#4e9a45"/><circle cx="6" cy="-18" r="17" fill="#5fae4f"/><circle cx="22" cy="-10" r="12" fill="#4e9a45"/>`),
  bench: (x, y, s) => g(x, y, s, `<rect x="-40" y="-30" width="80" height="7" rx="2" fill="#a0672f"/><rect x="-40" y="-48" width="80" height="6" rx="2" fill="#a0672f"/><rect x="-36" y="-30" width="5" height="30" fill="#6b4520"/><rect x="31" y="-30" width="5" height="30" fill="#6b4520"/>`),
  ball: (x, y, s, c) => g(x, y, s, `<circle cx="0" cy="-9" r="9" fill="${c || "#fff"}" stroke="${INK}" stroke-width="1.5"/><path d="M-4 -12 l4 -3 l4 3 l-1.5 4 h-5 z" fill="${INK}"/>`),
  bike: (x, y, s, c) => g(x, y, s, `<circle cx="-24" cy="-14" r="14" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="-14" r="14" fill="none" stroke="${INK}" stroke-width="3"/><path d="M-24 -14 L-6 -14 L8 -36 L-10 -36 Z M8 -36 L24 -14 M-6 -14 L-10 -40 M8 -36 L6 -44" stroke="${c || "#e0453a"}" stroke-width="4" fill="none" stroke-linejoin="round"/><rect x="-16" y="-44" width="12" height="4" rx="2" fill="${INK}"/><line x1="0" y1="-45" x2="12" y2="-45" stroke="${INK}" stroke-width="3"/>`),
  dog: (x, y, s, c) => g(x, y, s, `<ellipse cx="0" cy="-22" rx="24" ry="12" fill="${c || "#a8743f"}"/><rect x="-18" y="-16" width="6" height="16" rx="2" fill="${c || "#a8743f"}"/><rect x="12" y="-16" width="6" height="16" rx="2" fill="${c || "#a8743f"}"/><circle cx="26" cy="-34" r="11" fill="${c || "#a8743f"}"/><ellipse cx="22" cy="-40" rx="5" ry="9" fill="#6b4520" transform="rotate(-20 22 -40)"/><circle cx="30" cy="-36" r="1.8" fill="${INK}"/><circle cx="37" cy="-32" r="2.5" fill="${INK}"/><path d="M-24 -24 q-10 -6 -8 -16" stroke="${c || "#a8743f"}" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  cat: (x, y, s, c) => g(x, y, s, `<ellipse cx="0" cy="-12" rx="18" ry="11" fill="${c || "#f0a040"}"/><circle cx="18" cy="-22" r="10" fill="${c || "#f0a040"}"/><path d="M11 -29 l2 -10 l5 7 Z M21 -31 l5 -9 l2 9 Z" fill="${c || "#f0a040"}"/><path d="M-18 -12 q-14 -2 -12 -16" stroke="${c || "#f0a040"}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="16" cy="-23" r="1.5" fill="${INK}"/><circle cx="22" cy="-23" r="1.5" fill="${INK}"/>`),
  sleepCat: (x, y, s, c) => g(x, y, s, `<ellipse cx="0" cy="-10" rx="22" ry="10" fill="${c || "#f0a040"}"/><circle cx="18" cy="-14" r="9" fill="${c || "#f0a040"}"/><path d="M12 -20 l2 -9 l5 6 Z M20 -22 l5 -8 l2 8 Z" fill="${c || "#f0a040"}"/><path d="M13 -14 q2 2 4 0 M19 -14 q2 2 4 0" stroke="${INK}" stroke-width="1.4" fill="none"/><text x="30" y="-28" font-size="12" font-family="Arial" fill="${INK}">z z</text>`),
  duck: (x, y, s) => g(x, y, s, `<ellipse cx="0" cy="-8" rx="13" ry="8" fill="#fff" stroke="#ccc"/><circle cx="10" cy="-18" r="6" fill="#fff" stroke="#ccc"/><path d="M15 -18 l7 2 l-7 2 Z" fill="#f39a1d"/><circle cx="11" cy="-19" r="1.2" fill="${INK}"/>`),
  lake: (x, y, s) => g(x, y, s, `<ellipse cx="0" cy="0" rx="90" ry="26" fill="#8fd0f2"/><path d="M-50 -4 q8 -5 16 0 M10 6 q8 -5 16 0" stroke="#fff" stroke-width="2" fill="none"/>`),
  kite: (x, y, s, c) => g(x, y, s, `<path d="M0 -30 L18 0 L0 26 L-18 0 Z" fill="${c || "#e0453a"}" stroke="${INK}" stroke-width="1.5"/><line x1="0" y1="-30" x2="0" y2="26" stroke="${INK}"/><line x1="-18" y1="0" x2="18" y2="0" stroke="${INK}"/><path d="M0 26 q-8 12 0 22 q8 10 0 20" stroke="${INK}" fill="none"/>`),
  icecream: (x, y, s) => g(x, y, s, `<path d="M-6 -12 L0 6 L6 -12 Z" fill="#e3b06a"/><circle cx="0" cy="-15" r="7" fill="#f7b8d2"/>`),
  book: (x, y, s, c) => g(x, y, s, `<path d="M-12 -8 L0 -5 L12 -8 L12 8 L0 11 L-12 8 Z" fill="${c || "#ffd34e"}" stroke="${INK}" stroke-width="1.2"/><line x1="0" y1="-5" x2="0" y2="11" stroke="${INK}"/>`),
  sun: (x, y, s) => g(x, y, s, `<circle r="18" fill="#ffd34e"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="${Math.cos(rad(a)) * 24}" y1="${Math.sin(rad(a)) * 24}" x2="${Math.cos(rad(a)) * 32}" y2="${Math.sin(rad(a)) * 32}" stroke="#f3b51d" stroke-width="4" stroke-linecap="round"/>`).join("")}`),
  cloud: (x, y, s, c) => g(x, y, s, `<g fill="${c || "#fff"}"><circle cx="-18" cy="0" r="14"/><circle cx="0" cy="-8" r="18"/><circle cx="18" cy="0" r="14"/><rect x="-18" y="0" width="36" height="14"/></g>`),
  rain: (x, y, s) => g(x, y, s, O.cloud(0, 0, 1, "#b9c3cf") + [-20, -6, 8, 22].map((dx, i) => `<line x1="${dx}" y1="${20 + (i % 2) * 6}" x2="${dx - 5}" y2="${32 + (i % 2) * 6}" stroke="#4aa3e0" stroke-width="3" stroke-linecap="round"/>`).join("")),
  wind: (x, y, s) => g(x, y, s, `<path d="M-30 -10 h40 q12 0 12 -10 q0 -10 -10 -8 M-30 4 h52 q12 0 12 10 q0 10 -10 8 M-24 18 h26" stroke="#7a8aa0" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  boat: (x, y, s, fill) => g(x, y, s, `<path data-fill="1" d="M-36 -14 L36 -14 L26 4 L-26 4 Z" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="2"/><line x1="0" y1="-14" x2="0" y2="-54" stroke="${INK}" stroke-width="2"/><path d="M2 -52 L28 -20 L2 -20 Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`),
  bucket: (x, y, s, fill) => g(x, y, s, `<path data-fill="1" d="M-12 -24 L12 -24 L9 0 L-9 0 Z" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="2"/><path d="M-12 -24 Q0 -40 12 -24" stroke="${INK}" stroke-width="1.5" fill="none"/>`),
  shell: (x, y, s, fill) => g(x, y, s, `<path data-fill="1" d="M-12 0 Q-14 -18 0 -20 Q14 -18 12 0 Z" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="1.8"/><path d="M0 0 L0 -18 M-6 0 L-4 -17 M6 0 L4 -17" stroke="${INK}" stroke-width="1"/>`),
  umbrella: (x, y, s, fill) => g(x, y, s, `<line x1="0" y1="-70" x2="0" y2="0" stroke="${INK}" stroke-width="3"/><path data-fill="1" d="M-46 -60 Q0 -110 46 -60 Q34 -66 23 -60 Q12 -66 0 -60 Q-12 -66 -23 -60 Q-34 -66 -46 -60 Z" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="2"/>`),
  fish: (x, y, s, fill) => g(x, y, s, `<path data-fill="1" d="M-16 0 Q0 -14 16 0 Q0 14 -16 0 Z M14 0 L26 -9 L26 9 Z" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="1.8"/><circle cx="-8" cy="-2" r="1.6" fill="${INK}"/>`),
  rock: (x, y, s) => g(x, y, s, `<path d="M-30 0 Q-28 -24 -6 -28 Q22 -30 30 0 Z" fill="#9aa1aa"/>`),
  chair: (x, y, s, c) => g(x, y, s, `<rect x="-18" y="-34" width="36" height="6" fill="${c || "#c98a4b"}"/><rect x="12" y="-70" width="6" height="40" fill="${c || "#c98a4b"}"/><rect x="-18" y="-28" width="5" height="28" fill="${c || "#a06a32"}"/><rect x="13" y="-28" width="5" height="28" fill="${c || "#a06a32"}"/>`),
  table: (x, y, s, w) => g(x, y, s, `<rect x="${-(w || 60)}" y="-50" width="${(w || 60) * 2}" height="8" rx="2" fill="#c98a4b"/><rect x="${-(w || 60) + 6}" y="-42" width="6" height="42" fill="#a06a32"/><rect x="${(w || 60) - 12}" y="-42" width="6" height="42" fill="#a06a32"/>`),
  apple: (x, y, s, c) => g(x, y, s, `<circle cx="0" cy="-8" r="8" fill="${c || "#e0453a"}"/><path d="M0 -16 q1 -5 4 -6" stroke="#6b4520" stroke-width="1.5" fill="none"/><ellipse cx="4" cy="-18" rx="3" ry="1.6" fill="#5fae4f"/>`),
  bowl: (x, y, s) => g(x, y, s, `<path d="M-22 -12 Q0 14 22 -12 Z" fill="#7cc4e8" stroke="${INK}" stroke-width="1.5"/>`),
  window: (x, y, s, weather) => g(x, y, s, `<rect x="-40" y="-36" width="80" height="72" fill="${weather === "rain" ? "#b6c6d6" : "#bfe6ff"}" stroke="#8a5a2b" stroke-width="5"/>${weather === "rain" ? [-26, -12, 2, 16, 28].map((dx, i) => `<line x1="${dx}" y1="${-26 + (i % 3) * 14}" x2="${dx - 4}" y2="${-16 + (i % 3) * 14}" stroke="#4a8fd0" stroke-width="2.5" stroke-linecap="round"/><line x1="${dx + 6}" y1="${4 + (i % 2) * 12}" x2="${dx + 2}" y2="${14 + (i % 2) * 12}" stroke="#4a8fd0" stroke-width="2.5" stroke-linecap="round"/>`).join("") : O.sun(-14, -14, 0.5)}<line x1="0" y1="-36" x2="0" y2="36" stroke="#8a5a2b" stroke-width="4"/><line x1="-40" y1="0" x2="40" y2="0" stroke="#8a5a2b" stroke-width="4"/>`),
  cake: (x, y, s) => g(x, y, s, `<rect x="-22" y="-26" width="44" height="26" rx="4" fill="#7a4a2a"/><rect x="-22" y="-28" width="44" height="7" rx="3" fill="#f7b8d2"/><rect x="-2" y="-40" width="4" height="12" fill="#59b6f0"/><path d="M0 -46 q3 3 0 6 q-3 -3 0 -6" fill="#f39a1d"/>`),
  blanket: (x, y, s) => g(x, y, s, `<path d="M-70 0 L-50 -26 L60 -26 L76 0 Z" fill="#e85a5a"/><path d="M-60 -13 L68 -13 M-30 -26 L-34 0 M10 -26 L10 0 M40 -26 L46 0" stroke="#fff" stroke-width="3"/>`),
  ladder: (x, y, s) => g(x, y, s, `<line x1="-12" y1="0" x2="-4" y2="-110" stroke="#8a5a2b" stroke-width="4"/><line x1="12" y1="0" x2="18" y2="-110" stroke="#8a5a2b" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${-11 + i * 1.3}" y1="${-12 - i * 18}" x2="${12 + i * 1.1}" y2="${-12 - i * 18}" stroke="#8a5a2b" stroke-width="3"/>`).join("")}`),
  sofa: (x, y, s, c) => g(x, y, s, `<rect x="-60" y="-50" width="120" height="30" rx="10" fill="${c || "#7b6fd6"}"/><rect x="-66" y="-30" width="132" height="22" rx="6" fill="${c || "#7b6fd6"}"/><rect x="-74" y="-44" width="16" height="36" rx="6" fill="${c || "#6a5ec4"}"/><rect x="58" y="-44" width="16" height="36" rx="6" fill="${c || "#6a5ec4"}"/><rect x="-60" y="-8" width="8" height="8" fill="${INK}"/><rect x="52" y="-8" width="8" height="8" fill="${INK}"/>`),
  shelf: (x, y, s, nBooks) => g(x, y, s, `<rect x="-50" y="-4" width="100" height="6" fill="#8a5a2b"/>${Array.from({ length: nBooks }, (_, i) => `<rect x="${-46 + i * 14}" y="-34" width="11" height="30" fill="${["#e0453a", "#4f8de0", "#5fae4f", "#f3b51d", "#7b6fd6"][i % 5]}"/>`).join("")}`),
  tv: (x, y, s) => g(x, y, s, `<rect x="-34" y="-46" width="68" height="44" rx="4" fill="#333"/><rect x="-29" y="-41" width="58" height="34" fill="#7ad0f0"/><rect x="-14" y="-2" width="28" height="4" fill="#333"/>`),
  cup: (x, y, s) => g(x, y, s, `<path d="M-7 -14 h14 l-2 14 h-10 Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="M7 -11 q6 0 5 5 q-1 4 -6 3" stroke="${INK}" stroke-width="1.5" fill="none"/>`),
  newspaper: (x, y, s) => g(x, y, s, `<rect x="-16" y="-12" width="32" height="22" fill="#f4f4f4" stroke="${INK}" stroke-width="1.2"/><path d="M-12 -6 h24 M-12 0 h24 M-12 6 h14" stroke="#999" stroke-width="2"/>`),
  easel: (x, y, s) => g(x, y, s, `<line x1="-20" y1="0" x2="-6" y2="-90" stroke="#8a5a2b" stroke-width="4"/><line x1="20" y1="0" x2="6" y2="-90" stroke="#8a5a2b" stroke-width="4"/><rect x="-26" y="-86" width="52" height="40" fill="#fff" stroke="${INK}" stroke-width="1.5"/>${O.sun(-10, -72, 0.35)}<path d="M-22 -50 q12 -14 24 -2 q8 -8 20 -4" stroke="#5fae4f" stroke-width="3" fill="none"/>`),
  house: (x, y, s, c) => g(x, y, s, `<rect x="-40" y="-60" width="80" height="60" fill="${c || "#f2d0a0"}"/><path d="M-48 -58 L0 -96 L48 -58 Z" fill="#c4553d"/><rect x="-10" y="-34" width="20" height="34" fill="#8a5a2b"/><rect x="-32" y="-48" width="16" height="16" fill="#bfe6ff"/><rect x="16" y="-48" width="16" height="16" fill="#bfe6ff"/>`),
  shop: (x, y, s, fill) => g(x, y, s, `<rect x="-60" y="-90" width="120" height="90" fill="#fbe3b5"/><rect x="-66" y="-100" width="132" height="14" fill="#e0453a"/><rect data-fill="sign" x="-44" y="-130" width="88" height="28" rx="4" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="2"/><line x1="-30" y1="-102" x2="-30" y2="-100" stroke="${INK}" stroke-width="3"/><line x1="30" y1="-102" x2="30" y2="-100" stroke="${INK}" stroke-width="3"/><rect x="-14" y="-56" width="28" height="56" fill="#8a5a2b"/><rect x="-50" y="-70" width="28" height="24" fill="#bfe6ff"/><rect x="22" y="-70" width="28" height="24" fill="#bfe6ff"/>`),
  stick: (x, y, s) => g(x, y, s, `<line x1="0" y1="0" x2="0" y2="-120" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>`),
  box: (x, y, s, c) => g(x, y, s, `<rect x="-20" y="-30" width="40" height="30" fill="${c || "#d8a96a"}" stroke="#8a5a2b" stroke-width="2"/><line x1="-20" y1="-22" x2="20" y2="-22" stroke="#8a5a2b"/>`)
};

/* ---------- small icons: 100 x 100 boxes ---------- */
const box = inner => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const kidHead = (mood, extra) => person(50, 128, 1.05, { hair: "pony", hairColor: "#7a3d18", shirt: "#e85a8a", mood: mood || "sad", armL: 15, armR: -15, extra: extra || "" });
const I = {
  // Listening Part 4
  soup: box(`<ellipse cx="50" cy="62" rx="34" ry="12" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M16 58 Q50 98 84 58 Z" fill="#fff" stroke="${INK}" stroke-width="2"/><ellipse cx="50" cy="58" rx="30" ry="8" fill="#f39a1d"/><path d="M40 40 q-6 -8 0 -16 M52 40 q-6 -8 0 -16 M64 40 q-6 -8 0 -16" stroke="#aaa" stroke-width="2" fill="none"/>`),
  sandwich: box(`<path d="M18 70 L50 24 L82 70 Z" fill="#f2d39b" stroke="#c99a50" stroke-width="3"/><path d="M22 66 L78 66" stroke="#5fae4f" stroke-width="5"/><path d="M26 60 L74 60" stroke="#e0453a" stroke-width="4"/><path d="M18 74 L82 74" stroke="#c99a50" stroke-width="5"/>`),
  pizza: box(`<circle cx="50" cy="52" r="34" fill="#f2c26b" stroke="#c98a3b" stroke-width="5"/><circle cx="50" cy="52" r="28" fill="#f7d36b"/>${[[38, 40], [62, 44], [46, 64], [64, 62], [34, 56]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#e0453a"/>`).join("")}`),
  rabbit: box(`<ellipse cx="36" cy="22" rx="6" ry="18" fill="#eee" stroke="#bbb"/><ellipse cx="52" cy="22" rx="6" ry="18" fill="#eee" stroke="#bbb"/><circle cx="44" cy="48" r="15" fill="#eee" stroke="#bbb"/><ellipse cx="56" cy="74" rx="26" ry="18" fill="#eee" stroke="#bbb"/><circle cx="40" cy="46" r="2" fill="${INK}"/><circle cx="49" cy="46" r="2" fill="${INK}"/><circle cx="44" cy="53" r="2" fill="#f39ab0"/>`),
  parrot: box(`<path d="M50 90 q-6 -10 -2 -24" stroke="#2f8f3f" stroke-width="8" fill="none"/><ellipse cx="50" cy="56" rx="16" ry="22" fill="#3fbf5a"/><circle cx="50" cy="30" r="13" fill="#e0453a"/><path d="M58 28 q12 2 6 14 q-4 -6 -8 -6 Z" fill="#f3b51d"/><circle cx="52" cy="27" r="2" fill="${INK}"/><path d="M36 50 q-10 14 2 26" fill="#2c7fd0"/>`),
  goldfish: box(`<rect x="14" y="30" width="72" height="56" rx="10" fill="#cdeeff" stroke="#7ab" stroke-width="2"/>${O.fish(46, 58, 1.1, "#f39a1d")}<path d="M24 82 q8 -12 14 0 q8 -12 14 0" stroke="#5fae4f" stroke-width="3" fill="none"/>`),
  rainy: box(O.rain(50, 38, 1.2)),
  windy: box(O.wind(50, 42, 1) + `<path d="M70 70 l18 -10" stroke="#8a5a2b" stroke-width="3"/>` + O.kite(74, 56, 0.45, "#e0453a")),
  sunny: box(O.sun(50, 48, 1.1)),
  ballBed: box(`<rect x="10" y="40" width="80" height="22" rx="4" fill="#7b6fd6"/><rect x="10" y="30" width="22" height="14" rx="4" fill="#fff"/><rect x="12" y="62" width="6" height="22" fill="#8a5a2b"/><rect x="82" y="62" width="6" height="22" fill="#8a5a2b"/>${O.ball(50, 84, 1.1)}`),
  ballCupboard: box(`<rect x="20" y="10" width="60" height="84" fill="#c98a4b" stroke="#8a5a2b" stroke-width="2"/><rect x="24" y="14" width="26" height="76" fill="#fff8ec"/><rect x="50" y="14" width="26" height="76" fill="#b07838"/><line x1="24" y1="52" x2="50" y2="52" stroke="#8a5a2b" stroke-width="2"/>${O.ball(37, 88, 1)}<circle cx="54" cy="52" r="2" fill="${INK}"/>`),
  ballDoor: box(`<rect x="30" y="8" width="44" height="88" fill="#a06a32"/><rect x="30" y="8" width="44" height="88" fill="none" stroke="#6b4520" stroke-width="2"/><circle cx="66" cy="54" r="3" fill="#f3b51d"/>${O.ball(20, 96, 1.1)}<path d="M28 96 h-24" stroke="#999"/>`),
  headache: box(kidHead("sad", `<line x1="-11" y1="-71" x2="-16" y2="-96" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><line x1="11" y1="-71" x2="16" y2="-96" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M-22 -112 l6 4 M22 -112 l-6 4 M0 -114 v6" stroke="#e0453a" stroke-width="2.5"/>`)),
  stomachache: box(kidHead("sad", `<line x1="-11" y1="-71" x2="2" y2="-54" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><line x1="11" y1="-71" x2="-2" y2="-50" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><path d="M-20 -54 l-6 -2 M20 -54 l6 -2" stroke="#e0453a" stroke-width="2.5"/>`)),
  toothache: box(kidHead("sad", `<line x1="11" y1="-71" x2="16" y2="-86" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/><ellipse cx="13" cy="-84" rx="5" ry="6" fill="#f7a7a7" opacity=".6"/><path d="M24 -92 l6 -3 M24 -84 l7 0" stroke="#e0453a" stroke-width="2.5"/>`)),
  // Listening Part 3 places
  beach: box(`<rect width="100" height="56" fill="#bfe6ff"/><rect y="40" width="100" height="22" fill="#5ab4e6"/><path d="M0 62 Q50 52 100 62 V100 H0 Z" fill="#f3dc9a"/>${O.sun(80, 18, 0.5)}${O.umbrella(30, 86, 0.45, "#e0453a")}`),
  mountain: box(`<rect width="100" height="100" fill="#dff2ff"/><path d="M0 96 L36 26 L56 60 L70 40 L100 96 Z" fill="#8c9aa8"/><path d="M28 42 L36 26 L44 42 L40 40 L36 44 L32 40 Z" fill="#fff"/><rect y="94" width="100" height="6" fill="#5fae4f"/>`),
  market: box(`<rect width="100" height="100" fill="#fff8ec"/><path d="M10 20 h80 l-6 16 h-68 Z" fill="#e0453a"/><path d="M22 20 l-4 16 M38 20 l-2 16 M54 20 l0 16 M70 20 l2 16" stroke="#fff" stroke-width="5"/><rect x="16" y="36" width="4" height="56" fill="#8a5a2b"/><rect x="80" y="36" width="4" height="56" fill="#8a5a2b"/><rect x="14" y="62" width="72" height="12" fill="#c98a4b"/>${O.apple(28, 62, 0.9)}${O.apple(40, 62, 0.9, "#f39a1d")}${O.apple(52, 62, 0.9, "#5fae4f")}${O.apple(64, 62, 0.9)}${O.apple(76, 62, 0.9, "#f3b51d")}`),
  castle: box(`<rect width="100" height="100" fill="#dff2ff"/><rect x="18" y="40" width="64" height="56" fill="#b8b8c4"/><rect x="10" y="26" width="20" height="70" fill="#a8a8b6"/><rect x="70" y="26" width="20" height="70" fill="#a8a8b6"/>${[10, 18, 26, 70, 78, 86].map(x => `<rect x="${x - 2}" y="20" width="6" height="8" fill="#a8a8b6"/>`).join("")}<path d="M42 96 v-22 q8 -10 16 0 v22 Z" fill="#6b4520"/><path d="M20 26 v-16 l12 5 l-12 5" fill="#e0453a" stroke="#555"/>`),
  river: box(`<rect width="100" height="100" fill="#9fd88e"/><path d="M30 0 Q60 40 34 60 Q16 76 46 100 H74 Q50 76 66 60 Q90 36 58 0 Z" fill="#5ab4e6"/>${O.boat(52, 60, 0.45, "#f3b51d")}`),
  farm: box(`<rect width="100" height="100" fill="#dff2ff"/><rect y="70" width="100" height="30" fill="#7cc35f"/><rect x="40" y="34" width="46" height="40" fill="#c4553d"/><path d="M36 36 L63 14 L90 36 Z" fill="#8f3b2c"/><rect x="56" y="52" width="16" height="22" fill="#fff"/><path d="M56 52 l16 22 M72 52 l-16 22" stroke="#c4553d" stroke-width="2"/><ellipse cx="22" cy="80" rx="14" ry="8" fill="#fff" stroke="${INK}"/><circle cx="12" cy="74" r="6" fill="#fff" stroke="${INK}"/><circle cx="25" cy="79" r="3" fill="${INK}"/><line x1="16" y1="86" x2="16" y2="94" stroke="${INK}" stroke-width="2"/><line x1="28" y1="86" x2="28" y2="94" stroke="${INK}" stroke-width="2"/>`),
  museum: box(`<rect width="100" height="100" fill="#f4efe6"/><path d="M8 30 L50 10 L92 30 Z" fill="#c9c0ad"/><rect x="8" y="88" width="84" height="6" fill="#c9c0ad"/><g stroke="#8a7f6b" stroke-width="3" fill="none" stroke-linecap="round"><path d="M22 70 Q30 44 50 48 Q64 50 70 40 Q74 32 82 34"/><path d="M34 58 v28 M46 52 v34 M58 50 v36"/><path d="M28 64 v22 M64 46 v40"/><path d="M38 54 h20 M36 62 h22 M36 70 h22"/></g><circle cx="83" cy="33" r="5" fill="none" stroke="#8a7f6b" stroke-width="3"/>`),
  waterfall: box(`<rect width="100" height="100" fill="#9fd88e"/><path d="M0 0 H100 V36 H0 Z" fill="#8c9aa8"/><rect x="36" y="20" width="28" height="64" fill="#8fd0f2"/><path d="M40 24 v56 M50 24 v56 M58 24 v56" stroke="#fff" stroke-width="2"/><ellipse cx="50" cy="88" rx="34" ry="9" fill="#5ab4e6"/>`),
  // Reading Part 1 jobs (things that show the job)
  clown: box(`<circle cx="50" cy="56" r="28" fill="${SKIN}"/><circle cx="50" cy="60" r="7" fill="#e0453a"/><circle cx="40" cy="50" r="3" fill="${INK}"/><circle cx="60" cy="50" r="3" fill="${INK}"/><path d="M36 68 Q50 82 64 68" stroke="#e0453a" stroke-width="4" fill="none"/><circle cx="22" cy="46" r="10" fill="#f39a1d"/><circle cx="78" cy="46" r="10" fill="#f39a1d"/><path d="M34 30 L50 4 L66 30 Z" fill="#7b6fd6"/><circle cx="50" cy="4" r="5" fill="#f3b51d"/>`),
  cook: box(`<ellipse cx="50" cy="30" rx="30" ry="18" fill="#fff" stroke="#bbb" stroke-width="2"/><circle cx="30" cy="34" r="12" fill="#fff" stroke="#bbb" stroke-width="2"/><circle cx="70" cy="34" r="12" fill="#fff" stroke="#bbb" stroke-width="2"/><rect x="28" y="40" width="44" height="18" fill="#fff" stroke="#bbb" stroke-width="2"/><path d="M20 80 h44 a6 6 0 0 0 6 -6 h-56 a6 6 0 0 0 6 6 Z" fill="#555"/><rect x="70" y="72" width="24" height="5" rx="2" fill="#555"/>`),
  dentist: box(`<path d="M30 20 Q50 12 70 20 Q80 34 72 54 L66 86 Q62 92 58 84 L52 62 Q50 58 48 62 L42 84 Q38 92 34 86 L28 54 Q20 34 30 20 Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M38 30 q4 -4 8 0" stroke="#7ad0f0" stroke-width="3" fill="none"/><path d="M78 8 l8 -4 M84 16 l8 0 M78 22 l7 5" stroke="#f3b51d" stroke-width="3"/>`),
  doctor: box(`<path d="M30 14 v26 q0 20 20 20 q20 0 20 -20 v-26" stroke="#555" stroke-width="5" fill="none"/><path d="M50 60 v18 q0 12 14 12 q12 0 12 -12 v-6" stroke="#555" stroke-width="5" fill="none"/><circle cx="76" cy="66" r="9" fill="#bbb" stroke="#555" stroke-width="3"/><circle cx="30" cy="12" r="4" fill="#555"/><circle cx="70" cy="12" r="4" fill="#555"/>`),
  driver: box(`<rect x="8" y="22" width="84" height="54" rx="10" fill="#f3b51d"/><rect x="16" y="30" width="18" height="16" fill="#bfe6ff"/><rect x="40" y="30" width="18" height="16" fill="#bfe6ff"/><rect x="64" y="30" width="20" height="16" fill="#bfe6ff"/><rect x="8" y="56" width="84" height="5" fill="#e0453a"/><circle cx="28" cy="78" r="9" fill="${INK}"/><circle cx="72" cy="78" r="9" fill="${INK}"/><text x="50" y="18" text-anchor="middle" font-size="12" font-family="Arial" font-weight="700" fill="${INK}">BUS</text>`),
  farmer: box(`<rect width="100" height="100" fill="#dff2ff"/><rect y="72" width="100" height="28" fill="#7cc35f"/><rect x="18" y="44" width="40" height="22" fill="#e0453a"/><rect x="48" y="28" width="24" height="38" fill="#e0453a"/><rect x="52" y="32" width="16" height="14" fill="#bfe6ff"/><circle cx="30" cy="72" r="12" fill="${INK}"/><circle cx="66" cy="76" r="8" fill="${INK}"/><rect x="40" y="36" width="4" height="10" fill="#555"/>`),
  nurse: box(`<path d="M18 60 Q18 26 50 26 Q82 26 82 60 Z" fill="#fff" stroke="#bbb" stroke-width="3"/><rect x="44" y="32" width="12" height="24" fill="#e0453a"/><rect x="38" y="38" width="24" height="12" fill="#e0453a"/><rect x="14" y="60" width="72" height="10" rx="3" fill="#cdeeff"/>`),
  pirate: box(`<path d="M8 56 Q50 10 92 56 Q50 44 8 56 Z" fill="#222"/><circle cx="50" cy="40" r="7" fill="#fff"/><path d="M45 37 l10 6 M55 37 l-10 6" stroke="#222" stroke-width="2"/><ellipse cx="38" cy="74" rx="12" ry="9" fill="#222"/><path d="M14 66 L86 66" stroke="#222" stroke-width="3"/>`),
  // Reading Part 3 word pictures
  park: box(`<rect width="100" height="100" fill="#dff2ff"/><rect y="66" width="100" height="34" fill="#7cc35f"/>${O.tree(26, 80, 0.55)}${O.bench(70, 88, 0.5)}`),
  sandwiches: box(`<path d="M8 72 L34 36 L60 72 Z" fill="#f2d39b" stroke="#c99a50" stroke-width="3"/><path d="M40 78 L66 42 L92 78 Z" fill="#f2d39b" stroke="#c99a50" stroke-width="3"/><path d="M12 68 h44 M44 74 h44" stroke="#5fae4f" stroke-width="4"/>`),
  grass: box(`<rect y="70" width="100" height="30" fill="#5fae4f"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${6 + i * 8} 72 q${i % 2 ? 3 : -3} -20 ${i % 2 ? 6 : -2} -34" stroke="#3f8f37" stroke-width="3" fill="none"/>`).join("")}`),
  kitten: box(O.cat(46, 80, 1.6, "#bbbbbb")),
  milk: box(`<path d="M34 28 h32 v60 a4 4 0 0 1 -4 4 h-24 a4 4 0 0 1 -4 -4 Z" fill="#fff" stroke="#7ab" stroke-width="2.5"/><path d="M34 28 L42 12 h16 L66 28" fill="#e7f6ff" stroke="#7ab" stroke-width="2.5"/><rect x="34" y="46" width="32" height="20" fill="#59b6f0"/><text x="50" y="61" text-anchor="middle" font-size="11" font-family="Arial" font-weight="700" fill="#fff">MILK</text>`),
  road: box(`<rect width="100" height="100" fill="#9fd88e"/><path d="M36 0 H64 L92 100 H8 Z" fill="#6f7680"/><path d="M50 6 v14 M50 32 v16 M50 60 v18 M50 88 v12" stroke="#fff" stroke-width="4"/>`),
  clouds: box(`<rect width="100" height="100" fill="#bfe6ff"/>${O.cloud(34, 40, 0.9)}${O.cloud(68, 66, 0.8)}`),
  hat: box(`<ellipse cx="50" cy="68" rx="40" ry="10" fill="#4f8de0"/><path d="M26 68 Q26 28 50 28 Q74 28 74 68 Z" fill="#4f8de0"/><rect x="26" y="56" width="48" height="8" fill="#f3b51d"/>`),
  money: box(`<rect x="10" y="30" width="62" height="34" rx="4" fill="#9fd88e" stroke="#3f8f37" stroke-width="2.5"/><circle cx="41" cy="47" r="9" fill="none" stroke="#3f8f37" stroke-width="2.5"/><circle cx="72" cy="72" r="14" fill="#f3c843" stroke="#c99a1d" stroke-width="3"/><circle cx="54" cy="80" r="11" fill="#f3c843" stroke="#c99a1d" stroke-width="3"/>`),
  // Speaking Part 3 odd one out
  apple: box(O.apple(50, 86, 4)),
  banana: box(`<path d="M20 30 Q30 82 84 72 Q50 66 34 26 Z" fill="#f7d33b" stroke="#c9a51d" stroke-width="3"/><path d="M20 30 l8 -6" stroke="#6b4520" stroke-width="4"/>`),
  pear: box(`<path d="M50 18 Q36 20 38 44 Q20 56 26 76 Q34 94 50 94 Q66 94 74 76 Q80 56 62 44 Q64 20 50 18 Z" fill="#b8d94a" stroke="#8aa52d" stroke-width="2"/><path d="M50 18 q2 -8 6 -10" stroke="#6b4520" stroke-width="3" fill="none"/>`),
  carrot: box(`<path d="M30 30 L76 78 Q82 86 74 84 Z" fill="#f39a1d"/><path d="M30 30 L72 82" stroke="#f39a1d" stroke-width="14" stroke-linecap="round"/><path d="M28 28 q-14 -10 -16 -20 M28 28 q-4 -16 2 -24 M28 28 q-16 0 -22 -6" stroke="#4e9a45" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  catIcon: box(O.cat(44, 82, 2)),
  dogIcon: box(O.dog(36, 86, 1.5)),
  rabbitIcon: null,
  lion: box(`<circle cx="50" cy="48" r="34" fill="#c9771d"/><circle cx="50" cy="50" r="22" fill="#f3b546"/><circle cx="42" cy="46" r="3" fill="${INK}"/><circle cx="58" cy="46" r="3" fill="${INK}"/><path d="M44 58 l6 4 l6 -4" stroke="${INK}" stroke-width="2" fill="none"/><path d="M20 92 Q50 74 80 92" fill="#f3b546"/>`),
  bus: null,
  car: box(`<path d="M10 66 v-14 q0 -6 6 -8 l14 -4 l10 -14 h26 l12 16 l8 2 q6 2 6 8 v14 Z" fill="#e0453a"/><path d="M42 30 h22 l9 12 h-38 Z" fill="#bfe6ff"/><circle cx="30" cy="68" r="10" fill="${INK}"/><circle cx="74" cy="68" r="10" fill="${INK}"/>`),
  bikeIcon: box(O.bike(50, 80, 1.3, "#4f8de0")),
  boatIcon: box(`<rect y="70" width="100" height="30" fill="#5ab4e6"/>${O.boat(50, 76, 1.1, "#e0453a")}`),
  guitar: box(`<circle cx="40" cy="66" r="20" fill="#c98a4b"/><circle cx="54" cy="50" r="15" fill="#c98a4b"/><circle cx="44" cy="62" r="5" fill="#5a3a22"/><path d="M54 50 L86 14" stroke="#5a3a22" stroke-width="6"/><rect x="82" y="6" width="10" height="12" fill="#5a3a22" transform="rotate(40 87 12)"/>`),
  piano: box(`<rect x="8" y="30" width="84" height="44" fill="#333"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${12 + i * 11.2}" y="52" width="10" height="20" fill="#fff"/>`).join("")}${[0, 1, 3, 4, 5].map(i => `<rect x="${19 + i * 11.2}" y="52" width="6" height="12" fill="#111"/>`).join("")}<rect x="14" y="74" width="6" height="18" fill="#333"/><rect x="80" y="74" width="6" height="18" fill="#333"/>`),
  drum: box(`<ellipse cx="50" cy="40" rx="32" ry="10" fill="#eee" stroke="#555" stroke-width="2"/><path d="M18 40 v32 q32 18 64 0 v-32" fill="#e0453a" stroke="#555" stroke-width="2"/><path d="M18 46 L34 76 L50 50 L66 78 L82 46" stroke="#f3b51d" stroke-width="3" fill="none"/><path d="M30 8 L46 34 M74 8 L58 34" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>`),
  football: box(`<circle cx="50" cy="52" r="34" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M40 40 l10 -8 l10 8 l-4 12 h-12 Z" fill="${INK}"/><path d="M50 32 v-14 M60 40 l14 -4 M56 52 l8 12 M44 52 l-8 12 M40 40 l-14 -4" stroke="${INK}" stroke-width="2"/>`)
};
I.rabbitIcon = I.rabbit;
I.bus = I.driver.replace(/<text[^]*?<\/text>/, "");

/* ---------- scenes ---------- */
const sky = (w, h, ground, groundY) => `<rect width="${w}" height="${h}" fill="#dff2ff"/><rect y="${groundY}" width="${w}" height="${h - groundY}" fill="${ground || "#8fd27a"}"/>`;
const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || ""}">${inner}</svg>`;
const S = {};
/* Listening Part 1: the park */
S.park = svg(720, 420, sky(720, 420, "#8fd27a", 170) + O.sun(650, 55, 1) + O.cloud(120, 60, 1) + O.cloud(420, 44, 0.8) +
  O.tree(90, 235, 1.3) + O.tree(640, 205, 1.1) + O.lake(520, 330, 1.25) + O.duck(470, 330, 1) + O.duck(505, 322, 0.9) + O.bush(330, 190, 1) +
  // A Fred: boy with glasses reading under tree (sitting)
  person(140, 262, 0.85, { label: "A", glasses: true, hair: "short", hairColor: "#222", shirt: "#f3b51d", pants: "#36507a", legs: "sit", armL: -60, armR: 60, extra: O.book(0, -52, 1, "#e0453a") }) +
  // B Vicky: curly hair, on a bike
  O.bike(300, 300, 1.1, "#7b6fd6") + person(292, 268, 0.85, { label: "B", hair: "curly", hairColor: "#7a3d18", shirt: "#e85a8a", pants: "#36507a", legs: "sit", armL: -40, armR: -80 }) +
  // C Paul (example): red cap kicking ball
  person(400, 238, 0.95, { label: "C", cap: "#e0453a", hair: "short", shirt: "#fff", pants: "#2c5f2d", legs: "kick", armL: 40, armR: -40 }) + O.ball(452, 238, 1.2) +
  // D Daisy: long straight hair, feeding ducks at the lake
  person(395, 372, 0.85, { label: "D", hair: "long", hairColor: "#2b1a10", shirt: "#5fae4f", skirt: "#f3b51d", armL: 20, armR: -75, extra: `<rect x="33" y="-76" width="12" height="8" rx="2" fill="#e3b06a"/>` }) +
  // E Jim: small boy walking a big dog
  O.dog(640, 380, 1.7, "#6b4520") + person(560, 392, 0.75, { label: "E", hair: "short", hairColor: "#f3c843", shirt: "#4f8de0", pants: "#555", legs: "walk", armL: 10, armR: -70, extra: `<path d="M38 -72 Q64 -70 92 -48" stroke="#e0453a" stroke-width="2.5" fill="none"/>` }) +
  // F Sally: on bench eating ice cream
  O.bench(210, 395, 1.1) + person(200, 386, 0.85, { label: "F", hair: "pony", hairColor: "#c8712d", shirt: "#7b6fd6", skirt: "#e85a8a", legs: "sit", armL: 10, armR: -120, extra: O.icecream(30, -100, 1.2) }) +
  // G girl with curly hair flying a kite (not named)
  person(590, 268, 0.85, { label: "G", hair: "curly", hairColor: "#7a3d18", shirt: "#f39a1d", pants: "#36507a", armL: 15, armR: -150 }) + `<path d="M612 182 Q640 140 668 96" stroke="${INK}" fill="none"/>` + O.kite(670, 80, 0.9, "#4f8de0"),
  "A park with seven children labelled A to G");

/* Listening Part 5: beach (colour + write). Objects carry data-obj ids. */
function beach(fills) {
  fills = fills || {};
  const f = id => fills[id] || "#fff";
  const obj = (id, inner) => `<g class="cobj" data-obj="${id}" tabindex="0" role="button" aria-label="${id}">${inner}</g>`;
  return svg(720, 440,
    `<rect width="720" height="440" fill="#dff2ff"/><rect y="150" width="720" height="120" fill="#5ab4e6"/><path d="M0 270 Q360 240 720 270 V440 H0 Z" fill="#f3dc9a"/>` + O.sun(80, 60, 1) +
    O.cloud(300, 60, 0.9) +
    obj("kiteSky", O.kite(470, 70, 1.1, f("kiteSky"))) + `<path d="M470 140 Q450 200 430 250" stroke="${INK}" fill="none" stroke-dasharray="3 3"/>` +
    obj("boatSea", O.boat(250, 225, 1.6, f("boatSea"))) +
    obj("fishSea", O.fish(560, 210, 1.3, f("fishSea"))) +
    O.shop(640, 330, 0.9, fills.sign ? "#fff" : "#fff") + obj("sign", `<rect x="600" y="213" width="80" height="26" fill="transparent"/>`) + (fills.signText ? `<text x="640" y="232" text-anchor="middle" font-family="Arial" font-weight="700" font-size="16" fill="${INK}">${fills.signText}</text>` : "") +
    obj("umbrella", O.umbrella(360, 345, 1.1, fills.umbrella || "#f3d33b")) +
    obj("bucketUmbrella", O.bucket(395, 350, 1, f("bucketUmbrella"))) +
    obj("boatSand", O.boat(130, 330, 0.9, f("boatSand"))) +
    O.rock(520, 330, 1.4) + obj("shellRock", O.shell(522, 296, 1, f("shellRock"))) +
    obj("shellSand", O.shell(470, 400, 1, f("shellSand"))) +
    person(240, 410, 0.8, { hair: "short", hairColor: "#222", shirt: "#e85a5a", pants: "#2c5f2d", legs: "sit", armL: 20, armR: -60 }) + obj("bucketBoy", O.bucket(290, 410, 1, f("bucketBoy"))) +
    person(430, 300, 0.8, { hair: "long", hairColor: "#7a3d18", shirt: "#5fae4f", skirt: "#4f8de0", armL: 20, armR: -150 }) +
    obj("kiteSand", O.kite(170, 410, 0.7, f("kiteSand"))),
    "A beach picture to colour");
}
/* Reading Part 5 story pictures */
S.story1 = svg(360, 250, `<rect width="360" height="250" fill="#fff8ec"/><rect y="200" width="360" height="50" fill="#e8d3b0"/>` + O.window(80, 80, 0.8, "sun") + `<rect x="230" y="40" width="70" height="90" fill="#cfe0ee" stroke="#9ab"/><text x="265" y="65" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700" fill="${INK}">8</text><text x="265" y="82" text-anchor="middle" font-family="Arial" font-size="9" fill="${INK}">HAPPY</text><text x="265" y="94" text-anchor="middle" font-family="Arial" font-size="9" fill="${INK}">BIRTHDAY</text>` + O.table(180, 230, 1, 90) + O.cake(180, 180, 1.2) +
  person(95, 230, 1.25, { hair: "pony", hairColor: "#2b1a10", shirt: "#f3b51d", skirt: "#4f8de0", armL: 20, armR: -60 }) + person(250, 230, 0.95, { hair: "long", hairColor: "#5a3a22", shirt: "#e85a8a", skirt: "#7b6fd6", armL: 60, armR: -20 }) + person(310, 230, 0.95, { hair: "short", hairColor: "#2b1a10", shirt: "#4f8de0", pants: "#555", armL: 60, armR: -10 }), "Picture 1");
S.story2 = svg(360, 250, sky(360, 250, "#8fd27a", 120) + O.lake(270, 150, 0.9) + O.tree(70, 200, 1.1) + O.blanket(170, 225, 1.1) +
  person(110, 215, 0.8, { hair: "long", hairColor: "#5a3a22", shirt: "#e85a8a", skirt: "#7b6fd6", legs: "sit", mood: "cry", armL: 10, armR: -10 }) + person(250, 215, 0.75, { hair: "short", hairColor: "#2b1a10", shirt: "#4f8de0", pants: "#555", legs: "sit", mood: "open", armL: 60, armR: -100 }) +
  O.dog(185, 212, 1.3, "#8a5a2b") + O.cake(222, 186, 0.55), "Picture 2");
S.story3 = svg(360, 250, sky(360, 250, "#8fd27a", 120) + O.tree(320, 190, 1) + `<rect x="20" y="80" width="80" height="60" fill="#fbe3b5"/><rect x="14" y="70" width="92" height="12" fill="#4f8de0"/><text x="60" y="110" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="${INK}">CAFÉ</text>` +
  person(130, 235, 0.95, { hair: "long", hairColor: "#5a3a22", shirt: "#e85a8a", skirt: "#7b6fd6", armL: 20, armR: -120, extra: O.icecream(30, -100, 1.3) }) + person(200, 235, 0.95, { hair: "curly", hairColor: "#111", skin: "#a9714a", shirt: "#5fae4f", pants: "#36507a", armL: 120, armR: -20, extra: O.icecream(-30, -100, 1.3) }) +
  O.dog(260, 235, 1.2, "#8a5a2b") + O.ball(295, 235, 0.9, "#e0453a"), "Picture 3");
/* Reading Part 6: the kitchen on a rainy day */
S.kitchen = svg(720, 420, `<rect width="720" height="420" fill="#fff4dc"/><rect y="340" width="720" height="80" fill="#d9b98a"/>` + O.window(360, 110, 1.3, "rain") +
  `<rect x="560" y="200" width="140" height="140" fill="#e9eef2" stroke="#9ab"/><rect x="560" y="200" width="140" height="10" fill="#9ab"/><circle cx="600" cy="230" r="10" fill="#555"/><circle cx="650" cy="230" r="10" fill="#555"/>` +
  person(630, 340, 1.4, { hair: "short", hairColor: "#2b1a10", beard: "#2b1a10", shirt: "#4f8de0", pants: "#36507a", armL: 50, armR: -60, extra: `<ellipse cx="0" cy="-58" rx="16" ry="5" fill="#fff" stroke="#999" stroke-width="2"/>` }) +
  O.table(330, 390, 1.6, 110) + O.bowl(330, 300, 1.4) + O.apple(310, 296, 1.3) + O.apple(332, 292, 1.3, "#5fae4f") + O.apple(354, 296, 1.3) +
  O.cup(250, 310, 1.4) +
  O.chair(130, 390, 1.6) + O.sleepCat(125, 336, 1.3, "#555") +
  O.easel(480, 390, 1.2) + person(430, 390, 1.0, { hair: "short", hairColor: "#c8712d", shirt: "#f3b51d", pants: "#2c5f2d", armL: 15, armR: -110, extra: `<line x1="34" y1="-80" x2="44" y2="-92" stroke="#8a5a2b" stroke-width="3"/>` }) +
  person(240, 390, 1.0, { hair: "pony", hairColor: "#2b1a10", shirt: "#e85a8a", skirt: "#7b6fd6", armL: 15, armR: -120, extra: O.cup(32, -98, 0.9) }),
  "A kitchen on a rainy day");
/* Speaking Part 1: find the differences (living room) */
function living(v) {
  const B = v === "B";
  return svg(420, 300, `<rect width="420" height="300" fill="#fff4dc"/><rect y="240" width="420" height="60" fill="#d9b98a"/>` + O.window(330, 80, 0.8, B ? "rain" : "sun") + O.shelf(110, 70, 1, B ? 4 : 2) +
    O.sofa(150, 250, 1) + O.table(320, 265, 0.8, 50) +
    (B ? O.dog(150, 205, 0.9) : O.dog(320, 265, 0.8)) +
    person(110, 230, 0.8, { hair: B ? "long" : "short", hairColor: "#5a3a22", shirt: "#e85a8a", skirt: "#7b6fd6", legs: "sit", armL: -50, armR: 50, extra: O.book(0, -50, 1, "#4f8de0") }) +
    person(250, 240, 1.0, { hair: "short", hairColor: "#555", shirt: "#4f8de0", pants: "#36507a", armL: 15, armR: B ? 50 : -120, extra: B ? O.newspaper(-20, -48, 1.1) : O.cup(30, -98, 1) }),
    "Living room picture " + (B ? "B" : "A"));
}
S.diffA = living("A"); S.diffB = living("B");
/* Speaking Part 2: Fred's kite story (4 pictures) */
const fred = (x, y, s, o) => person(x, y, s, Object.assign({ hair: "short", hairColor: "#f3c843", shirt: "#e0453a", pants: "#36507a" }, o));
const dad = (x, y, s, o) => person(x, y, s, Object.assign({ hair: "short", hairColor: "#5a3a22", beard: "#5a3a22", shirt: "#5fae4f", pants: "#555" }, o));
S.kite1 = svg(300, 220, sky(300, 220, "#8fd27a", 150) + O.cloud(60, 40, 0.7) + O.house(240, 160, 0.8) + fred(100, 200, 0.85, { armL: 15, armR: -100, extra: O.kite(30, -110, 0.7, "#4f8de0") }) + dad(160, 200, 1.05, { armL: 20, armR: -20 }), "Picture 1");
S.kite2 = svg(300, 220, sky(300, 220, "#8fd27a", 150) + O.wind(70, 60, 0.7) + O.tree(220, 200, 1.3) + O.kite(222, 70, 0.6, "#4f8de0") + `<path d="M222 85 Q170 120 112 120" stroke="${INK}" fill="none"/>` + fred(100, 200, 0.85, { mood: "sad", armL: 15, armR: -120 }) + dad(50, 200, 1.05, { armL: 20, armR: -30, mood: "open" }), "Picture 2");
S.kite3 = svg(300, 220, sky(300, 220, "#8fd27a", 150) + O.tree(200, 200, 1.3) + O.kite(202, 70, 0.6, "#4f8de0") + O.ladder(190, 200, 1.2) + dad(205, 135, 0.95, { legs: "stand", armL: 20, armR: -160 }) +
  person(90, 200, 1.05, { hair: "bald", shirt: "#6b8e23", pants: "#4a5a2a", cap: "#6b8e23", armL: 20, armR: -60 }) + fred(40, 200, 0.85, { armL: 30, armR: -30 }), "Picture 3");
S.kite4 = svg(300, 220, sky(300, 220, "#8fd27a", 150) + O.sun(250, 40, 0.8) + O.kite(70, 60, 0.7, "#4f8de0") + `<path d="M70 85 Q90 110 118 120" stroke="${INK}" fill="none"/>` + fred(120, 200, 0.85, { armL: 15, armR: -150 }) + dad(180, 200, 1.05, { armL: 20, armR: -100, extra: O.icecream(30, -100, 1.2) }) + O.bench(250, 205, 0.7), "Picture 4");

const api = { O, I, S, beach, person };
root.MOVERS_ART = api;
if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
