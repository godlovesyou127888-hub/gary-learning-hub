/* Gary's Cambridge A2 Flyers Mock Test 1 — all pictures are original SVG drawings made for this test. */
window.FLY = window.FLY || {};
(() => {
const C = { skin: "#f6cfa8", skin2: "#c98b5e", hairB: "#3b2a1e", hairY: "#e8c24a", hairR: "#c0612b", hairG: "#b9b9b9", line: "#2b2b2b",
  red: "#e5483f", blue: "#3d7fd8", green: "#45a85a", yellow: "#f4cf38", orange: "#f08a2c", purple: "#8b5cc8", pink: "#ef7fb0", brown: "#8a5a35", grey: "#9aa0a6", white: "#ffffff", black: "#2b2b2b" };
FLY.C = C;
const sw = 'stroke="#2b2b2b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';

/* ---------- props held in the right hand (hand at 0,0) ---------- */
const PROP = {
  camera: () => `<rect x="-2" y="-10" width="22" height="15" rx="3" fill="#444" ${sw}/><circle cx="9" cy="-2.5" r="5" fill="#9bd" ${sw}/>`,
  icecream: () => `<path d="M0,0 L6,18 L12,0 Z" fill="#e0a85c" ${sw}/><circle cx="6" cy="-4" r="7" fill="#f7b6cf" ${sw}/>`,
  book: () => `<rect x="-2" y="-14" width="20" height="16" rx="2" fill="${C.red}" ${sw}/><line x1="8" y1="-14" x2="8" y2="2" ${sw}/>`,
  cup: () => `<rect x="0" y="-12" width="12" height="13" rx="2" fill="#fff" ${sw}/><path d="M12,-9 q6,3 0,7" fill="none" ${sw}/>`,
  ball: (c) => `<circle cx="8" cy="-4" r="9" fill="${c || C.white}" ${sw}/><path d="M1,-8 q7,4 14,0 M8,-13 v18" fill="none" ${sw}/>`,
  can: () => `<path d="M0,-12 h16 v14 h-16 z" fill="${C.green}" ${sw}/><path d="M16,-8 l12,-8" ${sw}/><path d="M0,-8 q-8,0 -6,8" fill="none" ${sw}/>`,
  sausage: () => `<rect x="0" y="-6" width="20" height="7" rx="3.5" fill="#b4533a" ${sw}/>`,
  box: () => `<rect x="-12" y="-16" width="30" height="20" fill="#d7a96b" ${sw}/><line x1="-12" y1="-10" x2="18" y2="-10" ${sw}/>`,
  fork: () => `<path d="M0,0 L14,-18 M12,-21 l5,5" ${sw}/><rect x="13" y="-26" width="9" height="6" rx="3" fill="#b4533a" ${sw}/>`,
  hat: () => `<ellipse cx="8" cy="0" rx="12" ry="3" fill="${C.yellow}" ${sw}/><path d="M1,0 q7,-12 14,0" fill="${C.yellow}" ${sw}/>`,
};

/* ---------- a person, feet at (x,y). o: {s, hair, hc, shirt, legs, skirt, stripes, glasses, beard, hat, prop, propC, arm:"up"|"out", sit, skin} ---------- */
function person(x, y, o = {}) {
  const s = o.s || 1, skin = o.skin || C.skin, shirt = o.shirt || C.blue, legs = o.legs || "#40507a", hc = o.hc || C.hairB;
  let g = "";
  // legs
  if (o.sit) g += `<rect x="-11" y="-40" width="26" height="9" rx="3" fill="${legs}" ${sw}/><rect x="9" y="-40" width="8" height="40" rx="3" fill="${legs}" ${sw}/><rect x="-9" y="-36" width="8" height="36" rx="3" fill="${legs}" ${sw}/>`;
  else if (o.skirt) g += `<rect x="-8" y="-28" width="6" height="28" fill="${skin}" ${sw}/><rect x="2" y="-28" width="6" height="28" fill="${skin}" ${sw}/><path d="M-16,-26 L-11,-46 L11,-46 L16,-26 Z" fill="${o.skirt}" ${sw}/>`;
  else g += `<rect x="-10" y="-42" width="8" height="42" rx="3" fill="${legs}" ${sw}/><rect x="2" y="-42" width="8" height="42" rx="3" fill="${legs}" ${sw}/>`;
  // shoes
  g += `<ellipse cx="-7" cy="0" rx="6" ry="3" fill="#333"/><ellipse cx="7" cy="0" rx="6" ry="3" fill="#333"/>`;
  // body
  const by = o.sit ? -66 : -76;
  g += `<rect x="-14" y="${by}" width="28" height="${o.skirt ? 32 : 36}" rx="8" fill="${shirt}" ${sw}/>`;
  if (o.stripes) for (let i = 0; i < 3; i++) g += `<line x1="-13" y1="${by + 9 + i * 8}" x2="13" y2="${by + 9 + i * 8}" stroke="${o.stripes}" stroke-width="3"/>`;
  // arms
  const sy = by + 6;
  g += `<line x1="-12" y1="${sy}" x2="-22" y2="${sy + 24}" stroke="${shirt}" stroke-width="7" stroke-linecap="round"/><circle cx="-22" cy="${sy + 25}" r="4" fill="${skin}" ${sw}/>`;
  let hx = 22, hy = sy + 24;
  if (o.arm === "up") { hx = 20; hy = sy - 22; }
  if (o.arm === "out") { hx = 30; hy = sy + 4; }
  g += `<line x1="12" y1="${sy}" x2="${hx}" y2="${hy}" stroke="${shirt}" stroke-width="7" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="4" fill="${skin}" ${sw}/>`;
  // head
  const hy0 = by - 13;
  if (o.hair === "long") g += `<path d="M-14,${hy0 - 2} q-3,22 2,26 h24 q5,-4 2,-26 z" fill="${hc}" ${sw}/>`;
  g += `<circle cx="0" cy="${hy0}" r="13" fill="${skin}" ${sw}/>`;
  if (o.hair === "short" || o.hair === "long") g += `<path d="M-13,${hy0 - 2} q2,-15 13,-14 q12,0 13,14 q-6,-7 -26,0 z" fill="${hc}" ${sw}/>`;
  if (o.hair === "curly") for (let i = -2; i <= 2; i++) g += `<circle cx="${i * 6}" cy="${hy0 - 12 + Math.abs(i)}" r="5.5" fill="${hc}" ${sw}/>`;
  if (o.hair === "bald") g += `<path d="M-13,${hy0} q-2,-6 2,-8 M13,${hy0} q2,-6 -2,-8" fill="none" stroke="${hc}" stroke-width="5" stroke-linecap="round"/>`;
  if (o.hair === "pony") g += `<path d="M-13,${hy0 - 2} q2,-15 13,-14 q12,0 13,14 q-6,-7 -26,0 z" fill="${hc}" ${sw}/><path d="M12,${hy0 - 6} q12,4 8,18" fill="none" stroke="${hc}" stroke-width="6" stroke-linecap="round"/>`;
  // face
  g += `<circle cx="-4.5" cy="${hy0 - 1}" r="1.6" fill="#222"/><circle cx="4.5" cy="${hy0 - 1}" r="1.6" fill="#222"/><path d="M-4,${hy0 + 5} q4,${o.sad ? -3 : 3} 8,0" fill="none" stroke="#222" stroke-width="1.6" stroke-linecap="round"/>`;
  if (o.glasses) g += `<circle cx="-5" cy="${hy0 - 1}" r="4" fill="none" stroke="#222" stroke-width="1.6"/><circle cx="5" cy="${hy0 - 1}" r="4" fill="none" stroke="#222" stroke-width="1.6"/><line x1="-1" y1="${hy0 - 1}" x2="1" y2="${hy0 - 1}" stroke="#222" stroke-width="1.6"/>`;
  if (o.beard) g += `<path d="M-11,${hy0 + 2} q11,18 22,0 q-4,6 -11,6 q-7,0 -11,-6 z" fill="${hc}" ${sw}/>`;
  if (o.hat) g += `<ellipse cx="0" cy="${hy0 - 9}" rx="19" ry="4" fill="${o.hat}" ${sw}/><path d="M-10,${hy0 - 9} q0,-14 10,-14 q10,0 10,14 z" fill="${o.hat}" ${sw}/>`;
  if (o.cap) g += `<path d="M-13,${hy0 - 5} q1,-13 13,-13 q12,0 13,13 z" fill="${o.cap}" ${sw}/><path d="M10,${hy0 - 6} h14" stroke="${o.cap}" stroke-width="4" stroke-linecap="round"/>`;
  // prop
  if (o.prop === "kite") g += `<path d="M${hx},${hy} L${hx - 40},${hy - 110}" stroke="#555" stroke-width="1.2" fill="none"/><path d="M${hx - 40},${hy - 142} l14,18 l-14,18 l-14,-18 z" fill="${o.propC || C.red}" ${sw}/><path d="M${hx - 40},${hy - 106} q8,10 -2,20" fill="none" stroke="#555" stroke-width="1.2"/>`;
  else if (o.prop === "guitar") g += `<g transform="translate(-6,${by + 22}) rotate(-25)"><ellipse cx="0" cy="0" rx="12" ry="10" fill="#c98a3a" ${sw}/><circle cx="0" cy="0" r="3" fill="#333"/><rect x="10" y="-2.5" width="26" height="5" fill="#7a4a22" ${sw}/></g>`;
  else if (o.prop === "umbrella") g += `<path d="M${hx},${hy} v-46" ${sw}/><path d="M${hx - 26},${hy - 46} q26,-30 52,0 z" fill="${o.propC || C.purple}" ${sw}/>`;
  else if (o.prop && PROP[o.prop]) g += `<g transform="translate(${hx},${hy})">${PROP[o.prop](o.propC)}</g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`;
}
FLY.person = person;

const chair = (x, y, c) => `<g transform="translate(${x},${y})"><rect x="-16" y="-34" width="34" height="6" fill="${c || C.brown}" ${sw}/><rect x="-16" y="-70" width="6" height="40" fill="${c || C.brown}" ${sw}/><line x1="-14" y1="-30" x2="-14" y2="0" ${sw}/><line x1="16" y1="-30" x2="16" y2="0" ${sw}/></g>`;
const tree = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-60" width="16" height="60" fill="${C.brown}" ${sw}/><circle cx="0" cy="-80" r="34" fill="#5cb85c" ${sw}/><circle cx="-24" cy="-62" r="20" fill="#5cb85c" ${sw}/><circle cx="24" cy="-62" r="20" fill="#5cb85c" ${sw}/></g>`;
const sun = (x, y, r = 18) => `<g transform="translate(${x},${y})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="${-r - 4}" x2="0" y2="${-r - 12}" transform="rotate(${a})" stroke="#f4b400" stroke-width="3" stroke-linecap="round"/>`).join("")}<circle r="${r}" fill="${C.yellow}" ${sw}/></g>`;
const cloud = (x, y, s = 1, f = "#fff") => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,10 q-14,0 -12,-14 q2,-12 16,-10 q4,-16 22,-14 q16,2 18,16 q14,-2 16,10 q0,12 -14,12 z" fill="${f}" ${sw}/></g>`;
const badge = (x, y, t) => `<g transform="translate(${x},${y})"><circle r="11" fill="#fff" stroke="#1d4ed8" stroke-width="2.5"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8" font-family="Arial,sans-serif">${t}</text></g>`;
const dog = (x, y, s = 1, c = "#c8873e", o = {}) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-16" rx="22" ry="11" fill="${c}" ${sw}/><rect x="-18" y="-10" width="6" height="10" fill="${c}" ${sw}/><rect x="12" y="-10" width="6" height="10" fill="${c}" ${sw}/><circle cx="24" cy="-28" r="10" fill="${c}" ${sw}/><path d="M18,-36 q-6,10 0,14" fill="#6b4220" ${sw}/><circle cx="27" cy="-30" r="1.6" fill="#222"/><circle cx="33" cy="-26" r="2" fill="#222"/><path d="M-22,-18 q-12,-8 -8,-18" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>${o.mouth || ""}</g>`;
const cat = (x, y, s = 1, c = "#f0a040") => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-12" rx="16" ry="10" fill="${c}" ${sw}/><circle cx="16" cy="-24" r="9" fill="${c}" ${sw}/><path d="M10,-30 l2,-9 l5,6 M19,-31 l4,-8 l3,8" fill="${c}" ${sw}/><circle cx="14" cy="-25" r="1.4" fill="#222"/><circle cx="20" cy="-25" r="1.4" fill="#222"/><path d="M-16,-12 q-14,-4 -10,-20" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></g>`;
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || "picture"}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
FLY.svg = svg;

