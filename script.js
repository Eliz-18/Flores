// ====== Personaliza aquí ======
const NOMBRE = "Marlon";
const MENSAJES = [
  "Te amo más de lo que cabe en cualquier palabra.",
  "Contigo hasta el día más simple se siente especial.",
  "Eres mi lugar favorito en el mundo.",
  "Gracias por quedarte, por cuidarme y por hacerme reír.",
  "Si pudiera elegir de nuevo, te elegiría a ti, siempre.",
  "Mi corazón ya sabe el camino hacia ti.",
  "Te amo en los días fáciles y más en los difíciles.",
  "Cada flor de aquí es un motivo para decirte que te quiero.",
  "Eres lo mejor que me ha pasado, {nombre}.",
  "Tu sonrisa es mi parte favorita del día.",
  "Te amo hoy, mañana y todos los días que vengan.",
  "A tu lado aprendí lo que significa sentirse en casa.",
  "No te cambiaría por nada, mi amor.",
  "Gracias por ser tú. Te amo muchísimo.",
  "Eres mi calma y mi aventura favorita.",
  "Cada día contigo es una razón más para amarte.",
  "Si el amor fuera un jardín, el nuestro nunca dejaría de florecer.",
  "Mi corazón es tuyo, {nombre}, hoy y siempre.",
  "Pienso en ti más de lo que imaginas, y siempre sonrío.",
  "Te amo. Eso es todo, y es lo único que importa."
];
// Cada flor: x, altura (top), tamaño (r), inclinación del tallo (sway), retraso (d)
const FLORES = [
  { x: 200, top: 120, r: 46, sway: 0,   d: 0 },
  { x: 120, top: 200, r: 36, sway: -20, d: 0.4 },
  { x: 285, top: 185, r: 38, sway: 22,  d: 0.7 },
  { x: 55,  top: 300, r: 28, sway: -10, d: 1.0 },
  { x: 345, top: 290, r: 28, sway: 12,  d: 1.2 }
];
// ==============================

document.getElementById("titulo").textContent = "Para ti, " + NOMBRE;

const NS = "http://www.w3.org/2000/svg";
const svg = document.getElementById("jardin");
const SUELO = 490;

function el(tag, attrs, parent) {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  (parent || svg).appendChild(n);
  return n;
}

FLORES.forEach(f => {
  const yEnd = f.top + f.r * 0.5;
  const p0 = [f.x, SUELO];
  const c1 = [f.x - f.sway * 0.8, SUELO - (SUELO - yEnd) * 0.35];
  const c2 = [f.x + f.sway * 1.4, SUELO - (SUELO - yEnd) * 0.7];
  const p3 = [f.x + f.sway, yEnd];
  const bez = t => {
    const u = 1 - t;
    return [0, 1].map(i =>
      u*u*u*p0[i] + 3*u*u*t*c1[i] + 3*u*t*t*c2[i] + t*t*t*p3[i]);
  };

  const g = el("g", {});
  g.style.setProperty("--d", f.d + "s");

  el("path", { class: "tallo", pathLength: 1,
    d: `M${p0} C${c1} ${c2} ${p3}` }, g);

  [[0.38, 1], [0.62, -1]].forEach(([t, lado]) => {
    const [px, py] = bez(t);
    const k = f.r / 40 + 0.4;
    const pos = el("g", { transform: `translate(${px} ${py}) scale(${lado * k} ${k})` }, g);
    el("path", { class: "hoja", d: "M0 0 C14 -18 38 -16 48 -2 C30 8 10 8 0 0Z" }, pos);
  });

  const r = f.r;
  const pos = el("g", { transform: `translate(${p3[0]} ${p3[1] - r * 0.1})` }, g);
  const flor = el("g", { class: "flor" }, pos);
  const capas = [
    { n: 6, giro: 0,  ry: r * 0.62, rx: r * 0.46, cy: r * 0.55, fill: "#8f0d1e" },
    { n: 5, giro: 36, ry: r * 0.5,  rx: r * 0.38, cy: r * 0.42, fill: "#c1121f" },
    { n: 4, giro: 10, ry: r * 0.36, rx: r * 0.28, cy: r * 0.28, fill: "#e63946" }
  ];
  capas.forEach(c => {
    for (let i = 0; i < c.n; i++) {
      el("ellipse", {
        cx: 0, cy: -c.cy, rx: c.rx, ry: c.ry, fill: c.fill,
        stroke: "rgba(60,0,10,.45)", "stroke-width": 1,
        transform: `rotate(${c.giro + i * (360 / c.n)})`
      }, flor);
    }
  });
  el("circle", { r: r * 0.14, fill: "#7a0a1a" }, flor);
});

// ----- Mensajes a los lados -----
const lados = document.getElementById("lados");
const ranuras = [
  { lado: "izq", top: 18 }, { lado: "izq", top: 44 }, { lado: "izq", top: 70 },
  { lado: "der", top: 30 }, { lado: "der", top: 56 }, { lado: "der", top: 80 }
].map(r => ({ ...r, nota: null }));

let bolsa = [];
let ultima = -1;

function siguienteMensaje() {
  if (!bolsa.length) bolsa = [...MENSAJES].sort(() => Math.random() - 0.5);
  return bolsa.pop().replace("{nombre}", NOMBRE);
}

function mostrarMensaje() {
  const libres = ranuras.map((_, i) => i).filter(i => i !== ultima);
  const vacias = libres.filter(i => !ranuras[i].nota);
  const pool = vacias.length ? vacias : libres;
  const i = pool[Math.floor(Math.random() * pool.length)];
  const ranura = ranuras[i];
  ultima = i;

  if (ranura.nota) {
    const vieja = ranura.nota;
    vieja.classList.remove("visible");
    setTimeout(() => vieja.remove(), 1100);
  }
  const nota = document.createElement("div");
  nota.className = "nota " + ranura.lado;
  nota.style.top = ranura.top + "%";
  nota.textContent = siguienteMensaje();
  lados.appendChild(nota);
  requestAnimationFrame(() => requestAnimationFrame(() => nota.classList.add("visible")));
  ranura.nota = nota;
}

setTimeout(() => {
  mostrarMensaje();
  setInterval(mostrarMensaje, 3600);
}, 3800);

document.getElementById("escenario").addEventListener("click", mostrarMensaje);
