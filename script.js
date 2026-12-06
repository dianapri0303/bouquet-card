const NS = "http://www.w3.org/2000/svg";

const LAYOUT = [
  { x: 200, y: 95, type: "daisy", r: 34 }, 
  { x: 120, y: 140, type: "round", r: 40 },
  { x: 285, y: 135, type: "round", r: 38 }, 
  { x: 165, y: 210, type: "round", r: 42 },
  { x: 250, y: 205, type: "tulip", r: 38 }, 
  { x: 90, y: 235, type: "round", r: 30 }, 
  { x: 315, y: 230, type: "daisy", r: 28 }, 
];

// 4 набори кольорів. Для кожної з 7 квіток: [пелюстки, внутрішні пелюстки, серединка]
const PALETTES = {
  bright: {
    name: "Яскравий", 
    ribbon: "#c2456b", 
    colors: [
      ["#ffffff", "", "#f2b134"], 
      ["#e85d9c", "#f59ac2", "#f7d046"], 
      ["#9ec9e6", "#cfe5f3", "#4b5d8a"], 
      ["#e2453c", "#f27d6f", "#a9231c"], 
      ["#f08a3b", "#f6a25e", ""],
      ["#f4a28c", "#f9c9b9", "#d96a4f"], 
      ["#fff6d6", "", "#e98b2a"], 
    ],
  },
  soft: {
    name: "Ніжний",
    ribbon: "#d98aa3",
    colors: [
      ["#ffffff", "", "#f7c873"],
      ["#f6b8c8", "#fbd9e2", "#e9a3b5"],
      ["#d9c6ee", "#ece2f7", "#9b84c4"],
      ["#f9cdb5", "#fde4d6", "#e7a07f"],
      ["#f3a6b8", "#f8c6d2", ""],
      ["#c9e2d0", "#e3f1e7", "#88b59a"],
      ["#fdf3f6", "", "#f2b8c6"],
    ],
  },
  sunny: {
    name: "Сонячний",
    ribbon: "#e3962a",
    colors: [
      ["#ffffff", "", "#e8a317"],
      ["#f7c934", "#fbe27e", "#c9781c"],
      ["#ffffff", "#f6f1e1", "#f2b134"],
      ["#f39a2b", "#f8bf6b", "#b35d12"],
      ["#f7d046", "#fae28a", ""],
      ["#f5835a", "#f9ad91", "#c95534"],
      ["#fff4c2", "", "#e17b1f"],
    ],
  },
  ocean: {
    name: "Блакитний",
    ribbon: "#4f7cc2",
    colors: [
      ["#ffffff", "", "#f2c94c"],
      ["#6fa8dc", "#a9cdee", "#2f5d8a"],
      ["#c4b5f0", "#e0d8fa", "#6b5bb0"],
      ["#8fd3d1", "#c3e9e7", "#3e8f8c"],
      ["#7ea6e0", "#a9c4ee", ""],
      ["#f2f2f2", "#ffffff", "#9aa9c2"],
      ["#eaf4ff", "", "#6fa8dc"],
    ],
  },
};

function el(tag, attrs, parent) {
  const node = document.createElementNS(NS, tag); 
  for (const key in attrs) {
    node.setAttribute(key, attrs[key]); 
  }
  parent.appendChild(node); 
  return node; 
}