/* ---------- Listening Part 1: a garden party ---------- */
FLY.sceneL1 = () => {
  let b = `<rect width="640" height="400" fill="#bfe6ff"/><rect y="250" width="640" height="150" fill="#8fd17a"/>${sun(590, 50)}${cloud(120, 50)}${cloud(380, 40, .8)}`;
  b += tree(70, 280, 1.1);
  b += `<rect x="440" y="268" width="90" height="6" fill="#999" ${sw}/><rect x="450" y="226" width="70" height="42" fill="#555" ${sw}/><path d="M455,224 q8,-14 16,0 q8,-14 16,0 q8,-14 16,0" fill="none" stroke="#e55" stroke-width="3"/>`; // barbecue
  b += `<rect x="250" y="250" width="110" height="8" fill="${C.brown}" ${sw}/><line x1="260" y1="258" x2="260" y2="300" ${sw}/><line x1="350" y1="258" x2="350" y2="300" ${sw}/><circle cx="285" cy="243" r="9" fill="#f6a" ${sw}/><rect x="310" y="232" width="22" height="18" fill="#fd6" ${sw}/>`; // table with cake
  b += person(110, 330, { s: .8, hair: "short", glasses: true, shirt: C.green, prop: "book" }); // F William
  b += person(30, 365, { s: .95, hair: "long", hc: C.hairY, skirt: C.purple, shirt: C.pink, prop: "camera", glasses: true }); // A Helen
  b += chair(210, 345) + person(214, 345, { hair: "bald", hc: C.hairG, shirt: "#9a7b5a", sit: true, prop: "cup", s: 1 }); // G Robert
  b += person(300, 375, { s: .75, hair: "curly", shirt: C.orange, prop: "guitar" }); // B Michael
  b += person(395, 380, { s: .75, hair: "long", hc: C.hairR, shirt: C.white, stripes: C.red, prop: "icecream" }); // C Sophia
  b += person(485, 330, { hair: "short", beard: true, shirt: C.red, prop: "fork", s: 1 }); // D man at barbecue
  b += person(560, 380, { s: .75, hair: "long", hc: C.hairB, shirt: C.yellow, hat: C.blue, arm: "up", prop: "kite", propC: C.green }); // E Emma
  b += person(600, 300, { s: .7, hair: "pony", hc: C.hairB, skirt: C.blue, shirt: C.green, prop: "can" }); // H girl watering
  b += `<path d="M598,300 q4,-14 10,-6 q6,-12 10,4" fill="#e54" ${sw}/>`;
  b += badge(14, 296, "A") + badge(272, 325, "B") + badge(368, 325, "C") + badge(448, 290, "D") + badge(530, 340, "E") + badge(84, 290, "F") + badge(180, 300, "G") + badge(578, 250, "H");
  return svg(640, 400, b, "A garden party with eight people, letters A to H");
};

