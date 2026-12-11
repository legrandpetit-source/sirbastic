/* ============================================================
   SIR BASTIC — Configuración editable (simula el CMS)
   En la versión definitiva estos datos se editan desde el
   panel de administración (admin.html) y se guardan en el servidor.
   Mientras tanto, el panel demo los guarda en este navegador.
   ============================================================ */
const CONFIG = {
  whatsapp: "56947609070",               // WhatsApp del sitio (editable desde el panel de administración)
  phoneDisplay: "+56 9 4760 9070",
  instagram: "https://www.instagram.com/sirbastic/",
  footerText: "Bulldog Francés · Los Andes, Chile",
  heroLead: "Crianza seleccionada y responsable, respaldada por Kennel Club de Chile y liderada por nuestro Gran Campeón Chileno Björn Ironside Sir Bastic.",
  heroEyebrow: "Kennel · Los Andes, Quinta Región",
  heroTitle: "Bulldog Francés con estándar de campeón",
  aboutTitle: "Criar bien es criar con criterio",
  aboutText: "Sir Bastic nace en Los Andes con una convicción simple: un bulldog francés excepcional se construye con selección genética, salud y carácter. Cada ejemplar que presentamos proviene de líneas trabajadas por nuestro propio criadero, siempre con registro y trazabilidad de pedigrí.",
  processTitle: "Así es comprar un cachorro Sir Bastic",
  contactTitle: "Conversemos del próximo campeón de tu familia",
  locationTitle: "Los Andes",
  locationText: "Los Andes, Quinta Región",
  hoursText: "Visitas con coordinación previa",
};
try {
  const saved = JSON.parse(localStorage.getItem("sirbastic_config") || "{}");
  Object.assign(CONFIG, saved);
} catch (e) { /* sin cambios guardados */ }

const waLink = (msg) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- Datos del sitio (en la versión final vienen del panel) ---------- */
const DOGS = [
  { img: "assets/bjorn.webp", alt: "Ficha visual de Björn Ironside Sir Bastic", name: "Björn Ironside Sir Bastic", meta: "Gran Campeón Chileno",
    desc: "Mejor Macho Adulto Ranking 2022 y Vencedor Copa Los Andes. Hijo de Darslines Shine Irish Cream Boba II × Kiri Sir Bastic." },
  { img: "assets/denis.webp", alt: "Ficha visual de Denis Megbull", name: "Denis Megbull", meta: "Ejemplar Sir Bastic",
    desc: "Línea Sir Bastic destacada en nuestro Instagram. Ficha editable desde el panel." },
  { img: "assets/mandalorian.webp", alt: "Ficha visual de Mandalorian", name: "Mandalorian", meta: "Ejemplar Sir Bastic",
    desc: "Integrante de nuestra línea de crianza. Ficha editable desde el panel." },
  { img: "assets/vikingo.webp", alt: "Ficha visual de Vikingo", name: "Vikingo", meta: "Ejemplar Sir Bastic",
    desc: "Integrante de nuestra línea de crianza. Ficha editable desde el panel." },
];

const PUPPIES = [
  { img: "assets/cachorro-1.webp", alt: "Bulldog francés tigrado blanco y negro, imagen de referencia", name: "Cachorro macho", meta: "Disponible", badge: "available",
    desc: "Tigrado blanco y negro · Datos de demostración: se reemplazan por la camada real desde el panel." },
  { img: "assets/cachorro-2.webp", alt: "Bulldog francés fauno blanco y café, imagen de referencia", name: "Cachorra hembra", meta: "Disponible", badge: "available",
    desc: "Fauno blanco y café · Datos de demostración: se reemplazan por la camada real desde el panel." },
  { img: "assets/cachorro-3.webp", alt: "Bulldog francés reservado, imagen de referencia", name: "Cachorro macho", meta: "Reservado", badge: "reserved",
    desc: "Datos de demostración: se reemplazan por la camada real desde el panel." },
];

