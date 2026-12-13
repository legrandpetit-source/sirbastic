  const CONFIG_KEYS = ["whatsapp","phoneDisplay","heroEyebrow","heroTitle","heroLead","footerText","aboutTitle","aboutText","processTitle","contactTitle","locationTitle","locationText","hoursText"];
  const DEFAULT_CONFIG = {
    whatsapp: "56947609070", phoneDisplay: "+56 9 4760 9070",
    heroEyebrow: "Kennel · Los Andes, Quinta Región",
    heroTitle: "Bulldog Francés con estándar de campeón",
    heroLead: "Crianza seleccionada y responsable, respaldada por Kennel Club de Chile y liderada por nuestro Gran Campeón Chileno Björn Ironside Sir Bastic.",
    footerText: "Bulldog Francés · Los Andes, Chile",
    aboutTitle: "Criar bien es criar con criterio",
    aboutText: "Sir Bastic nace en Los Andes con una convicción simple: un bulldog francés excepcional se construye con selección genética, salud y carácter. Cada ejemplar que presentamos proviene de líneas trabajadas por nuestro propio criadero, siempre con registro y trazabilidad de pedigrí.",
    processTitle: "Así es comprar un cachorro Sir Bastic",
    contactTitle: "Conversemos del próximo campeón de tu familia",
    locationTitle: "Los Andes", locationText: "Los Andes, Quinta Región", hoursText: "Visitas con coordinación previa",
  };
  const DEFAULT_DOGS = [
    { img:"assets/bjorn.webp", alt:"Björn Ironside Sir Bastic", name:"Björn Ironside Sir Bastic", meta:"Gran Campeón Chileno", desc:"Mejor Macho Adulto Ranking 2022 y Vencedor Copa Los Andes. Hijo de Darslines Shine Irish Cream Boba II × Kiri Sir Bastic." },
    { img:"assets/denis.webp", alt:"Denis Megbull", name:"Denis Megbull", meta:"Ejemplar Sir Bastic", desc:"Línea Sir Bastic destacada en nuestro Instagram. Ficha editable desde el panel." },
    { img:"assets/mandalorian.webp", alt:"Mandalorian", name:"Mandalorian", meta:"Ejemplar Sir Bastic", desc:"Integrante de nuestra línea de crianza. Ficha editable desde el panel." },
    { img:"assets/vikingo.webp", alt:"Vikingo", name:"Vikingo", meta:"Ejemplar Sir Bastic", desc:"Integrante de nuestra línea de crianza. Ficha editable desde el panel." },
  ];
  const DEFAULT_PUPPIES = [
    { img:"assets/cachorro-1.webp", alt:"Bulldog francés tigrado blanco y negro, imagen de referencia", name:"Cachorro macho", meta:"Disponible", badge:"available", desc:"Tigrado blanco y negro · Datos de demostración: se reemplazan por la camada real desde el panel." },
    { img:"assets/cachorro-2.webp", alt:"Bulldog francés fauno blanco y café, imagen de referencia", name:"Cachorra hembra", meta:"Disponible", badge:"available", desc:"Fauno blanco y café · Datos de demostración: se reemplazan por la camada real desde el panel." },
    { img:"assets/cachorro-3.webp", alt:"Cachorro macho reservado", name:"Cachorro macho", meta:"Reservado", badge:"reserved", desc:"Datos de demostración: se reemplazan por la camada real desde el panel." },
  ];

  const DEFAULT_STATS = [
    { strong: "Gran Campeón", span: "Chileno" },
    { strong: "Mejor Macho Adulto", span: "Ranking 2022" },
    { strong: "Copa Los Andes", span: "Vencedor" },
  ];
  const DEFAULT_CHECKLIST = [
    "Pedigrí y registro Kennel Club de Chile",
    "Selección por estructura, temperamento y salud",
    "Crianza familiar y seguimiento a cada cachorro",
    "Asesoría post-entrega al nuevo dueño",
  ];
  const DEFAULT_STEPS = [
    { title: "Conversemos", text: "Cuéntanos por WhatsApp qué buscas: compañía, exposición o compañía familiar." },
    { title: "Conoce la camada", text: "Te mostramos fotos, videos y a los padres. Sin apuro: queremos el mejor match." },
    { title: "Reserva y espera", text: "Reservas tu cachorro y seguimos su crecimiento con actualizaciones para ti." },
    { title: "Entrega y seguimiento", text: "Entregamos con su documentación y te acompañamos en sus primeros meses." },
  ];
  const DEFAULT_FAQS = [
    { q: "¿Cómo reservo un cachorro?", a: "Escríbenos por WhatsApp contándonos qué buscas. Conversamos, te mostramos la camada y coordinamos la reserva." },
    { q: "¿Qué documentación se entrega?", a: "Cada cachorro se entrega con su documentación correspondiente y su carnet sanitario al día según la edad. El detalle exacto lo confirma el criador en la coordinación." },
    { q: "¿Hacen entregas fuera de Los Andes?", a: "Coordinamos entregas según cada caso. Pregúntanos por WhatsApp y revisamos la mejor opción." },
    { q: "¿Puedo conocer al criadero y a los padres?", a: "Sí, con coordinación previa en Los Andes. Así conoces a los ejemplares y nuestro trabajo en persona." },
    { q: "¿Por qué un bulldog francés de criadero?", a: "Por pedigree comprobable, selección de salud y estructura, y acompañamiento en todo el proceso de compra." },
  ];
  const DEFAULT_GALLERY = [
    { img: "assets/bjorn.webp", cap: "Björn Ironside — Gran Campeón Chileno" },
    { img: "assets/denis.webp", cap: "Denis Megbull" },
    { img: "assets/mandalorian.webp", cap: "Mandalorian" },
    { img: "assets/vikingo.webp", cap: "Vikingo" },
    { img: "assets/cachorro-1.webp", cap: "Cachorro disponible — consultar" },
    { img: "assets/cachorro-2.webp", cap: "Cachorra disponible — consultar" },
    { img: "assets/logo.webp", cap: "Logo oficial Sir Bastic Kennel" },
  ];

  const savedCfg = JSON.parse(localStorage.getItem("sirbastic_config") || "{}");
  const cfg = { ...DEFAULT_CONFIG, ...savedCfg };
  for (const k of CONFIG_KEYS) document.getElementById(k).value = cfg[k] || "";


  let savedContent = {};
  try { savedContent = JSON.parse(localStorage.getItem("sirbastic_content") || "{}"); } catch (e) {}
  let dogs = Array.isArray(savedContent.dogs) && savedContent.dogs.length ? savedContent.dogs : structuredClone(DEFAULT_DOGS);
  let puppies = Array.isArray(savedContent.puppies) && savedContent.puppies.length ? savedContent.puppies : structuredClone(DEFAULT_PUPPIES);
  let stats = Array.isArray(savedContent.stats) && savedContent.stats.length ? savedContent.stats : structuredClone(DEFAULT_STATS);
  let checklist = Array.isArray(savedContent.checklist) && savedContent.checklist.length ? savedContent.checklist : structuredClone(DEFAULT_CHECKLIST);
  let steps = Array.isArray(savedContent.steps) && savedContent.steps.length ? savedContent.steps : structuredClone(DEFAULT_STEPS);
  let faqs = Array.isArray(savedContent.faqs) && savedContent.faqs.length ? savedContent.faqs : structuredClone(DEFAULT_FAQS);
  let gallery = Array.isArray(savedContent.gallery) && savedContent.gallery.length ? savedContent.gallery : structuredClone(DEFAULT_GALLERY);
  document.getElementById("checklistText").value = checklist.join("\n");

  /* ---------- Puerta en 2 pasos: usuario+clave, luego código al WhatsApp ---------- */
  const gate = document.getElementById("gate"), panel = document.getElementById("panel"), gateMsg = document.getElementById("gateMsg");
  async function sha256(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  const DEFAULT_USER = "admin", DEFAULT_PASS = "admin123";
  function loadCreds() {
    try { return JSON.parse(localStorage.getItem("sirbastic_credentials") || "null"); } catch (e) { return null; }
  }
  function saveCreds(c) { localStorage.setItem("sirbastic_credentials", JSON.stringify(c)); }
  let creds = loadCreds();
  const effUser = () => creds?.user || DEFAULT_USER;
  const effWhats = () => creds?.whatsapp || cfg.whatsapp || "56947609070";
  document.getElementById("credUser").value = effUser();
  document.getElementById("credWhatsapp").value = effWhats();

  function unlock() { gate.classList.add("hidden"); panel.classList.remove("hidden"); }
  if (sessionStorage.getItem("sirbastic_admin_ok") === "1") unlock();

  document.getElementById("loginBtn").addEventListener("click", async () => {
    const u = document.getElementById("loginUser").value.trim();
    const p = document.getElementById("loginPass").value;
    const expectedHash = creds?.passHash || (await sha256(DEFAULT_PASS));
    const ok = u === effUser() && p.length > 0 && (await sha256(p)) === expectedHash;
    if (!ok) {
      sessionStorage.removeItem("sirbastic_step1");
      document.getElementById("otpStep").classList.add("hidden");
      gateMsg.textContent = "Usuario o contraseña incorrectos.";
      gateMsg.className = "err";
      return;
    }
    sessionStorage.setItem("sirbastic_step1", "1");
    document.getElementById("step1Box").classList.add("hidden");
    document.getElementById("otpStep").classList.remove("hidden");
    autoSendCode(); // al pasar el paso 1, el código se envía de inmediato
  });

  function autoSendCode() {
    const num = effWhats().replace(/\D/g, ""); // número registrado: nunca se muestra en la puerta
    const code = String(Math.floor(100000 + Math.random() * 900000));
    sessionStorage.setItem("sirbastic_otp", code);
    sessionStorage.setItem("sirbastic_otp_num", num);
    document.getElementById("simCode").textContent = code;
    document.getElementById("simBox").classList.remove("hidden");
    gateMsg.textContent = "Te enviamos un código por WhatsApp. Ingrésalo para entrar.";
    gateMsg.className = "ok";
    document.getElementById("otp").focus();
  }
  document.getElementById("verifyOtp").addEventListener("click", async () => {
    const entered = document.getElementById("otp").value.replace(/\D/g, "");
    if (sessionStorage.getItem("sirbastic_step1") !== "1") { gateMsg.textContent = "Falta el paso 1 (usuario y contraseña)."; gateMsg.className = "err"; return; }
    if (entered && entered === sessionStorage.getItem("sirbastic_otp")) {
      sessionStorage.setItem("sirbastic_admin_ok", "1");
      sessionStorage.removeItem("sirbastic_otp");
      const num = sessionStorage.getItem("sirbastic_otp_num") || effWhats();
      sessionStorage.removeItem("sirbastic_otp_num");
      if (!creds) { creds = { user: effUser(), passHash: await sha256(DEFAULT_PASS), whatsapp: num }; saveCreds(creds); }
      document.getElementById("credWhatsapp").value = effWhats();
      unlock();
    } else { gateMsg.textContent = "Código incorrecto. Revisa el mensaje y vuelve a ingresarlo."; gateMsg.className = "err"; }
  });
  document.querySelectorAll(".eye-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (input) input.type = input.type === "password" ? "text" : "password";
    });
  });
  document.getElementById("logout").addEventListener("click", () => {
    sessionStorage.removeItem("sirbastic_admin_ok");
    sessionStorage.removeItem("sirbastic_step1");
    location.reload();
  });

  /* ---------- Cambio de usuario/clave/WhatsApp: exige código al WhatsApp ACTUAL ---------- */
  const credMsg = document.getElementById("credMsg");
  document.getElementById("sendCredCode").addEventListener("click", () => {
    const newUser = document.getElementById("credUser").value.trim();
    const p1 = document.getElementById("credPassNew").value;
    const p2 = document.getElementById("credPassConfirm").value;
    const newWhats = document.getElementById("credWhatsapp").value.replace(/\D/g, "");
    if (!newUser) { credMsg.textContent = "Escribe el nuevo usuario."; credMsg.className = "err"; return; }
    if (p1.length < 8) { credMsg.textContent = "La nueva contraseña debe tener mínimo 8 caracteres."; credMsg.className = "err"; return; }
    if (p1 !== p2) { credMsg.textContent = "Las contraseñas nuevas no coinciden."; credMsg.className = "err"; return; }
    if (newWhats.length < 10) { credMsg.textContent = "Ingresa un WhatsApp del administrador válido."; credMsg.className = "err"; return; }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    sessionStorage.setItem("sirbastic_cred_otp", code);
    document.getElementById("credSimCode").textContent = code;
    document.getElementById("credSimBox").classList.remove("hidden");
    credMsg.textContent = "Código enviado (demo) al WhatsApp registrado actualmente. Ingrésalo para confirmar el cambio.";
    credMsg.className = "ok";
    document.getElementById("credOtp").focus();
  });
  document.getElementById("applyCred").addEventListener("click", async () => {
    const entered = document.getElementById("credOtp").value.replace(/\D/g, "");
    if (!entered || entered !== sessionStorage.getItem("sirbastic_cred_otp")) {
      credMsg.textContent = "Código incorrecto. Vuelve a solicitarlo e ingrésalo.";
      credMsg.className = "err"; return;
    }
    const newUser = document.getElementById("credUser").value.trim();
    const newPass = document.getElementById("credPassNew").value;
    const newWhats = document.getElementById("credWhatsapp").value.replace(/\D/g, "");
    creds = { user: newUser, passHash: await sha256(newPass), whatsapp: newWhats };
    saveCreds(creds);
    sessionStorage.removeItem("sirbastic_cred_otp");
    document.getElementById("credPassNew").value = "";
    document.getElementById("credPassConfirm").value = "";
    document.getElementById("credOtp").value = "";
    document.getElementById("credSimBox").classList.add("hidden");
    credMsg.textContent = "✓ Usuario y clave actualizados. El próximo ingreso pedirá tu nueva clave y el código llegará al número registrado.";
    credMsg.className = "ok";
  });

  /* ---------- Editor de ejemplares/cachorros con foto WebP validada ---------- */
  const $msg = (t, isErr) => {
    document.getElementById("msg").textContent = isErr ? "" : t;
    document.getElementById("errMsg").textContent = isErr ? t : "";
  };
  function handleImage(file, item, imgEl) {
    const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
    if (!ALLOWED.includes(file.type)) { $msg("Formato no permitido: sube solo JPEG, PNG o WebP.", true); return; }
    if (file.size > 8 * 1024 * 1024) { $msg("Imagen demasiado grande (máx. 8 MB).", true); return; }
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      const maxW = 1200, scale = Math.min(1, maxW / im.width);
      const c = document.createElement("canvas");
      c.width = Math.round(im.width * scale); c.height = Math.round(im.height * scale);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      item.img = c.toDataURL("image/webp", 0.85); // siempre WebP, sin EXIF
      imgEl.src = item.img;
      $msg("✓ Foto convertida a WebP y lista para guardar.");
    };
    im.onerror = () => $msg("No pudimos leer esa imagen. Prueba con otro archivo.", true);
    im.src = url;
  }
  function renderList(containerId, items, kind) {
    const box = document.getElementById(containerId);
    box.innerHTML = "";
    items.forEach((it, idx) => {
      const div = document.createElement("div");
      div.className = "item";
      div.innerHTML = `
        <div class="row">
          <img alt="" src="${it.img}">
          <div style="flex:1;min-width:220px">
            <label>Foto (JPEG/PNG/WebP máx. 8 MB → se guarda como WebP)</label>
            <input type="file" accept="image/jpeg,image/png,image/webp">
          </div>
        </div>
        <label>Nombre</label><input data-f="name">
        ${kind === "dog"
          ? `<label>Meta/título</label><input data-f="meta">`
          : `<label>Estado</label><select data-f="badge">
               <option value="available">Disponible</option><option value="reserved">Reservado</option></select>`}
        <label>Descripción</label><textarea data-f="desc" rows="2"></textarea>
        <button type="button" class="danger small">Eliminar</button>`;
      div.querySelector('[data-f="name"]').value = it.name || "";
      const metaInput = div.querySelector('[data-f="meta"]');
      if (metaInput) metaInput.value = it.meta || "";
      const badgeSel = div.querySelector('[data-f="badge"]');
      if (badgeSel) badgeSel.value = it.badge || "available";
      div.querySelector('[data-f="desc"]').value = it.desc || "";
      const imgEl = div.querySelector("img");
      div.querySelector('input[type="file"]').addEventListener("change", (e) => {
        if (e.target.files[0]) handleImage(e.target.files[0], it, imgEl);
      });
      div.querySelectorAll("input[data-f], textarea[data-f], select[data-f]").forEach((el) => {
        el.addEventListener("input", () => {
          const f = el.dataset.f;
          it[f] = el.value;
          if (f === "badge") it.meta = el.value === "reserved" ? "Reservado" : "Disponible";
        });
      });
      div.querySelector(".danger").addEventListener("click", () => {
        items.splice(idx, 1); renderList(containerId, items, kind);
      });
      box.appendChild(div);
    });
  }
  /* Editor genérico para listas simples (stats/steps/faqs/gallery) */
  function renderSimple(containerId, items, fields) {
    const box = document.getElementById(containerId);
    box.innerHTML = "";
    items.forEach((it, idx) => {
      const div = document.createElement("div");
      div.className = "item";
      let html = "";
      if (fields.some(f => f.image)) {
        html += `<img alt="" src="${it.img || ""}"><label>Foto (JPEG/PNG/WebP máx. 8 MB → WebP)</label><input type="file" accept="image/jpeg,image/png,image/webp">`;
      }
      for (const f of fields) {
        if (f.image) continue;
        html += f.area
          ? `<label>${f.label}</label><textarea data-f="${f.k}" rows="2"></textarea>`
          : `<label>${f.label}</label><input data-f="${f.k}">`;
      }
      html += `<button type="button" class="danger small">Eliminar</button>`;
      div.innerHTML = html;
      for (const f of fields) {
        if (f.image) continue;
        const el = div.querySelector(`[data-f="${f.k}"]`);
        if (el) { el.value = it[f.k] || ""; el.addEventListener("input", () => { it[f.k] = el.value; }); }
      }
      const fileInput = div.querySelector('input[type="file"]');
      if (fileInput) fileInput.addEventListener("change", (e) => {
        if (e.target.files[0]) handleImage(e.target.files[0], it, div.querySelector("img"));
      });
      div.querySelector(".danger").addEventListener("click", () => {
        items.splice(idx, 1); renderSimple(containerId, items, fields);
      });
      box.appendChild(div);
    });
  }
  const F_STATS = [{ k: "strong", label: "Texto destacado" }, { k: "span", label: "Texto secundario" }];
  const F_STEPS = [{ k: "title", label: "Título del paso" }, { k: "text", label: "Descripción", area: true }];
  const F_FAQS = [{ k: "q", label: "Pregunta" }, { k: "a", label: "Respuesta", area: true }];
  const F_GALLERY = [{ k: "img", image: true }, { k: "cap", label: "Pie de foto" }];
  renderSimple("statsList", stats, F_STATS);
  renderSimple("stepsList", steps, F_STEPS);
  renderSimple("faqsList", faqs, F_FAQS);
  renderSimple("galleryList", gallery, F_GALLERY);
  document.getElementById("addStat").addEventListener("click", () => { stats.push({ strong: "", span: "" }); renderSimple("statsList", stats, F_STATS); });
  document.getElementById("addStep").addEventListener("click", () => { steps.push({ title: "", text: "" }); renderSimple("stepsList", steps, F_STEPS); });
  document.getElementById("addFaq").addEventListener("click", () => { faqs.push({ q: "", a: "" }); renderSimple("faqsList", faqs, F_FAQS); });
  document.getElementById("addGallery").addEventListener("click", () => { gallery.push({ img: "assets/logo.webp", cap: "" }); renderSimple("galleryList", gallery, F_GALLERY); });

  renderList("dogsList", dogs, "dog");
  renderList("puppiesList", puppies, "puppy");
  document.getElementById("addDog").addEventListener("click", () => {
    dogs.push({ img: "assets/logo.webp", alt: "", name: "Nuevo ejemplar", meta: "Ejemplar Sir Bastic", desc: "" });
    renderList("dogsList", dogs, "dog");
  });
  document.getElementById("addPuppy").addEventListener("click", () => {
    puppies.push({ img: "assets/cachorro-1.webp", alt: "", name: "Nuevo cachorro", meta: "Disponible", badge: "available", desc: "" });
    renderList("puppiesList", puppies, "puppy");
  });

  /* ---------- Guardar todo ---------- */
  document.getElementById("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {};
    for (const k of CONFIG_KEYS) data[k] = document.getElementById(k).value.trim();
    try {
      localStorage.setItem("sirbastic_config", JSON.stringify(data));
      checklist = document.getElementById("checklistText").value.split("\n").map(s => s.trim()).filter(Boolean);
      localStorage.setItem("sirbastic_content", JSON.stringify({ dogs, puppies, stats, checklist, steps, faqs, gallery }));
    } catch (err) {
      $msg("No se pudo guardar: el navegador está lleno (muchas fotos). Borra registros o usa fotos más livianas.", true);
      return;
    }
    // (el WhatsApp del administrador se cambia solo en la sección de credenciales, con código al número actual)
    $msg("✓ Guardado. Revisa el sitio.");
  });
  document.getElementById("reset").addEventListener("click", () => {
    localStorage.removeItem("sirbastic_config");
    localStorage.removeItem("sirbastic_content");
    localStorage.removeItem("sirbastic_credentials");
    sessionStorage.removeItem("sirbastic_admin_ok");
    sessionStorage.removeItem("sirbastic_step1");
    location.reload();
  });