/* ---------- small object icons (100 x 100) ---------- */
const ICON = {
  umbrella: `<path d="M50,30 v48 q0,8 -8,8" fill="none" ${sw}/><path d="M14,32 q36,-36 72,0 z" fill="${C.purple}" ${sw}/>`,
  kite: `<path d="M50,12 l22,30 l-22,30 l-22,-30 z" fill="${C.red}" ${sw}/><line x1="50" y1="12" x2="50" y2="72" ${sw}/><line x1="28" y1="42" x2="72" y2="42" ${sw}/><path d="M50,72 q10,10 -4,22" fill="none" ${sw}/>`,
  camera: `<rect x="18" y="32" width="64" height="44" rx="6" fill="#555" ${sw}/><rect x="36" y="24" width="22" height="10" fill="#555" ${sw}/><circle cx="50" cy="54" r="14" fill="#9bd" ${sw}/>`,
  cake: `<rect x="20" y="48" width="60" height="32" rx="4" fill="#f9c7d9" ${sw}/><path d="M20,56 q15,8 30,0 q15,8 30,0" fill="none" stroke="#fff" stroke-width="4"/><rect x="47" y="30" width="6" height="18" fill="${C.yellow}" ${sw}/><path d="M50,20 q5,6 0,10 q-5,-4 0,-10" fill="${C.orange}"/>`,
  book: `<path d="M14,30 q18,-8 36,0 v50 q-18,-8 -36,0 z" fill="${C.blue}" ${sw}/><path d="M50,30 q18,-8 36,0 v50 q-18,-8 -36,0 z" fill="${C.blue}" ${sw}/>`,
  watch: `<rect x="40" y="10" width="20" height="80" rx="5" fill="${C.brown}" ${sw}/><circle cx="50" cy="50" r="20" fill="#fff" ${sw}/><path d="M50,50 v-12 M50,50 h9" ${sw}/>`,
  ball: `<circle cx="50" cy="52" r="32" fill="#fff" ${sw}/><path d="M50,20 v64 M18,52 h64 M28,30 q22,22 0,44 M72,30 q-22,22 0,44" fill="none" ${sw}/>`,
  guitar: `<g transform="rotate(-35 50 50)"><ellipse cx="50" cy="66" rx="18" ry="16" fill="#c98a3a" ${sw}/><circle cx="50" cy="66" r="5" fill="#333"/><rect x="46" y="12" width="8" height="40" fill="#7a4a22" ${sw}/></g>`,
  helmet: `<path d="M18,64 q0,-40 32,-40 q32,0 32,40 z" fill="${C.green}" ${sw}/><path d="M14,64 h72" ${sw}/><path d="M34,30 v30 M50,24 v36 M66,30 v30" stroke="#fff" stroke-width="3"/>`,
  torch: `<rect x="40" y="36" width="20" height="50" rx="4" fill="${C.grey}" ${sw}/><path d="M34,20 h32 l-6,16 h-20 z" fill="${C.yellow}" ${sw}/><path d="M38,14 l-6,-8 M50,12 v-8 M62,14 l6,-8" stroke="#f4b400" stroke-width="3"/>`,
  // weather
  sunny: sun(50, 50, 20),
  rainy: cloud(52, 40, 1, "#d7dde5") + `<path d="M30,62 l-4,12 M48,62 l-4,12 M66,62 l-4,12" stroke="${C.blue}" stroke-width="3" stroke-linecap="round"/>`,
  snowy: cloud(52, 40, 1, "#e8eef5") + `<g fill="none" stroke="#6ab" stroke-width="2.5">${[30, 50, 70].map(x => `<path d="M${x},64 v14 M${x - 6},68 l12,6 M${x + 6},68 l-12,6"/>`).join("")}</g>`,
  // food
  juice: `<rect x="34" y="28" width="32" height="60" rx="6" fill="${C.orange}" ${sw}/><rect x="40" y="14" width="20" height="14" fill="#fff" ${sw}/><circle cx="50" cy="58" r="10" fill="#ffd27a" ${sw}/>`,
  sandwich: `<path d="M14,70 L50,26 L86,70 Z" fill="#f2d08a" ${sw}/><path d="M20,64 L80,64" stroke="${C.green}" stroke-width="5"/><path d="M14,70 h72" ${sw}/>`,
  apples: `<circle cx="34" cy="60" r="18" fill="${C.red}" ${sw}/><circle cx="66" cy="60" r="18" fill="${C.green}" ${sw}/><path d="M34,42 v-8 M66,42 v-8" ${sw}/>`,
};
FLY.icon = (name, label) => svg(100, 100, ICON[name] || "", label || name);

