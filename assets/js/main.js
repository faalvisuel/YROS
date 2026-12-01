/* YROS — interactions du site */
(function () {
  "use strict";

  // Tous les liens du site actuel yros.io, centralisés ici
  const LINKS = {
    home: "index.html",
    about: "a-propos.html",
    contact: "contact.html",
    demo: "demo.html",
    connexion: "https://yros.io/connexion",
    simulateur: "https://yros.io/simulateur",
    sda: "https://sda-conseils.com/",
    exco: "https://exco-senegal.com/",
    kreston: "https://www.kreston.com/",
    email: "contact@yros.io",
    tel: "+221 33 869 13 00",
    telHref: "tel:+221338691300",
    adresse: "R102, Immeuble Madjiguene, Cité Keur Gorgui, Dakar, Sénégal",
  };
  window.YROS_LINKS = LINKS;

  const LOGO = "assets/img/logo-yros.png";

  // Jeu d'icônes unique (trait 1,9 px, style Lucide)
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4M16.7 13.9l.7.7-2.8 2.8"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
    landmark: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    spark: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.2L17 22l-5-3-5 3 1.5-8.8"/>',
    chart: '<path d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
    headset: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 19a2 2 0 0 1-2 2h-1v-7h3zM3 19a2 2 0 0 0 2 2h1v-7H3z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  };
  const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`;
  const I = new Proxy({}, { get: (_, n) => ic(n) });
  window.YROS_ICONS = I;

  const COUNTRIES = [
    { id: "sn", name: "Sénégal", ok: true },
    { id: "ci", name: "Côte d'Ivoire", ok: true },
    { id: "ne", name: "Niger", ok: false },
    { id: "cm", name: "Cameroun", ok: false },
  ];

  const page = document.body.dataset.page || "home";
  // Mode capture (?capture=1) : tout est visible d'emblée, pour l'import dans Figma
  if (/[?&]capture=1/.test(location.search)) document.documentElement.classList.add("capture");
  const cur = (p) => (p === page ? ' aria-current="page"' : "");

  /* ---------- En-tête ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    const countryBtns = COUNTRIES.map(
      (c) =>
        `<button type="button" data-country="${c.id}" ${c.ok ? "" : "disabled"}><span class="flag flag-${c.id}"></span>${c.name}${c.ok ? "" : "<small>Bientôt</small>"}</button>`
    ).join("");
    header.outerHTML = `
<header class="site-header" id="hdr">
  <div class="wrap nav">
    <a class="logo" href="${LINKS.home}" aria-label="Yros, accueil"><img src="${LOGO}" alt="YROS" onerror="this.outerHTML='<span class=logo-fallback>YROS</span>'"></a>
    <div class="country" id="country">
      <button class="country-btn" type="button" aria-haspopup="menu" aria-expanded="false" title="Sélectionner le pays"><span class="flag flag-sn"></span><span class="cn">Sénégal</span>${I.chev}</button>
      <div class="country-menu" role="menu">${countryBtns}</div>
    </div>
    <nav class="nav-links" aria-label="Navigation principale">
      <a href="${LINKS.home}#fonctionnalites">Fonctionnalités</a>
      <a href="${LINKS.about}"${cur("about")}>À qui nous nous adressons</a>
      <a href="${LINKS.home}#tarifs">Tarifs</a>
      <a href="${LINKS.contact}"${cur("contact")}>Contact</a>
    </nav>
    <div class="nav-actions">
      <div class="lang" role="group" aria-label="Changer de langue"><button type="button" aria-pressed="true">FR</button><button type="button" aria-pressed="false" data-en>EN</button></div>
      <a class="link" href="${LINKS.connexion}">Se connecter</a>
      <a class="btn btn-primary" href="${LINKS.demo}">Demander une démo ${I.arrow}</a>
    </div>
    <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false">${I.menu}</button>
  </div>
</header>
<div class="mobile-menu" id="mmenu">
  <a class="m" href="${LINKS.home}">Accueil</a>
  <a class="m" href="${LINKS.home}#fonctionnalites">Fonctionnalités</a>
  <a class="m" href="${LINKS.about}">À qui nous nous adressons</a>
  <a class="m" href="${LINKS.home}#tarifs">Tarifs</a>
  <a class="m" href="${LINKS.contact}">Contact</a>
  <a class="m" href="${LINKS.simulateur}" target="_blank" rel="noopener">Testez le simulateur</a>
  <div class="row"><span class="flag flag-sn"></span> <b class="cn">Sénégal</b></div>
  <a class="btn btn-line" href="${LINKS.connexion}">${I.user} Se connecter</a>
  <a class="btn btn-primary" href="${LINKS.demo}">Demander une démo</a>
</div>`;
  }

  /* ---------- Pied de page ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    const y = new Date().getFullYear();
    footer.outerHTML = `
<footer class="footer"><div class="wrap">
  <div class="footer-grid">
    <div>
      <a class="logo" href="${LINKS.home}"><img src="${LOGO}" alt="YROS" onerror="this.outerHTML='<span class=logo-fallback style=color:#fff>YROS</span>'"></a>
      <p class="about">La solution de paie digitale conçue par des experts-comptables, pour des paies fiables et instantanées en Afrique francophone.</p>
    </div>
    <div><h4>L'entreprise</h4><ul>
      <li><a href="${LINKS.about}">Qui sommes-nous ?</a></li>
      <li><a href="${LINKS.about}#cibles">À qui nous nous adressons</a></li>
      <li><a href="${LINKS.contact}">Contactez-nous</a></li>
      <li><a href="${LINKS.demo}">Demander une démo</a></li>
    </ul></div>
    <div><h4>Nos apps</h4><ul>
      <li><a href="${LINKS.connexion}">Espace client</a></li>
      <li><a href="${LINKS.simulateur}" target="_blank" rel="noopener">Simulateur de paie</a></li>
      <li><a href="${LINKS.contact}">CGU</a></li>
      <li><a href="${LINKS.contact}">Aide et contact</a></li>
    </ul></div>
    <div><h4>Nos sites</h4><ul>
      <li><a href="${LINKS.sda}" target="_blank" rel="noopener">SDA Conseils</a></li>
      <li><a href="${LINKS.exco}" target="_blank" rel="noopener">EXCO Sénégal</a></li>
      <li><a href="${LINKS.kreston}" target="_blank" rel="noopener">Kreston Global</a></li>
    </ul></div>
    <div><h4>Restez informé</h4>
      <p style="font-size:14px">Nouveautés produit et mises à jour légales, une fois par mois.</p>
      <form class="newsletter" data-newsletter><label class="sr-only" for="nl">Votre email</label><input id="nl" type="email" required placeholder="Votre email"><button type="submit">S'inscrire</button></form>
      <ul style="margin-top:18px">
        <li><a href="${LINKS.telHref}">${LINKS.tel}</a></li>
        <li><a href="mailto:${LINKS.email}">${LINKS.email}</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© ${y} YROS Technologie. Tous droits réservés.</span>
    <nav><a href="${LINKS.contact}">CGU</a><a href="${LINKS.contact}">Confidentialité</a><a href="${LINKS.contact}">Aide</a></nav>
  </div>
</div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  }

  /* ---------- Icônes : <i data-i="nom"> devient un SVG ---------- */
  document.querySelectorAll("i[data-i]").forEach((el) => { el.outerHTML = ic(el.dataset.i); });

  /* ---------- Utilitaires ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 3200);
  }
  window.yrosToast = toast;

  /* ---------- Header : ombre au scroll ---------- */
  const hdr = $("#hdr");
  const onScroll = () => hdr && hdr.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const burger = $(".burger");
  const mm = $("#mmenu");
  if (burger && mm) {
    burger.addEventListener("click", () => {
      const open = mm.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
      burger.innerHTML = open ? I.close : I.menu;
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("a", mm).forEach((a) =>
      a.addEventListener("click", () => {
        mm.classList.remove("open");
        burger.innerHTML = I.menu;
        document.body.style.overflow = "";
      })
    );
  }

  /* ---------- Sélecteur de pays ---------- */
  const country = $("#country");
  function setCountry(id) {
    const c = COUNTRIES.find((x) => x.id === id && x.ok) || COUNTRIES[0];
    $$(".cn").forEach((n) => (n.textContent = c.name));
    $$(".country-btn .flag, .mobile-menu .row .flag").forEach((f) => (f.className = "flag flag-" + c.id));
    $$("[data-country-name]").forEach((n) => (n.textContent = c.name));
    try { localStorage.setItem("yros-country", c.id); } catch (e) {}
  }
  if (country) {
    const btn = $(".country-btn", country);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const o = country.classList.toggle("open");
      btn.setAttribute("aria-expanded", o);
    });
    $$(".country-menu button", country).forEach((b) =>
      b.addEventListener("click", () => {
        setCountry(b.dataset.country);
        country.classList.remove("open");
        toast("Législation " + b.textContent.trim() + " sélectionnée");
      })
    );
    document.addEventListener("click", () => country.classList.remove("open"));
  }
  let saved = "sn";
  try { saved = localStorage.getItem("yros-country") || "sn"; } catch (e) {}
  setCountry(saved);

  /* ---------- Langue ---------- */
  $$("[data-en]").forEach((b) =>
    b.addEventListener("click", () => toast("La version anglaise arrive bientôt."))
  );

  /* ---------- Bulletin de paie : lignes qui se remplissent ---------- */
  $$(".payslip").forEach((ps) => {
    const lines = $$(".ps-line", ps);
    const pio = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      lines.forEach((l, i) => setTimeout(() => l.classList.add("in"), 250 + i * 260));
      pio.disconnect();
    }, { threshold: 0.3 });
    pio.observe(ps);
  });

  /* ---------- Onglets fonctionnalités ---------- */
  $$("[data-tabs]").forEach((wrap) => {
    const tabs = $$('[role="tab"]', wrap);
    tabs.forEach((t) =>
      t.addEventListener("click", () => {
        tabs.forEach((x) => x.setAttribute("aria-selected", x === t));
        $$(".tab-panel, .app-pane", wrap).forEach((p) => p.classList.toggle("active", p.id === t.getAttribute("aria-controls")));
      })
    );
  });

  /* ---------- Frise onboarding ---------- */
  $$("[data-timeline]").forEach((tl) => {
    const tio = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      tl.classList.add("in");
      tio.disconnect();
    }, { threshold: 0.4 });
    tio.observe(tl);
  });

  /* ---------- FAQ ---------- */
  $$(".faq-item button").forEach((b) =>
    b.addEventListener("click", () => {
      const item = b.closest(".faq-item");
      const open = !item.classList.contains("open");
      $$(".faq-item").forEach((x) => { x.classList.remove("open"); $("button", x).setAttribute("aria-expanded", "false"); });
      if (open) { item.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
    })
  );

  /* ---------- Newsletter ---------- */
  $$("[data-newsletter]").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = $("input", f).value.trim();
      window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent("Inscription newsletter Yros")}&body=${encodeURIComponent("Merci de m'inscrire à la newsletter Yros : " + v)}`;
      f.reset();
      toast("Merci ! Votre inscription est prise en compte.");
    })
  );

  /* ---------- Formulaires contact / démo ---------- */
  $$("form[data-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      $$("[required]", form).forEach((inp) => {
        const f = inp.closest(".field");
        const bad = !inp.value.trim() || (inp.type === "email" && !/^\S+@\S+\.\S+$/.test(inp.value));
        f && f.classList.toggle("err", bad);
        if (bad) ok = false;
      });
      if (!ok) { toast("Merci de compléter les champs obligatoires."); return; }
      const kind = form.dataset.form;
      const fd = new FormData(form);
      const lines = [];
      fd.forEach((v, k) => v && lines.push(`${k} : ${v}`));
      let pays = "Sénégal";
      try { const id = localStorage.getItem("yros-country"); pays = (COUNTRIES.find((c) => c.id === id) || COUNTRIES[0]).name; } catch (e2) {}
      lines.push("Pays : " + pays);
      const subject = kind === "demo" ? "Demande de démo Yros" : "Message depuis le site Yros";
      window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      const okBox = form.parentElement.querySelector(".form-ok");
      if (okBox) { form.style.display = "none"; okBox.classList.add("show"); }
    });
    $$("input,textarea", form).forEach((i) => i.addEventListener("input", () => i.closest(".field")?.classList.remove("err")));
  });

  /* ---------- Contact : bascule message / démo ---------- */
  $$(".form-switch").forEach((sw) => {
    const btns = $$("button", sw);
    btns.forEach((b) =>
      b.addEventListener("click", () => {
        btns.forEach((x) => x.setAttribute("aria-selected", x === b));
        const target = b.dataset.target;
        $$("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== target));
      })
    );
  });

  /* ---------- Photos : fond de repli si l'image manque ---------- */
  $$("img[data-photo]").forEach((img) => {
    const hide = () => { img.style.display = "none"; };
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });
})();