function drawBouquet(svg, paletteKey, animate) {
  const pal = PALETTES[paletteKey] || PALETTES.bright; 
  const base = { x: 200, y: 390 };
  const delay = (sec) => (animate ? `animation-delay:${sec}s` : ""); 
  svg.innerHTML = ""; 

  const leaves = [
    { x: 150, y: 330, rot: -50 }, 
    { x: 250, y: 330, rot: 50 },
    { x: 130, y: 290, rot: -70 },
    { x: 270, y: 290, rot: 70 },
    { x: 175, y: 300, rot: -25 },
    { x: 225, y: 300, rot: 25 },
  ];
  leaves.forEach((leaf, i) => {
    const g = el("g", { transform: `translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot})` }, svg); 
    el("path", {
      class: "leaf", 
      d: "M0 0 C -18 -30, -12 -70, 0 -90 C 12 -70, 18 -30, 0 0 Z", 
      fill: i % 2 ? "#4f8f5c" : "#3f7d4e", 
      style: delay(0.6 + i * 0.1),
    }, g);
  });

  LAYOUT.forEach((f, i) => {
    const bendX = (base.x + f.x) / 2 + (f.x - base.x) * 0.2; 
    const bendY = (base.y + f.y) / 2 + 30; 
    el("path", {
      class: "stem", 
      d: `M ${base.x} ${base.y} Q ${bendX} ${bendY} ${f.x} ${f.y}`, 
      pathLength: 1, 
      style: delay(i * 0.12),
    }, svg);
  });

  LAYOUT.forEach((f, i) => {
    const [petal, inner, center] = pal.colors[i]; 
    const pos = el("g", { transform: `translate(${f.x} ${f.y})` }, svg); 
    const g = el("g", { class: "bloom", style: delay(1.2 + i * 0.18) }, pos); 

    if (f.type === "daisy") {
      for (let k = 0; k < 14; k++) { 
        el("ellipse", {
          cx: 0, 
          cy: -f.r * 0.55, 
          rx: f.r * 0.14, 
          ry: f.r * 0.5, 
          fill: petal,
          stroke: "#d9d2bf",
          "stroke-width": 1,
          transform: `rotate(${(360 / 14) * k})`,
        }, g);
      }
      el("circle", { r: f.r * 0.25, fill: center }, g);
    }

    if (f.type === "round") { 
      for (let k = 0; k < 8; k++) { 
        el("ellipse", {
          cx: 0,
          cy: -f.r * 0.5,
          rx: f.r * 0.35, 
          ry: f.r * 0.5,
          fill: petal,
          transform: `rotate(${45 * k})`, 
        }, g);
      }
      for (let k = 0; k < 6; k++) { 
        el("ellipse", {
          cx: 0,
          cy: -f.r * 0.28,
          rx: f.r * 0.22,
          ry: f.r * 0.32,
          fill: inner,
          transform: `rotate(${60 * k + 20})`, 
        }, g);
      }
      el("circle", { r: f.r * 0.18, fill: center }, g); 
    }

    if (f.type === "tulip") { 
      [-25, 0, 25].forEach((rot, k) => {
        el("path", {
          d: `M0 ${f.r * 0.6} C ${-f.r * 0.7} ${f.r * 0.2}, ${-f.r * 0.4} ${-f.r * 0.8}, 0 ${-f.r * 0.7} C ${f.r * 0.4} ${-f.r * 0.8}, ${f.r * 0.7} ${f.r * 0.2}, 0 ${f.r * 0.6} Z`, 
          fill: k === 1 ? inner : petal, 
          transform: `rotate(${rot})`,
        }, g);
      });
    }
  });

  const ribbon = el("g", { class: "ribbon" }, svg); 
  el("path", { d: "M200 370 C 170 350, 150 395, 200 378 C 250 395, 230 350, 200 370 Z", fill: pal.ribbon }, ribbon); 
  el("path", { d: "M195 376 L 180 425 M205 376 L 222 425", stroke: pal.ribbon, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, ribbon);
  el("circle", { cx: 200, cy: 374, r: 7, fill: pal.ribbon }, ribbon); 
}


function encodeCard(data) {
  const json = JSON.stringify(data); 
  const bytes = new TextEncoder().encode(json); 
  let binary = ""; 
  bytes.forEach((b) => (binary += String.fromCharCode(b))); 
  return btoa(binary)
    .replace(/\+/g, "-") 
    .replace(/\//g, "_") 
    .replace(/=+$/, ""); 
}

function decodeCard(str) {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/"); 
  const binary = atob(base64); 
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0)); 
  const json = new TextDecoder().decode(bytes); 
  return JSON.parse(json);
}


const petalColors = ["#e85d9c", "#f4a28c", "#f08a3b", "#9ec9e6", "#e2453c", "#f7d046"]; 

function rainPetals() {
  for (let i = 0; i < 28; i++) { 
    const p = document.createElement("span"); 
    p.className = "petal"; 
    p.style.left = Math.random() * 100 + "vw"; 
    p.style.background = petalColors[i % petalColors.length]; 
    p.style.animationDuration = 4 + Math.random() * 4 + "s"; 
    p.style.animationDelay = Math.random() * 3 + "s"; 
    p.style.setProperty("--drift", Math.random() * 200 - 100 + "px"); 
    document.body.appendChild(p); 
    setTimeout(() => p.remove(), 12000); 
  }
}