/* clock showing h:m */
FLY.clock = (h, m) => {
  const ma = m * 6, ha = (h % 12) * 30 + m / 2;
  return svg(100, 100, `<circle cx="50" cy="50" r="40" fill="#fff" ${sw}/>${[...Array(12)].map((_, i) => `<line x1="50" y1="14" x2="50" y2="20" transform="rotate(${i * 30} 50 50)" stroke="#333" stroke-width="2"/>`).join("")}<line x1="50" y1="50" x2="50" y2="28" transform="rotate(${ha} 50 50)" stroke="#222" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="50" y2="18" transform="rotate(${ma} 50 50)" stroke="#222" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#222"/>`, `clock ${h}:${String(m).padStart(2, "0")}`);
};

/* bike variants */
FLY.bike = (o) => svg(120, 100, `<circle cx="28" cy="66" r="20" fill="none" stroke="#2b2b2b" stroke-width="3"/><circle cx="92" cy="66" r="20" fill="none" stroke="#2b2b2b" stroke-width="3"/><path d="M28,66 L50,40 L80,40 L92,66 M50,40 L60,66 L80,40 M60,66 L28,66" fill="none" stroke="${o.c}" stroke-width="5" stroke-linejoin="round"/><path d="M80,40 l-4,-14 h10" fill="none" ${sw}/><path d="M46,34 h12" stroke="#333" stroke-width="5" stroke-linecap="round"/>${o.basket ? `<path d="M80,22 h22 l-3,16 h-16 z" fill="#d7a96b" ${sw}/>` : ""}${o.bell ? `<circle cx="86" cy="22" r="4" fill="${C.yellow}" ${sw}/>` : ""}`, "bicycle");