/* Contenido guardado desde el panel demo (admin.html), si existe */
try {
  const savedContent = JSON.parse(localStorage.getItem("sirbastic_content") || "null");
  if (savedContent && Array.isArray(savedContent.dogs) && savedContent.dogs.length) DOGS.splice(0, DOGS.length, ...savedContent.dogs);
  if (savedContent && Array.isArray(savedContent.puppies) && savedContent.puppies.length) PUPPIES.splice(0, PUPPIES.length, ...savedContent.puppies);
} catch (e) { /* usar datos por defecto */ }
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let STATS = [
  { strong: "Gran Campeón", span: "Chileno" },
  { strong: "Mejor Macho Adulto", span: "Ranking 2022" },
  { strong: "Copa Los Andes", span: "Vencedor" },
];
let CHECKLIST = [
  "Pedigrí y registro Kennel Club de Chile",
  "Selección por estructura, temperamento y salud",
  "Crianza familiar y seguimiento a cada cachorro",
  "Asesoría post-entrega al nuevo dueño",
];
let STEPS = [
  { title: "Conversemos", text: "Cuéntanos por WhatsApp qué buscas: compañía, exposición o compañía familiar." },
  { title: "Conoce la camada", text: "Te mostramos fotos, videos y a los padres. Sin apuro: queremos el mejor match." },
  { title: "Reserva y espera", text: "Reservas tu cachorro y seguimos su crecimiento con actualizaciones para ti." },
  { title: "Entrega y seguimiento", text: "Entregamos con su documentación y te acompañamos en sus primeros meses." },
];
let GALLERY = [
  { img: "assets/bjorn.webp", cap: "Björn Ironside — Gran Campeón Chileno" },
  { img: "assets/denis.webp", cap: "Denis Megbull" },
  { img: "assets/mandalorian.webp", cap: "Mandalorian" },
  { img: "assets/vikingo.webp", cap: "Vikingo" },
  { img: "assets/cachorro-1.webp", cap: "Cachorro disponible — consultar" },
  { img: "assets/cachorro-2.webp", cap: "Cachorra disponible — consultar" },
  { img: "assets/logo.webp", cap: "Logo oficial Sir Bastic Kennel" },
];
let FAQS = [
  { q: "¿Cómo reservo un cachorro?", a: "Escríbenos por WhatsApp contándonos qué buscas. Conversamos, te mostramos la camada y coordinamos la reserva." },
  { q: "¿Qué documentación se entrega?", a: "Cada cachorro se entrega con su documentación correspondiente y su carnet sanitario al día según la edad. El detalle exacto lo confirma el criador en la coordinación." },
  { q: "¿Hacen entregas fuera de Los Andes?", a: "Coordinamos entregas según cada caso. Pregúntanos por WhatsApp y revisamos la mejor opción." },
  { q: "¿Puedo conocer al criadero y a los padres?", a: "Sí, con coordinación previa en Los Andes. Así conoces a los ejemplares y nuestro trabajo en persona." },
  { q: "¿Por qué un bulldog francés de criadero?", a: "Por pedigree comprobable, selección de salud y estructura, y acompañamiento en todo el proceso de compra." },
];
try {
  const sc = JSON.parse(localStorage.getItem("sirbastic_content") || "null");
  if (sc) {
    if (Array.isArray(sc.stats) && sc.stats.length) STATS = sc.stats;
    if (Array.isArray(sc.checklist) && sc.checklist.length) CHECKLIST = sc.checklist;
    if (Array.isArray(sc.steps) && sc.steps.length) STEPS = sc.steps;
    if (Array.isArray(sc.gallery) && sc.gallery.length) GALLERY = sc.gallery;
    if (Array.isArray(sc.faqs) && sc.faqs.length) FAQS = sc.faqs;
  }
} catch (e) { /* usar datos por defecto */ }