function showCard(d) {
  document.title = `Для ${d.t} 💐`; 
  document.getElementById("envTo").textContent = `Для ${d.t}`;
  document.getElementById("cTitle").textContent = d.h || "З днем народження! 🎂"; 

  const greet = document.getElementById("cGreet");
  greet.textContent = d.g;
  greet.hidden = !d.g; 

  const body = document.getElementById("cBody");
  body.innerHTML = ""; 
  d.b.split(/\n\s*\n/).forEach((chunk) => { 
    if (!chunk.trim()) return; 
    const p = document.createElement("p"); 
    p.textContent = chunk.trim(); 
    body.appendChild(p);
  });

  const ps = document.getElementById("cPs");
  ps.textContent = "P.S. " + d.p; 
  ps.hidden = !d.p; 

  const sign = document.getElementById("cSign");
  sign.textContent = d.s; 
  sign.hidden = !d.s;

  document.getElementById("makeOwn").addEventListener("click", () => {
    location.href = location.pathname;
  });

  document.getElementById("builder").hidden = true;
  const intro = document.getElementById("intro");
  intro.hidden = false; 

  document.getElementById("openBtn").addEventListener("click", () => { 
    drawBouquet(document.getElementById("bouquet"), d.c, true); 
    document.getElementById("scene").hidden = false; 
    intro.classList.add("fade"); 
    rainPetals(); 
    setTimeout(() => (intro.hidden = true), 700); 
  });
}

const form = document.getElementById("form"); 
const steps = [...form.querySelectorAll(".step")]; 
const LAST = steps.length - 1; 
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const progress = document.getElementById("progress");
let step = 0; 
let currentLink = ""; 
const DRAFT_KEY = "bouquet-draft";

Object.entries(PALETTES).forEach(([key, pal], i) => { 
  const label = document.createElement("label"); 
  label.className = "pal";
  const radio = document.createElement("input"); 
  radio.type = "radio";
  radio.name = "c"; 
  radio.value = key; 
  radio.checked = i === 0; 
  label.appendChild(radio);
  const mini = document.createElementNS(NS, "svg"); 
  mini.setAttribute("viewBox", "40 40 320 400"); 
  drawBouquet(mini, key, false); 
  label.appendChild(mini);
  const name = document.createElement("b"); 
  name.textContent = pal.name;
  label.appendChild(name);
  document.getElementById("palettes").appendChild(label);
});

steps.forEach(() => progress.appendChild(document.createElement("span"))); 

function render() {
  steps.forEach((s, i) => (s.hidden = i !== step));
  [...progress.children].forEach((bar, i) => bar.classList.toggle("on", i <= step)); 
  backBtn.hidden = step === 0 || step === LAST;
  nextBtn.hidden = step === LAST; 
  nextBtn.textContent = step === LAST - 1 ? "Створити листівку ✨" : "Далі"; 
  window.scrollTo({ top: 0, behavior: "smooth" }); 
  saveDraft();
}

function getData() {
  const f = new FormData(form);
  const v = (key) => (f.get(key) || "").toString().trim();
  return {
    t: v("t"), 
    g: v("g"), 
    h: v("h"), 
    b: v("b"), 
    p: v("p"), 
    s: v("s"), 
    c: v("c") || "bright", 
  };
}

function validate() {
  const required = { 0: "t", 2: "b" }[step];
  if (!required) return true; 
  const input = form.elements[required];
  const ok = input.value.trim() !== "";
  input.classList.toggle("invalid", !ok); 
  form.querySelector(`[data-err="${required}"]`).hidden = ok;
  if (!ok) input.focus(); 
  return ok;
}

function saveDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...getData(), step }));
  } catch (err) {}
}

function loadDraft() {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (!d) return;
    ["t", "g", "h", "b", "p", "s"].forEach((key) => (form.elements[key].value = d[key] || ""));
    const radio = form.querySelector(`input[name="c"][value="${d.c}"]`);
    if (radio) radio.checked = true;
    step = Math.min(d.step || 0, LAST - 1);
  } catch (err) {}
}

form.addEventListener("input", (e) => {
  e.target.classList.remove("invalid");
  saveDraft();
});

nextBtn.addEventListener("click", () => { 
  if (!validate()) return; 
  if (step === LAST - 1) { 
    currentLink = `${location.origin}${location.pathname}#c=${encodeCard(getData())}`; 
    document.getElementById("link").value = currentLink; 
  }
  step++; 
  render();
});

backBtn.addEventListener("click", () => { 
  step--;
  render();
});

document.getElementById("copyBtn").addEventListener("click", async (e) => { 
  await navigator.clipboard.writeText(currentLink); 
  e.target.textContent = "Скопійовано ✓"; 
  setTimeout(() => (e.target.textContent = "Копіювати посилання"), 2000);
});

document.getElementById("previewBtn").addEventListener("click", () => {
  window.open(currentLink, "_blank"); 
});

document.getElementById("newBtn").addEventListener("click", () => { 
  form.reset(); 
  form.querySelector('input[name="c"]').checked = true;
  step = 0; 
  render();
});


const match = location.hash.match(/^#c=(.+)$/);
if (match) {
  try {
    showCard(decodeCard(match[1]));
  } catch (err) {
    alert("Схоже, посилання пошкоджене 😢 Попроси надіслати його ще раз.");
    loadDraft();
    render();
  }
} else {
  loadDraft();
  render();
}