/* where is the phone */
const phone = (x, y) => `<rect x="${x}" y="${y}" width="12" height="20" rx="2" fill="#222"/><rect x="${x + 2}" y="${y + 3}" width="8" height="12" fill="#6cf"/>`;
FLY.phoneWhere = (k) => {
  if (k === "bed") return svg(120, 100, `<rect x="10" y="40" width="100" height="26" fill="${C.blue}" ${sw}/><rect x="10" y="24" width="10" height="60" fill="${C.brown}" ${sw}/><rect x="100" y="36" width="10" height="48" fill="${C.brown}" ${sw}/><rect x="22" y="32" width="26" height="10" rx="4" fill="#fff" ${sw}/>${phone(54, 70)}<line x1="10" y1="92" x2="110" y2="92" stroke="#999"/>`, "phone under the bed");
  if (k === "jacket") return svg(120, 100, `<path d="M40,12 l20,8 l20,-8 l16,10 l-6,64 h-60 l-6,-64 z" fill="${C.red}" ${sw}/><path d="M60,20 v66" ${sw}/><rect x="66" y="52" width="20" height="20" fill="#c33" ${sw}/>${phone(70, 44)}`, "phone in the jacket pocket");
  return svg(120, 100, `<rect x="12" y="46" width="96" height="8" fill="${C.brown}" ${sw}/><line x1="20" y1="54" x2="20" y2="94" ${sw}/><line x1="100" y1="54" x2="100" y2="94" ${sw}/><rect x="70" y="30" width="20" height="16" fill="#fff" ${sw}/>${phone(36, 26)}`, "phone on the table");
};