/* ---------- Render ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink("Hola Sir Bastic, vengo desde la página web y quiero consultar por un bulldog francés disponible.");
});
document.querySelectorAll("[data-cfg='phoneDisplay']").forEach((el) => (el.textContent = CONFIG.phoneDisplay));
document.querySelectorAll("[data-cfg='footerText']").forEach((el) => (el.textContent = CONFIG.footerText));
const heroLead = $("#heroLead");
if (heroLead && CONFIG.heroLead) heroLead.textContent = CONFIG.heroLead;
for (const id of ["heroEyebrow", "heroTitle", "aboutTitle", "processTitle", "contactTitle", "locationTitle", "locationText", "hoursText"]) {
  const el = document.getElementById(id);
  if (el && CONFIG[id]) el.textContent = CONFIG[id]; // texto plano: sin HTML
}
const aboutTextEl = document.getElementById("aboutText");
if (aboutTextEl && CONFIG.aboutText) aboutTextEl.innerHTML = esc(CONFIG.aboutText);
$("#year").textContent = new Date().getFullYear();

const heroStatsEl = $("#heroStats");
if (heroStatsEl) heroStatsEl.innerHTML = STATS.map((s) => `<li><strong>${esc(s.strong)}</strong><span>${esc(s.span)}</span></li>`).join("");
const checkListEl = $("#checkList");
if (checkListEl) checkListEl.innerHTML = CHECKLIST.map((c) => `<li>✅ ${esc(c)}</li>`).join("");
const stepsGridEl = $("#stepsGrid");
if (stepsGridEl) stepsGridEl.innerHTML = STEPS.map((s, i) => `
  <div class="step"><span>${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");

$("#dogGrid").innerHTML = DOGS.map((d) => `
  <article class="card">
    <img src="${esc(d.img)}" alt="${esc(d.alt || d.name)}" loading="lazy" width="1200" height="900">
    <div class="card-body">
      <p class="meta">${esc(d.meta)}</p><h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p>
      <a class="btn btn-outline" target="_blank" rel="noopener"
         href="${waLink(`Hola Sir Bastic, quiero conocer más sobre ${d.name}.`)}">Consultar</a>
    </div>
  </article>`).join("");

$("#puppyGrid").innerHTML = PUPPIES.map((p) => `
  <article class="card">
    <img src="${esc(p.img)}" alt="${esc(p.alt || p.name)}" loading="lazy" width="1200" height="900">
    <div class="card-body">
      <span class="badge ${p.badge === "reserved" ? "reserved" : "available"}">${esc(p.meta)}</span>
      <h3 style="margin-top:.5rem">${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      <a class="btn ${p.badge === "available" ? "btn-dark" : "btn-outline"}" target="_blank" rel="noopener"
         href="${waLink(`Hola Sir Bastic, me interesa el cachorro: ${p.name}. ¿Sigue disponible?`)}">💬 Consultar</a>
    </div>
  </article>`).join("");

$("#galleryGrid").innerHTML = GALLERY.map((g) => `
  <button type="button" data-cap="${esc(g.cap)}" aria-label="Ampliar: ${esc(g.cap)}">
    <img src="${esc(g.img)}" alt="${esc(g.cap)}" loading="lazy" width="1200" height="900">
  </button>`).join("");

$("#faqList").innerHTML = FAQS.map((f) => `
  <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

/* ---------- Interacciones ---------- */
const navToggle = $("#navToggle"), mainNav = $("#mainNav");
navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
mainNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") mainNav.classList.remove("open");
});

const lightbox = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
$("#galleryGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-cap]");
  if (!btn) return;
  lbImg.src = btn.querySelector("img").src;
  lbCap.textContent = btn.dataset.cap;
  lightbox.hidden = false;
});
const closeLb = () => (lightbox.hidden = true);
$("#lbClose").addEventListener("click", closeLb);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

/* Destellos aleatorios SIEMPRE sobre el aro dorado (radio 49% del logo) */
const sparkles = $$(".sparkle");
function popSparkle(el) {
  const a = Math.random() * Math.PI * 2;
  el.style.left = (50 + 49 * Math.cos(a)) + "%";
  el.style.top = (50 + 49 * Math.sin(a)) + "%";
  el.classList.remove("on");
  void el.offsetWidth; // reiniciar la animación
  el.classList.add("on");
}
if (sparkles.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  sparkles.forEach(popSparkle);
  setInterval(() => {
    const shuffled = [...sparkles].sort(() => Math.random() - 0.5);
    const n = Math.random() < 0.35 ? 2 : 1; // a veces aparecen dos a la vez
    shuffled.slice(0, n).forEach(popSparkle);
  }, 1700);
}

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
