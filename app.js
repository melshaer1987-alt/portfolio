/* ============================================================
   Mohamed Mahmood — portfolio 2026
   Renders the page from data.js and runs the motion.
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function node(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------------- marquee ---------------- */
  function renderMarquee() {
    const tracks = [$("#marqueeA"), $("#marqueeB")];
    tracks.forEach((track, t) => {
      if (!track) return;
      const words = t === 0 ? SITE.marquee : SITE.marquee.slice().reverse();
      for (let pass = 0; pass < 2; pass++) {
        words.forEach((w) => track.appendChild(node("span", null, w)));
      }
    });
  }

  /* ---------------- about ---------------- */
  function renderAbout() {
    const host = $("#aboutText");
    if (!host) return;
    SITE.about.forEach((p, i) => {
      const el = node("p", "about-p reveal" + (i === 0 ? " lead" : ""), p);
      el.style.setProperty("--d", i * 70 + "ms");
      host.appendChild(el);
    });
  }

  /* ---------------- filters + cards ---------------- */
  let activeCat = "all";

  function renderFilters() {
    const host = $("#filters");
    SITE.filters.forEach((f) => {
      const b = node("button", "chip", f.label);
      b.type = "button";
      b.dataset.cat = f.id;
      b.setAttribute("aria-pressed", String(f.id === activeCat));
      b.addEventListener("click", () => {
        activeCat = f.id;
        host.querySelectorAll(".chip").forEach((c) =>
          c.setAttribute("aria-pressed", String(c.dataset.cat === activeCat)));
        applyFilter();
      });
      host.appendChild(b);
    });
  }

  function applyFilter() {
    document.querySelectorAll(".card").forEach((card) => {
      const show = activeCat === "all" || card.dataset.cat === activeCat;
      card.classList.toggle("is-hidden", !show);
    });
  }

  function renderCards() {
    const host = $("#workGrid");
    SITE.projects.forEach((p, i) => {
      const card = node("button", "card reveal");
      card.type = "button";
      card.dataset.cat = p.cat;
      card.dataset.id = p.id;
      card.style.setProperty("--d", Math.min(i, 3) * 70 + "ms");
      card.setAttribute("aria-label", "Open " + p.title + " (" + p.slides.length + " pages)");

      const media = node("div", "card-media");
      const img = new Image();
      img.src = p.cover;
      img.alt = p.coverAlt;
      img.loading = i < 2 ? "eager" : "lazy";
      img.decoding = "async";
      if (p.fit === "contain") img.className = "contain";
      media.appendChild(img);
      media.appendChild(node("span", "count", p.slides.length + (p.slides.length === 1 ? " page" : " pages")));

      const body = node("div", "card-body");
      body.appendChild(node("span", "card-tag", p.tag));
      const title = node("span", "card-title", p.title);
      if (/[\u0600-\u06FF]/.test(p.title)) title.classList.add("is-ar");
      body.appendChild(title);
      body.appendChild(node("span", "card-sub", p.sub));
      const open = node("span", "card-open");
      open.appendChild(node("span", null, "Open the pages"));
      open.appendChild(node("span", "arw", "→"));
      body.appendChild(open);

      card.appendChild(media);
      card.appendChild(body);
      card.addEventListener("click", () => openDeck(p, 0));

      if (fine && !reduced) attachTilt(card);
      card.addEventListener("pointerenter", () => {
        const pre = new Image();
        pre.src = p.slides[0].src;
      }, { once: true });

      host.appendChild(card);
    });
    staggerCards();
  }

  /* delay each card by its column inside its row, so a row pops in left to right */
  function staggerCards() {
    const cards = [...document.querySelectorAll(".work-grid .card")];
    const rows = new Map();
    cards.forEach((c) => {
      const top = Math.round(c.getBoundingClientRect().top / 12) * 12;
      if (!rows.has(top)) rows.set(top, []);
      rows.get(top).push(c);
    });
    rows.forEach((list) => list.forEach((c, i) => c.style.setProperty("--d", i * 80 + "ms")));
  }
  let staggerTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(staggerTimer);
    staggerTimer = setTimeout(staggerCards, 180);
  });

  /* subtle 3D tilt that follows the pointer */
  function attachTilt(card) {
    let raf = null;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        card.style.transform =
          "perspective(900px) rotateX(" + (-py * 8).toFixed(2) + "deg) rotateY(" +
          (px * 9).toFixed(2) + "deg) translateY(-9px) scale(1.012)";
      });
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  }

  /* ---------------- frameworks ---------------- */
  function renderFrameworks() {
    const host = $("#fwGrid");
    SITE.frameworks.forEach((f, i) => {
      const art = node("article", "fw reveal");
      art.style.setProperty("--d", i * 70 + "ms");
      const top = node("div", "fw-top");
      top.appendChild(node("span", "fw-code", f.code));
      top.appendChild(node("span", "fw-name", f.name));
      const copy = node("p", "fw-copy", f.copy);
      copy.lang = "ar";
      copy.dir = "rtl";
      art.appendChild(top);
      art.appendChild(copy);
      art.appendChild(node("p", "fw-note", f.note));
      art.appendChild(node("div", "fw-bar"));
      host.appendChild(art);
    });
  }

  /* ---------------- capabilities, tools, steps ---------------- */
  function renderCapabilities() {
    const host = $("#capGrid");
    SITE.capabilities.forEach((c, i) => {
      const art = node("article", "cap reveal");
      art.style.setProperty("--d", i * 70 + "ms");
      art.appendChild(node("span", "cap-n", c.n));
      art.appendChild(node("h3", null, c.title));
      art.appendChild(node("p", null, c.text));
      host.appendChild(art);
    });
  }

  function renderTools() {
    const host = $("#toolGrid");
    SITE.tools.forEach((t, i) => {
      const li = node("li", "tool reveal");
      li.style.setProperty("--d", i * 60 + "ms");
      const mark = node("span", "tool-mark", t.mark);
      mark.style.background = t.color;
      mark.style.color = t.ink;
      const txt = node("span", "tool-txt");
      txt.appendChild(node("span", "tool-name", t.name));
      txt.appendChild(node("span", "tool-use", t.use));
      li.appendChild(mark);
      li.appendChild(txt);
      host.appendChild(li);
    });
  }

  function renderSteps() {
    const host = $("#stepList");
    SITE.steps.forEach((s, i) => {
      const li = node("li", "step reveal");
      li.style.setProperty("--d", i * 80 + "ms");
      li.appendChild(node("span", "step-dot"));
      li.appendChild(node("span", "step-k", s.k));
      li.appendChild(node("h3", null, s.title));
      li.appendChild(node("p", null, s.text));
      host.appendChild(li);
    });
  }

  /* ---------------- deck ---------------- */
  const deck = $("#deck");
  const deckImg = $("#deckImg");
  const deckTag = $("#deckTag");
  const deckTitle = $("#deckTitle");
  const deckCount = $("#deckCount");
  const deckCap = $("#deckCap");
  const deckLinks = $("#deckLinks");
  const btnPrev = $("#deckPrev");
  const btnNext = $("#deckNext");
  let current = null;
  let index = 0;

  function openDeck(project, start) {
    current = project;
    index = start || 0;
    deckTag.textContent = project.tag;
    deckTitle.textContent = project.title;
    deckTitle.classList.toggle("is-ar", /[\u0600-\u06FF]/.test(project.title));
    [...deckLinks.querySelectorAll("a")].forEach((a) => { if (a.id !== "deckFull") a.remove(); });
    (project.links || []).forEach((l) => {
      const a = node("a", null, l.label + " ↗");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      deckLinks.appendChild(a);
    });
    showSlide();
    if (typeof deck.showModal === "function") deck.showModal();
    else deck.setAttribute("open", "");
    deck.focus();
  }

  function showSlide() {
    deck.classList.remove("is-zoomed");
    const s = current.slides[index];
    deckImg.src = s.src;
    deckImg.alt = s.alt || "";
    deckImg.classList.toggle("is-light", !!s.light);
    deckCap.textContent = s.cap || current.sub;
    const full = document.getElementById("deckFull");
    if (full) full.href = s.src;
    deckCount.textContent = (index + 1) + " / " + current.slides.length;
    btnPrev.disabled = index === 0;
    btnNext.disabled = index === current.slides.length - 1;
    const nxt = current.slides[index + 1];
    if (nxt) {
      const pre = new Image();
      pre.src = nxt.src;
    }
  }

  function step(delta) {
    if (!current) return;
    const next = index + delta;
    if (next < 0 || next >= current.slides.length) return;
    index = next;
    showSlide();
  }

  function bindDeck() {
    btnPrev.addEventListener("click", () => step(-1));
    btnNext.addEventListener("click", () => step(1));
    const btnPrev2 = $("#deckPrev2"), btnNext2 = $("#deckNext2");
    if (btnPrev2) btnPrev2.addEventListener("click", () => step(-1));
    if (btnNext2) btnNext2.addEventListener("click", () => step(1));
    $("#deckClose").addEventListener("click", () => deck.close());
    deck.addEventListener("click", (e) => {
      if (e.target === deck) deck.close(); // backdrop
    });
    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
    deck.addEventListener("close", () => { deckImg.removeAttribute("src"); current = null; });
    deckImg.addEventListener("click", () => {
      deck.classList.toggle("is-zoomed");
      if (deck.classList.contains("is-zoomed")) $(".deck-stage").scrollTop = 0;
    });

    let x0 = null;
    const stage = $(".deck-stage");
    stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      x0 = null;
    }, { passive: true });
  }

  /* ---------------- reveal on scroll ---------------- */
  function bindReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach((i) => io.observe(i));
  }

  /* ---------------- nav + progress ---------------- */
  function bindScroll() {
    const nav = $("#nav");
    const bar = $("#progressBar");
    let ticking = false;
    function update() {
      ticking = false;
      const y = window.scrollY;
      nav.classList.toggle("is-scrolled", y > 8);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(y / h, 1) : 0) + ")";
    }
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------------- go ---------------- */
  renderMarquee();
  renderAbout();
  renderFilters();
  renderCards();
  renderFrameworks();
  renderCapabilities();
  renderTools();
  renderSteps();
  bindDeck();
  bindScroll();
  bindReveal();
  applyFilter();
})();