/* ---------- Listening Part 5: at the beach ---------- */
/* paint = { objectKey: colour } ; words = { objectKey: text } */
FLY.L5OBJ = { boat: [140, 175], birdBoat: [168, 122], birdSand: [430, 270], fishBucket: [520, 318], fishSea: [70, 225], towelBig: [300, 330], towelSmall: [600, 352], sign: [560, 170], tshirt: [380, 205], kite: [250, 60] };
FLY.sceneL5 = (paint = {}, words = {}) => {
  const f = k => paint[k] || "#fff";
  let b = `<rect width="640" height="400" fill="#cfeeff"/><rect y="150" width="640" height="110" fill="#7ec8f0"/><path d="M0,250 q160,-20 320,0 q160,20 320,-5 V400 H0 z" fill="#f6e0a6"/>${sun(590, 50)}`;
  // kite in sky
  b += `<g data-obj="kite"><path d="M250,30 l22,30 l-22,30 l-22,-30 z" fill="${f("kite")}" ${sw}/><path d="M250,90 q10,30 -6,60" fill="none" stroke="#555" stroke-width="1.5"/></g>`;
  // boat with bird
  b += `<g data-obj="boat"><path d="M90,160 h110 l-18,32 h-74 z" fill="${f("boat")}" ${sw}/><line x1="145" y1="160" x2="145" y2="100" ${sw}/><path d="M147,102 l36,50 h-36 z" fill="#fff" ${sw}/></g>`;
  b += words.boat ? `<text x="143" y="183" text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8" font-family="Arial">${words.boat}</text>` : "";
  b += `<g data-obj="birdBoat"><ellipse cx="185" cy="152" rx="12" ry="8" fill="${f("birdBoat")}" ${sw}/><circle cx="196" cy="145" r="6" fill="${f("birdBoat")}" ${sw}/><path d="M201,145 l7,2 l-7,2" fill="${C.orange}"/></g>`;
  // fish in sea
  b += `<g data-obj="fishSea"><path d="M50,222 q20,-16 40,0 q-20,16 -40,0 z" fill="${f("fishSea")}" ${sw}/><path d="M50,222 l-12,-9 v18 z" fill="${f("fishSea")}" ${sw}/></g>`;
  // sign
  b += `<line x1="560" y1="200" x2="560" y2="270" stroke="${C.brown}" stroke-width="6"/><g data-obj="sign"><rect x="516" y="156" width="88" height="44" rx="4" fill="${f("sign")}" ${sw}/></g>`;
  b += words.sign ? `<text x="560" y="184" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8" font-family="Arial">${words.sign}</text>` : "";
  // boy with t-shirt
  b += person(380, 300, { s: .85, hair: "short", hc: C.hairY, shirt: f("tshirt"), legs: C.blue, prop: "ball" });
  b += `<g data-obj="tshirt"><rect x="368" y="236" width="24" height="30" fill="transparent"/></g>`;
  b += words.tshirt ? `<text x="380" y="255" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8" font-family="Arial">${words.tshirt}</text>` : "";
  // bird on sand
  b += `<g data-obj="birdSand"><ellipse cx="430" cy="290" rx="13" ry="8" fill="${f("birdSand")}" ${sw}/><circle cx="442" cy="282" r="6" fill="${f("birdSand")}" ${sw}/><path d="M447,282 l7,2 l-7,2" fill="${C.orange}"/><path d="M426,298 v8 M434,298 v8" ${sw}/></g>`;
  // bucket with fish
  b += `<path d="M500,320 h44 l-6,40 h-32 z" fill="${C.red}" ${sw}/><path d="M500,320 q22,-24 44,0" fill="none" ${sw}/><g data-obj="fishBucket"><path d="M508,316 q14,-12 28,0 q-14,12 -28,0 z" fill="${f("fishBucket")}" ${sw}/><path d="M508,316 l-9,-7 v14 z" fill="${f("fishBucket")}" ${sw}/></g>`;
  // towels
  b += `<g data-obj="towelBig"><rect x="230" y="320" width="140" height="44" rx="4" fill="${f("towelBig")}" ${sw}/></g>`;
  b += `<g data-obj="towelSmall"><rect x="575" y="340" width="56" height="26" rx="3" fill="${f("towelSmall")}" ${sw}/></g>`;
  // sandcastle + girl reading on big towel
  b += `<path d="M120,330 h50 v-20 h-8 v6 h-8 v-6 h-8 v6 h-8 v-6 h-8 v6 h-10 z" fill="#e8c27a" ${sw}/>`;
  b += person(300, 356, { s: .6, hair: "long", hc: C.hairR, shirt: C.yellow, sit: true, prop: "book" });
  // letters
  const lab = { kite: "a", boat: "b", birdBoat: "c", fishSea: "d", sign: "e", tshirt: "f", birdSand: "g", fishBucket: "h", towelBig: "i", towelSmall: "j" };
  const pos = { kite: [282, 40], boat: [92, 150], birdBoat: [208, 128], fishSea: [28, 205], sign: [612, 150], tshirt: [408, 226], birdSand: [456, 296], fishBucket: [552, 318], towelBig: [222, 316], towelSmall: [626, 334] };
  Object.keys(lab).forEach(k => b += `<g transform="translate(${pos[k][0]},${pos[k][1]})"><circle r="12" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><text y="5" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8" font-family="Arial">${lab[k]}</text></g>`);
  return svg(640, 400, b, "A beach picture with objects labelled a to j");
};
FLY.L5LAB = { kite: "a", boat: "b", birdBoat: "c", fishSea: "d", sign: "e", tshirt: "f", birdSand: "g", fishBucket: "h", towelBig: "i", towelSmall: "j" };

/* ---------- Writing Part 7: three-picture story ---------- */
const garden = (extra) => `<rect width="300" height="220" fill="#cfeeff"/><rect y="150" width="300" height="70" fill="#8fd17a"/>${extra || ""}`;
FLY.storyW7 = [
  () => svg(300, 220, garden(`<rect x="230" y="100" width="70" height="60" fill="#c96" ${sw}/>${[0, 1, 2, 3].map(i => `<line x1="230" y1="${108 + i * 14}" x2="300" y2="${108 + i * 14}" stroke="#a74" stroke-width="2"/>`).join("")}`) + person(70, 200, { s: .8, hair: "short", shirt: C.red, arm: "out" }) + person(150, 200, { s: .7, hair: "pony", hc: C.hairY, shirt: C.green, skirt: C.blue }) + `<g transform="translate(98,170)">${PROP.ball()}</g>`, "Picture 1: a brother and sister play football in the garden"),
  () => svg(300, 220, garden(`<rect x="150" y="80" width="150" height="80" fill="#c96" ${sw}/>${[0, 1, 2, 3, 4].map(i => `<line x1="150" y1="${88 + i * 14}" x2="300" y2="${88 + i * 14}" stroke="#a74" stroke-width="2"/>`).join("")}`) + person(80, 200, { s: .8, hair: "short", shirt: C.red, arm: "up", sad: true }) + person(120, 200, { s: .7, hair: "pony", hc: C.hairY, shirt: C.green, skirt: C.blue, sad: true }) + `<g transform="translate(200,50)">${PROP.ball()}</g><path d="M110,150 q60,-140 94,-96" fill="none" stroke="#555" stroke-dasharray="5 5" stroke-width="2"/>`, "Picture 2: the ball goes over the wall"),
  () => svg(300, 220, garden(`<rect x="10" y="80" width="80" height="140" fill="#fff" ${sw}/><rect x="30" y="120" width="40" height="100" fill="${C.blue}" ${sw}/>`) + person(150, 205, { s: .95, hair: "bald", hc: C.hairG, shirt: C.purple, glasses: true, arm: "out", prop: "ball" }) + `<g transform="translate(122,150)">${PROP.box()}</g>` + person(230, 205, { s: .8, hair: "short", shirt: C.red }) + person(270, 205, { s: .7, hair: "pony", hc: C.hairY, shirt: C.green, skirt: C.blue }), "Picture 3: an old man gives back the ball and a box of cakes"),
];

/* ---------- Speaking Part 1: find the differences (living room) ---------- */
FLY.room = (v) => {
  let b = `<rect width="320" height="230" fill="#fdf3e1"/><rect y="170" width="320" height="60" fill="#d9b98a"/>`;
  b += `<rect x="30" y="30" width="90" height="70" fill="${v.rain ? "#b8c4d0" : "#bfe6ff"}" ${sw}/><line x1="75" y1="30" x2="75" y2="100" ${sw}/><line x1="30" y1="65" x2="120" y2="65" ${sw}/>`;
  b += v.rain ? `<path d="M40,40 l-3,8 M60,48 l-3,8 M95,40 l-3,8 M108,74 l-3,8 M48,80 l-3,8" stroke="${C.blue}" stroke-width="2.5"/>` : `<g transform="scale(.6) translate(165,85)">${sun(0, 0, 18)}</g>`;
  b += `<g transform="translate(230,60) scale(.45)">${FLY.clock(v.clock, 0).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`;
  b += `<rect x="150" y="120" width="140" height="50" rx="10" fill="${v.sofa}" ${sw}/><rect x="140" y="110" width="20" height="60" rx="8" fill="${v.sofa}" ${sw}/><rect x="280" y="110" width="20" height="60" rx="8" fill="${v.sofa}" ${sw}/>`;
  b += v.pet === "cat" ? cat(210, 124, .9) : dog(195, 124, .7);
  b += `<rect x="40" y="150" width="70" height="8" fill="${C.brown}" ${sw}/><line x1="48" y1="158" x2="48" y2="200" ${sw}/><line x1="102" y1="158" x2="102" y2="200" ${sw}/>`;
  for (let i = 0; i < v.books; i++) b += `<rect x="${50 + i * 4}" y="${140 - i * 7}" width="34" height="7" fill="${[C.red, C.blue, C.green, C.yellow][i]}" ${sw}/>`;
  b += person(260, 222, { s: .6, hair: v.girlHair, hc: C.hairB, shirt: C.pink, skirt: C.purple, prop: v.girlProp });
  return svg(320, 230, b, "living room");
};

/* ---------- Speaking Part 3: story "Ben's hat" ---------- */
const beach = (extra) => `<rect width="300" height="220" fill="#cfeeff"/><rect y="110" width="300" height="50" fill="#7ec8f0"/><path d="M0,150 q150,-12 300,0 V220 H0 z" fill="#f6e0a6"/>${extra || ""}`;
const wind = `<path d="M20,40 q30,-10 60,0 M30,60 q30,-10 60,0" fill="none" stroke="#7aa" stroke-width="2.5" stroke-linecap="round"/>`;
FLY.storyS3 = [
  () => svg(300, 220, beach(sun(260, 40)) + person(110, 205, { s: .85, hair: "long", hc: C.hairB, shirt: C.green, skirt: C.blue }) + person(160, 205, { s: .65, hair: "short", hc: C.hairR, shirt: C.orange, hat: C.yellow }) + dog(230, 205, .7), "Picture 1: Ben, his mum and their dog at the beach"),
  () => svg(300, 220, beach(wind) + person(110, 205, { s: .85, hair: "long", hc: C.hairB, shirt: C.green, skirt: C.blue, sad: true }) + person(160, 205, { s: .65, hair: "short", hc: C.hairR, shirt: C.orange, arm: "up", sad: true }) + `<g transform="translate(220,90) rotate(25)">${PROP.hat()}</g>` + dog(240, 205, .7), "Picture 2: the wind blows Ben's hat into the sea"),
  () => svg(300, 220, beach() + person(80, 205, { s: .65, hair: "short", hc: C.hairR, shirt: C.orange, arm: "out" }) + `<path d="M150,128 q30,-6 70,0" fill="none" stroke="#fff" stroke-width="3"/>` + dog(190, 140, .7, "#c8873e", { mouth: `<g transform="translate(30,-24)">${PROP.hat()}</g>` }), "Picture 3: the dog swims and brings the hat back"),
  () => svg(300, 220, beach(sun(260, 40)) + person(110, 205, { s: .85, hair: "long", hc: C.hairB, shirt: C.green, skirt: C.blue }) + person(160, 205, { s: .65, hair: "short", hc: C.hairR, shirt: C.orange, hat: C.yellow, arm: "out", prop: "sausage" }) + dog(220, 205, .7), "Picture 4: Ben gives the dog a sausage"),
];
FLY.parts = { person, tree, sun, cloud, dog, cat, chair };
})();
