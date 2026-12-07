/* ==========================================================================
   script.js — renders content.js into the page and runs the effects.
   No libraries, no tracking, no network calls beyond your own asset files.
   Effects are documented in docs/EFFECTS.md. Tweak them in FX_CONFIG below.
   ========================================================================== */
(() => {
  "use strict";

  const SITE = window.SITE || {};
  const doc = document;
  const root = doc.documentElement;

  /* ------------------------------------------------------ effect switches */
  const FX_CONFIG = {
    heroIntro: true,       // summoning circle draw, panel pop, FIRED stamp slam
    heroParticles: true,   // drifting hearts, spades and sparkles in the hero
    cursorTrail: true,     // little hearts follow the mouse (fine pointers only)
    clickBursts: true,     // confetti burst on main buttons
    cardTilt: true,        // 3D tilt on cast cards
    scrollReveal: true,    // panels "slap" into place as you scroll
    easterEggs: true,      // type "rent" or "soul" anywhere
    particleColors: ["#EF6A9D", "#FFD3E2", "#FFF4EA", "#F4B544"],
  };

  /* --------------------------------------------------------- motion state */
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const store = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
  };
  let calm = store.get("nyxie-calm") === "1";
  const motionOK = () => !reducedQuery.matches && !calm;

  root.classList.add("js");
  if (calm) root.classList.add("calm");
  if (motionOK() && FX_CONFIG.heroIntro) root.classList.add("motion");

  /* --------------------------------------------------------------- utils */
  const $ = (sel, ctx = doc) => ctx.querySelector(sel);
  const $$ = (sel, ctx = doc) => Array.from(ctx.querySelectorAll(sel));
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), SITE);
  const slugify = (s) => s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const initials = (name) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2);

  function el(tag, attrs = {}, ...children) {
    const node = doc.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "html") node.innerHTML = v;
      else if (k === "style") node.style.cssText = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      node.append(c.nodeType ? c : doc.createTextNode(String(c)));
    }
    return node;
  }

  /** Try a list of image URLs in order; call onFail if none load. */
  function loadInto(img, sources, onFail, onOk) {
    const list = sources.filter(Boolean);
    let i = 0;
    const next = () => {
      if (i >= list.length) { onFail && onFail(); return; }
      img.src = list[i++];
    };
    img.addEventListener("error", next);
    img.addEventListener("load", () => onOk && onOk(img), { once: true });
    next();
  }

  /** Styled stand-in shown when art hasn't been added yet. */
  function placeholder(name, opts = {}) {
    const box = el("div", { class: "art-missing", title: opts.path ? `Expected file: ${opts.path}` : null, "data-expected": opts.path || null });
    const inner = el("div");
    if (opts.horns) {
      inner.append(el("div", { html: `<svg viewBox="0 0 200 160" aria-hidden="true"><path d="M60 120 C 30 90, 30 40, 62 12 C 56 50, 66 80, 88 104 Z" fill="#292332"/><path d="M140 120 C 170 90, 170 40, 138 12 C 144 50, 134 80, 112 104 Z" fill="#292332"/><path d="M100 156 C 60 130, 64 98, 84 98 C 92 98, 98 104, 100 112 C 102 104, 108 98, 116 98 C 136 98, 140 130, 100 156 Z" fill="#EF6A9D" stroke="#292332" stroke-width="4"/></svg>` }));
    } else {
      inner.append(el("div", { class: "art-missing__mono" }, opts.mono || initials(name)));
    }
    inner.append(el("span", { class: "art-missing__note" }, opts.note || "Art coming soon"));
    box.append(inner);
    return box;
  }

  /** <img> that swaps itself for a placeholder if the file is missing. */
  function smartImage(src, alt, phName, phOpts = {}, imgAttrs = {}) {
    const frag = el("div", { style: "position:absolute;inset:0" });
    const img = el("img", { alt, loading: "lazy", decoding: "async", ...imgAttrs });
    frag.append(img);
    loadInto(img, Array.isArray(src) ? src : [src], () => {
      img.remove();
      frag.append(placeholder(phName, { path: Array.isArray(src) ? src[0] : src, ...phOpts }));
    });
    return frag;
  }

  const heartSVG = '<svg class="btn-heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 16 2 12.5 2 8.5 2 5.5 4.3 3.5 7 3.5c2 0 3.5 1 5 3 1.5-2 3-3 5-3 2.7 0 5 2 5 5 0 4-3 7.5-10 12.5z"/></svg>';
  const lockSVG = '<svg class="gtab__lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V7a6 6 0 0 1 12 0v3h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1zm2 0h8V7a4 4 0 0 0-8 0z"/></svg>';

  /* ======================================================================
     RENDER
     ====================================================================== */

  // Simple text bindings: data-bind="meta.hook"
  $$("[data-bind]").forEach((n) => { const v = get(n.dataset.bind); if (v) n.textContent = v; else n.remove(); });

  // Play buttons. No URL = clearly pending, never a fake link.
  $$("[data-play]").forEach((slot) => {
    const url = get("meta.playUrl");
    const label = get("meta.playLabel") || "Play on OOC.ai";
    if (url) {
      slot.replaceWith(el("a", { class: "btn", href: url, target: "_blank", rel: "noopener", "data-burst": "" , html: `${heartSVG}<span>${label}</span>` }));
    } else {
      slot.replaceWith(el("span", { class: "btn btn--pending", "aria-disabled": "true", role: "link", title: "The story link hasn't been published yet" },
        el("span", {}, label), el("span", { class: "btn__note" }, "· link coming soon")));
    }
  });

  // Hero art: cut-out → cast portrait → drawn placeholder. Poster overrides.
  (() => {
    const img = $(".hero__art");
    const panel = $("#hero-panel");
    const poster = get("meta.poster");
    const sources = poster ? [poster] : [get("meta.heroArt"), get("meta.heroArtFallback")];
    loadInto(img, sources, () => {
      img.remove();
      panel.append(placeholder("Nyxie", { horns: true, note: "Nyxie art coming soon", path: sources[0] }));
    }, (i) => {
      if (/hero-nyxie/.test(i.currentSrc || i.src)) panel.classList.add("has-cutout");
    });
  })();

  // Ticker (two copies so the loop is seamless; the copy is hidden from AT)
  (() => {
    const track = $(".ticker__track");
    const items = get("ticker") || [];
    const make = (hidden) => items.map((t) => el("span", { class: "ticker__item", "aria-hidden": hidden ? "true" : null }, t));
    track.append(...make(false), ...make(true));
  })();

  // Premise
  (() => {
    const box = $("[data-list='meta.synopsis']");
    (get("meta.synopsis") || []).forEach((p) => box.append(el("p", {}, p)));
    const ul = $("[data-pillars]");
    (get("meta.pillars") || []).forEach((p) => ul.append(el("li", { class: "pillar", "data-reveal": "" }, el("h3", {}, p.title), el("p", {}, p.text))));
    $(".premise__text").setAttribute("data-reveal", "");
  })();

  /* ---------------------------------------------------------------- cast */
  const cast = get("cast") || [];
  (() => {
    const featured = $("[data-cast='featured']");
    const support = $("[data-cast='support']");
    cast.forEach((c, i) => {
      const isFeat = !!c.featured;
      const art = el("div", { class: "card__art", style: `--char:${c.color}` },
        smartImage(c.image, c.alt, c.name, { horns: c.id === "nyxie" && false }));
      if (!isFeat) art.append(el("div", { class: "nameband" }, el("span", { class: "nameband__name" }, c.name), el("span", { class: "nameband__role" }, c.role)));
      const body = el("div", { class: "card__body" },
        isFeat ? el("h3", { class: "card__name" }, c.name) : el("h4", { class: "sr-only" }, `${c.name}, ${c.role}`),
        isFeat ? el("p", { class: "card__role" }, c.role) : null,
        el("p", { class: "card__short" }, c.short),
        el("span", { class: "card__more", "aria-hidden": "true" }, "Open profile"));
      const card = el("article", { class: `card ${isFeat ? "card--featured" : "card--support"} ${c.lead ? "card--lead" : ""}`, "data-reveal": "" , style: `--rv:${i % 2 ? 2 : -2}deg` },
        c.lead ? el("span", { class: "card__badge" }, "Main character") : null,
        art, body,
        el("button", { class: "card__open", "data-profile": c.id, "aria-label": `Open ${c.name}'s profile` }));
      (isFeat ? featured : support).append(card);
    });
  })();

  /* ------------------------------------------------------ profile dialog */
  const profileDlg = $("#profile");
  let profileReturn = null;

  function openProfile(id, opener) {
    const c = cast.find((x) => x.id === id);
    if (!c) return;
    profileReturn = opener || doc.activeElement;
    const inner = $(".profile__inner", profileDlg);
    inner.innerHTML = "";

    const artBox = el("div", { class: "profile__art", style: `--char:${c.color}` }, smartImage(c.image, c.alt, c.name, {}, { loading: "eager" }));
    const info = el("div", { class: "profile__info" });
    info.append(...[
      el("h2", { class: "profile__name", id: "profile-name" }, c.name),
      el("p", { class: "profile__role" }, c.role),
      el("p", {}, c.short),
      c.quote ? el("blockquote", { class: "profile__quote" }, `“${c.quote}”`) : null,
      c.personality?.length ? [el("h3", {}, "Personality"), el("ul", {}, c.personality.map((t) => el("li", {}, t)))] : null,
      c.quirks?.length ? [el("h3", {}, "Quirks"), el("ul", {}, c.quirks.map((t) => el("li", {}, t)))] : null,
      c.relationships?.length ? [el("h3", {}, "Relationships"), el("ul", { class: "rel-list" }, c.relationships.map((r) => el("li", {}, el("b", {}, r.with), el("span", {}, r.text))))] : null,
    ].flat().filter(Boolean));

    if (c.secret) {
      const wrap = el("div", { class: "secret" });
      const btn = el("button", { class: "btn btn--small", "aria-expanded": "false" }, c.secret.button);
      const back = el("div", { class: "secret__face secret__back", "aria-hidden": "true" }, el("h4", {}, c.secret.title), el("p", {}, c.secret.text));
      const front = el("div", { class: "secret__face secret__front" }, el("p", { style: "margin:0;font-weight:700" }, "Everyone assumes they know her story."), btn);
      btn.addEventListener("click", () => {
        wrap.classList.add("is-revealed");
        btn.setAttribute("aria-expanded", "true");
        back.removeAttribute("aria-hidden");
        front.setAttribute("aria-hidden", "true");
        back.setAttribute("tabindex", "-1");
        setTimeout(() => back.focus(), 350);
        burstAt(btn, 26);
      });
      wrap.append(el("div", { class: "secret__card" }, front, back));
      info.append(wrap);
    }

    if (c.emotions?.length) info.append(buildMoods(c, artBox));

    if (c.complimentButton) {
      info.append(el("div", { class: "profile__actions" },
        el("button", { class: "btn btn--small", onclick: (e) => { closeProfile(false); triggerBlueScreen(profileReturn); } , html: `${heartSVG}<span>Tell her she's wonderful company</span>` })));
    }

    inner.append(artBox, info, el("button", { class: "profile__close", "data-close": "", "aria-label": "Close profile", onclick: () => closeProfile() }, "×"));
    profileDlg.showModal();
    info.scrollTop = 0;
    $(".profile__close", profileDlg).focus();
  }

  function closeProfile(restore = true) {
    if (profileDlg.open) profileDlg.close();
    if (restore && profileReturn) profileReturn.focus();
  }
  profileDlg.addEventListener("click", (e) => { if (e.target === profileDlg) closeProfile(); });
  profileDlg.addEventListener("cancel", (e) => { e.preventDefault(); closeProfile(); });
  doc.addEventListener("click", (e) => {
    const b = e.target.closest("[data-profile]");
    if (b) openProfile(b.dataset.profile, b);
  });

  /** Expression switcher. Looks for <emotionsFolder><slug>.png per mood. */
  function buildMoods(c, artBox) {
    const box = el("div", { class: "moods" }, el("h3", { style: "margin-top:0" }, `${c.shortName || c.name.split(" ")[0]}'s moods`));
    const groups = el("div", { class: "moods__groups", role: "group", "aria-label": "Mood groups" });
    const chips = el("div", { class: "moods__chips", role: "group", "aria-label": "Moods" });
    const status = el("p", { class: "sr-only", "aria-live": "polite" });
    box.append(groups, chips, status);

    const show = (name) => {
      $$(".mood-bubble", artBox).forEach((n) => n.remove());
      const path = `${c.emotionsFolder}${slugify(name)}.png`;
      const probe = new Image();
      probe.onload = () => {
        const layer = el("div", { style: "position:absolute;inset:0;z-index:1", class: "mood-pop" }, el("img", { src: path, alt: `${c.name}: ${name}`, style: "width:100%;height:100%;object-fit:cover;object-position:top center" }));
        $$("[data-mood-layer]", artBox).forEach((n) => n.remove());
        layer.dataset.moodLayer = "";
        artBox.append(layer);
      };
      probe.onerror = () => {
        $$("[data-mood-layer]", artBox).forEach((n) => n.remove());
        artBox.append(el("div", { class: "mood-bubble mood-pop", title: `Expected file: ${path}` },
          el("span", { class: "mood-bubble__name" }, name), el("span", { class: "mood-bubble__note" }, "Expression art coming soon")));
      };
      probe.src = path;
      status.textContent = `Showing ${name}`;
    };

    const pickGroup = (g) => {
      $$("button", groups).forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === g.group)));
      chips.innerHTML = "";
      g.items.forEach((name) => chips.append(el("button", { class: "moods__chip", "aria-pressed": "false", onclick: (e) => {
        $$("button", chips).forEach((b) => b.setAttribute("aria-pressed", "false"));
        e.currentTarget.setAttribute("aria-pressed", "true");
        show(name);
      } }, name)));
    };
    c.emotions.forEach((g) => groups.append(el("button", { class: "moods__group", "aria-pressed": "false", onclick: () => pickGroup(g) }, g.group)));
    pickGroup(c.emotions[0]);
    return box;
  }

  /* ---------------------------------------------------------- skill tree */
  (() => {
    const data = get("skills");
    const host = $("[data-skilltree]");
    if (!data) return;
    const readName = $(".skill-readout__name");
    const readText = $(".skill-readout__text");
    host.append(el("div", { class: "skilltree__root" }, data.root));
    const branches = el("div", { class: "skilltree__branches" });
    data.branches.forEach((b) => {
      const list = el("ul", { class: "branch__nodes" });
      b.nodes.forEach((n) => {
        const btn = el("button", { class: `skill tone-${n.tone}`, "aria-pressed": "false" },
          el("span", { class: "skill__name" }, n.name), el("span", { class: "skill__status" }, n.status));
        btn.addEventListener("click", () => {
          $$(".skill", host).forEach((s) => s.setAttribute("aria-pressed", "false"));
          btn.setAttribute("aria-pressed", "true");
          readName.textContent = `${n.name}: ${n.status}`;
          readText.textContent = n.text;
          if (n.action === "bluescreen") setTimeout(() => triggerBlueScreen(btn), 650);
        });
        list.append(el("li", {}, btn));
      });
      branches.append(el("div", { class: "branch", "data-reveal": "" }, el("h3", { class: "branch__name" }, b.name), list));
    });
    host.append(branches);
  })();

  /* ------------------------------------------------------- relationships */
  (() => {
    const host = $("[data-relationships]");
    const linkSVG = '<svg class="rel__link" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 16 2 12.5 2 8.5 2 5.5 4.3 3.5 7 3.5c2 0 3.5 1 5 3 1.5-2 3-3 5-3 2.7 0 5 2 5 5 0 4-3 7.5-10 12.5z"/></svg>';
    (get("relationships") || []).forEach((r) => {
      const player = r.pair.includes("You");
      host.append(el("article", { class: `rel ${player ? "rel--player" : ""}`, "data-reveal": "" },
        el("span", { class: "rel__pin", "aria-hidden": "true" }),
        el("h3", { class: "rel__pair" },
          el("span", { class: "rel__who" }, r.pair[0]),
          el("span", { html: linkSVG }),
          el("span", { class: "rel__who" }, r.pair[1]),
          el("span", { class: "rel__kind" }, r.kind)),
        el("div", { class: "rel__states", "aria-label": "Possible states" },
          r.states.map((s) => el("span", { class: `rel__state ${/romance/i.test(s) ? "rel__state--romance" : ""}` }, s))),
        el("p", {}, r.text)));
    });
  })();

  /* ----------------------------------------------------------- locations */
  (() => {
    const icons = {
      couch: { bg: "#FFD3E2", svg: '<svg viewBox="0 0 64 64"><path d="M8 34v14h48V34"/><path d="M12 34v-8a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v8"/><path d="M8 34a4 4 0 0 1 8 0v6h32v-6a4 4 0 0 1 8 0"/><path d="M12 48v5M52 48v5"/></svg>' },
      door: { bg: "#A6AB91", svg: '<svg viewBox="0 0 64 64"><rect x="18" y="8" width="28" height="48" rx="2"/><circle cx="39" cy="33" r="2.5"/><path d="M26 18h12M26 24h12"/><path d="M10 56h44"/></svg>' },
      coffee: { bg: "#E9C9A6", svg: '<svg viewBox="0 0 64 64"><path d="M12 24h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14z"/><path d="M46 28h4a6 6 0 0 1 0 12h-5"/><path d="M22 8c-2 4 2 6 0 10M30 8c-2 4 2 6 0 10M38 8c-2 4 2 6 0 10"/></svg>' },
      bread: { bg: "#D8CFE0", svg: '<svg viewBox="0 0 64 64"><path d="M10 30c0-9 10-14 22-14s22 5 22 14c0 3-2 5-5 5v15a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V35c-3 0-5-2-5-5z"/><path d="M24 26l4 6M32 24l4 7M40 26l3 5"/></svg>' },
      die: { bg: "#F4B544", svg: '<svg viewBox="0 0 64 64"><path d="M32 6l22 13v26L32 58 10 45V19z"/><path d="M32 6v20M10 19l22 7 22-7M32 26l-14 24h28z"/></svg>' },
      flame: { bg: "#C9667F", svg: '<svg viewBox="0 0 64 64"><path d="M32 58c-12 0-18-8-18-17 0-10 8-14 10-24 6 4 6 10 6 12 2-4 6-8 6-16 8 6 14 16 14 28 0 9-6 17-18 17z"/><path d="M32 58c-5 0-8-3-8-8 0-5 4-7 5-12 3 2 4 5 4 6 1-2 3-3 3-6 3 3 4 7 4 12 0 5-3 8-8 8z"/></svg>' },
    };
    const iconOrder = Object.keys(icons);
    const host = $("[data-locations]");
    (get("locations") || []).forEach((l, i) => {
      const ic = icons[l.icon] || icons[iconOrder[i % iconOrder.length]];
      const art = el("div", { class: "loc__art", style: `--loc:${ic.bg}`, html: ic.svg });
      art.firstChild.setAttribute("aria-hidden", "true");
      if (l.image) {
        const img = el("img", { alt: l.alt || l.name, loading: "lazy" });
        img.addEventListener("error", () => img.remove());
        img.src = l.image;
        art.append(img);
      }
      host.append(el("article", { class: "loc", "data-reveal": "", style: `--rv:${i % 2 ? 3 : -3}deg` }, art,
        el("div", { class: "loc__body" },
          el("h3", { class: "loc__name" }, l.name),
          el("p", { class: "loc__who" }, `Find here: ${l.who.join(", ")}`),
          el("p", { class: "loc__text" }, l.text))));
    });
  })();

  /* ------------------------------------------------------------- gallery */
  const gallery = (() => {
    const G = get("gallery") || { items: [], categories: [] };
    const grid = $("[data-gallery]");
    const tabs = $(".gallery__tabs");
    const toggle = $("#spoiler-toggle");
    const empty = $(".gallery__empty");
    const status = new Map(); // slug -> "ok" | "missing"
    const revealed = new Set(); // individually revealed spoiler tiles
    const spoilerCats = G.spoilerCategories || [];
    let active = "All";

    const cats = ["All", ...G.categories];
    cats.forEach((cat) => {
      const locked = spoilerCats.includes(cat);
      const b = el("button", { class: "gtab", role: "tab", "aria-selected": String(cat === active), "aria-controls": "gallery-grid", "data-cat": cat },
        cat, locked ? el("span", { html: lockSVG, "data-lock": "" }) : null);
      b.addEventListener("click", () => { active = cat; render(); });
      tabs.append(b);
    });
    tabs.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const list = $$(".gtab", tabs);
      const i = list.indexOf(doc.activeElement);
      const n = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
      n.focus(); n.click();
    });
    grid.id = "gallery-grid";
    grid.setAttribute("role", "tabpanel");
    toggle.addEventListener("change", render);

    function visibleItems() {
      const spoilersOn = toggle.checked;
      return G.items.filter((it) => {
        if (active !== "All" && it.category !== active) return false;
        if (!spoilersOn && spoilerCats.includes(it.category)) return false;
        if (G.hidePending && status.get(it.slug) === "missing") return false;
        return true;
      });
    }

    function pendingTile(it) {
      const isSecret = it.spoiler && !revealed.has(it.slug);
      return el("div", { class: "gtile gtile--pending", "data-slug": it.slug, title: `Expected file: ${it.image}` },
        el("span", { class: "gtile__pending-tag" }, "Art in progress"),
        el("span", { class: "gtile__pending-title" }, it.title),
        el("span", { class: "gtile__pending-desc" }, isSecret ? "A surprise. Try asking Mrs. Potts about her younger days." : it.alt));
    }

    function tile(it) {
      if (status.get(it.slug) === "missing") return pendingTile(it);
      const isSecret = it.spoiler && !revealed.has(it.slug);
      const img = el("img", { alt: isSecret ? "Hidden spoiler image" : it.alt, loading: "lazy", decoding: "async" });
      const btn = el("button", { class: `gtile ${isSecret ? "gtile--spoiler" : ""}`, "data-slug": it.slug, "aria-label": isSecret ? `${it.title}: spoiler, press to reveal` : `View ${it.title}` },
        img, el("span", { class: "gtile__label" }, it.title));
      if (isSecret) btn.append(el("span", { class: "gtile__veil" }, el("span", {}, "Spoiler: tap to reveal")));
      img.addEventListener("load", () => status.set(it.slug, "ok"));
      img.addEventListener("error", () => {
        status.set(it.slug, "missing");
        if (G.hidePending) { btn.remove(); checkEmpty(); }
        else btn.replaceWith(pendingTile(it));
      });
      img.src = it.image;
      btn.addEventListener("click", () => {
        if (it.spoiler && !revealed.has(it.slug)) {
          revealed.add(it.slug);
          const fresh = tile(it); btn.replaceWith(fresh); fresh.focus();
          return;
        }
        openLightbox(it.slug, btn);
      });
      return btn;
    }

    function checkEmpty() { empty.hidden = grid.children.length > 0; }

    function render() {
      $$(".gtab", tabs).forEach((t) => {
        t.setAttribute("aria-selected", String(t.dataset.cat === active));
        t.tabIndex = t.dataset.cat === active ? 0 : -1;
        const lock = $("[data-lock]", t);
        if (lock) lock.hidden = toggle.checked;
      });
      grid.setAttribute("aria-label", `${active} images`);
      grid.innerHTML = "";
      if (spoilerCats.includes(active) && !toggle.checked) {
        grid.append(el("div", { class: "gallery__locked" },
          el("h3", {}, "Romance spoilers are hidden"),
          el("p", {}, "These scenes depend on where your story goes. Peek only if you want to know."),
          el("button", { class: "btn btn--small", onclick: () => { toggle.checked = true; render(); } }, "Show romance spoilers")));
        empty.hidden = true;
        return;
      }
      visibleItems().forEach((it) => grid.append(tile(it)));
      checkEmpty();
    }

    /* lightbox */
    const lb = $("#lightbox");
    let lbList = [], lbIndex = 0, lbReturn = null;
    function openLightbox(slug, opener) {
      lbReturn = opener;
      lbList = $$("button.gtile:not(.gtile--spoiler)", grid).map((b) => G.items.find((x) => x.slug === b.dataset.slug)).filter((x) => status.get(x.slug) === "ok");
      lbIndex = Math.max(0, lbList.findIndex((x) => x.slug === slug));
      showLb();
      lb.showModal();
      $("[data-close]", lb).focus();
    }
    function showLb() {
      const it = lbList[lbIndex];
      if (!it) return;
      const media = $(".lightbox__media", lb);
      media.innerHTML = "";
      media.append(el("img", { src: it.image, alt: it.alt }));
      const cap = $(".lightbox__caption", lb);
      cap.innerHTML = "";
      cap.append(el("b", {}, it.title), el("span", {}, it.alt), el("span", { class: "sr-only" }, ` Image ${lbIndex + 1} of ${lbList.length}.`));
      const multi = lbList.length > 1;
      $$("[data-prev],[data-next]", lb).forEach((b) => { b.hidden = !multi; });
    }
    const step = (d) => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLb(); };
    $("[data-prev]", lb).addEventListener("click", () => step(-1));
    $("[data-next]", lb).addEventListener("click", () => step(1));
    $("[data-close]", lb).addEventListener("click", () => lb.close());
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", () => lbReturn && doc.body.contains(lbReturn) && lbReturn.focus());

    render();
    return { render };
  })();

  /* ------------------------------------------------------------ play card */
  $(".play__card").setAttribute("data-reveal", "");

  /* --------------------------------------------------------------- music */
  (() => {
    const m = get("music");
    if (!m || !m.src) return;
    const box = $(".music");
    const audio = $("audio", box);
    const btn = $(".music__btn", box);
    const vol = $(".music__vol input", box);
    audio.src = m.src;
    $(".music__title", box).textContent = m.title || "Music";
    audio.volume = Number(store.get("nyxie-vol") ?? 0.5);
    vol.value = audio.volume;
    box.hidden = false;
    btn.addEventListener("click", () => {
      if (audio.paused) { audio.play().catch(() => {}); } else audio.pause();
    });
    audio.addEventListener("play", () => { btn.setAttribute("aria-pressed", "true"); $(".sr-only", btn).textContent = "Pause music"; });
    audio.addEventListener("pause", () => { btn.setAttribute("aria-pressed", "false"); $(".sr-only", btn).textContent = "Play music"; });
    vol.addEventListener("input", () => { audio.volume = vol.value; store.set("nyxie-vol", vol.value); });
  })();

  /* ======================================================================
     EFFECTS
     ====================================================================== */

  /* ------------------------------------------------------------- shapes */
  function drawShape(ctx, kind, size) {
    ctx.beginPath();
    if (kind === "heart") {
      const s = size / 16;
      ctx.moveTo(0, 5 * s);
      ctx.bezierCurveTo(-8 * s, -1 * s, -6 * s, -9 * s, 0, -4 * s);
      ctx.bezierCurveTo(6 * s, -9 * s, 8 * s, -1 * s, 0, 5 * s);
    } else if (kind === "spade") {
      const s = size / 16;
      ctx.moveTo(0, -7 * s);
      ctx.bezierCurveTo(-9 * s, 0, -6 * s, 6 * s, -1 * s, 3 * s);
      ctx.lineTo(-3 * s, 8 * s); ctx.lineTo(3 * s, 8 * s); ctx.lineTo(1 * s, 3 * s);
      ctx.bezierCurveTo(6 * s, 6 * s, 9 * s, 0, 0, -7 * s);
    } else { // sparkle
      const r = size / 2, k = r * 0.22;
      ctx.moveTo(0, -r); ctx.quadraticCurveTo(k, -k, r, 0); ctx.quadraticCurveTo(k, k, 0, r);
      ctx.quadraticCurveTo(-k, k, -r, 0); ctx.quadraticCurveTo(-k, -k, 0, -r);
    }
    ctx.closePath();
    ctx.fill();
  }
  const pick = (a) => a[(Math.random() * a.length) | 0];

  /* ---------------------------------------------------- hero particles */
  const heroFX = (() => {
    const canvas = $(".hero__particles");
    const hero = $(".hero");
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, parts = [], raf = 0, visible = true;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(46, w / 28));
      while (parts.length < target) parts.push(spawn(true));
      parts.length = target;
    };
    const spawn = (anywhere) => ({
      x: Math.random() * w, y: anywhere ? Math.random() * h : h + 20,
      vy: 0.25 + Math.random() * 0.6, vx: (Math.random() - 0.5) * 0.3,
      size: 6 + Math.random() * 14, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.02,
      kind: pick(["heart", "heart", "spade", "sparkle", "sparkle"]),
      color: pick(FX_CONFIG.particleColors), alpha: 0.25 + Math.random() * 0.5, wob: Math.random() * 6.28,
    });
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.vy; p.wob += 0.02; p.x += p.vx + Math.sin(p.wob) * 0.3; p.rot += p.vr;
        if (p.y < -30) Object.assign(p, spawn(false));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color;
        drawShape(ctx, p.kind, p.size); ctx.restore();
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible && motionOK() && FX_CONFIG.heroParticles) raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, w, h); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
    window.addEventListener("resize", resize);
    resize(); start();
    return { start, stop };
  })();

  /* ------------------------------------------ fx layer: trail + bursts */
  const fx = (() => {
    const canvas = el("canvas", { class: "fx-canvas", "aria-hidden": "true" });
    doc.body.append(canvas);
    const ctx = canvas.getContext("2d");
    let w, h, dpr, parts = [], raf = 0;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); window.addEventListener("resize", resize);
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.life -= p.decay; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
        drawShape(ctx, p.kind, p.size * (0.6 + p.life * 0.4)); ctx.restore();
      }
      raf = parts.length ? requestAnimationFrame(frame) : 0;
    };
    const add = (p) => { parts.push(p); if (!raf) raf = requestAnimationFrame(frame); };
    const burst = (x, y, n = 18) => {
      if (!motionOK()) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 5;
        add({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, g: 0.15, size: 8 + Math.random() * 10,
          rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, kind: pick(["heart", "spade", "sparkle"]),
          color: pick(FX_CONFIG.particleColors), life: 1, decay: 0.018 + Math.random() * 0.012 });
      }
    };
    let last = 0;
    if (finePointer && FX_CONFIG.cursorTrail) {
      window.addEventListener("pointermove", (e) => {
        if (!motionOK() || e.pointerType !== "mouse") return;
        const now = performance.now();
        if (now - last < 45) return; last = now;
        add({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.6, vy: -0.4 - Math.random() * 0.5, g: -0.01,
          size: 7 + Math.random() * 5, rot: (Math.random() - 0.5) * 0.6, vr: 0, kind: Math.random() < 0.8 ? "heart" : "sparkle",
          color: pick(["#EF6A9D", "#EF6A9D", "#F4B544"]), life: 0.9, decay: 0.03 });
      }, { passive: true });
    }
    return { burst };
  })();

  function burstAt(node, n) {
    const r = node.getBoundingClientRect();
    fx.burst(r.left + r.width / 2, r.top + r.height / 2, n);
  }
  if (FX_CONFIG.clickBursts) {
    doc.addEventListener("click", (e) => {
      const b = e.target.closest(".btn:not(.btn--pending), [data-burst]");
      if (b) fx.burst(e.clientX || b.getBoundingClientRect().left, e.clientY || b.getBoundingClientRect().top, 16);
    });
  }

  /* ----------------------------------------------------- hero intro */
  (() => {
    const go = () => {
      root.classList.add("is-loaded");
      if (!root.classList.contains("motion")) return;
      setTimeout(() => {
        const hero = $(".hero");
        hero.classList.add("is-shaking");
        setTimeout(() => hero.classList.remove("is-shaking"), 450);
        burstAt($(".stamp"), 30);
      }, 2300);
    };
    const fontsReady = doc.fonts ? Promise.race([doc.fonts.ready, new Promise((r) => setTimeout(r, 900))]) : Promise.resolve();
    fontsReady.then(() => requestAnimationFrame(go));
  })();

  /* ------------------------------------------------------- card tilt */
  if (FX_CONFIG.cardTilt && finePointer) {
    $$(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (!motionOK()) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${x * 8}deg`);
        card.style.setProperty("--rx", `${-y * 8}deg`);
      });
      card.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
    });
  }

  /* --------------------------------------------------- scroll reveal */
  (() => {
    const items = $$("[data-reveal]");
    if (!FX_CONFIG.scrollReveal || !motionOK() || !("IntersectionObserver" in window)) {
      items.forEach((n) => n.classList.add("is-in")); return;
    }
    root.classList.add("motion");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (!e.isIntersecting) return;
        setTimeout(() => e.target.classList.add("is-in"), i * 70);
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach((n) => io.observe(n));
  })();

  /* ------------------------------------- progress tail + current nav */
  (() => {
    const bar = $(".tail-progress__bar");
    let ticking = false;
    const update = () => {
      const max = doc.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();

    const links = $$(".site-nav__links a");
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => { a.classList.remove("is-current"); a.removeAttribute("aria-current"); });
        const a = map.get(e.target.id);
        if (a) { a.classList.add("is-current"); a.setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => io.observe(s));
  })();

  /* --------------------------------------------------------- mobile nav */
  (() => {
    const btn = $(".site-nav__toggle");
    const list = $("#nav-links");
    const set = (open) => { btn.setAttribute("aria-expanded", String(open)); list.classList.toggle("is-open", open); };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    list.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    doc.addEventListener("keydown", (e) => { if (e.key === "Escape" && list.classList.contains("is-open")) { set(false); btn.focus(); } });
  })();

  /* --------------------------------------------------------- calm mode */
  (() => {
    const btn = $("#calm-toggle");
    const sync = () => btn.setAttribute("aria-pressed", String(calm));
    sync();
    btn.addEventListener("click", () => {
      calm = !calm;
      store.set("nyxie-calm", calm ? "1" : "0");
      root.classList.toggle("calm", calm);
      sync();
      if (calm) heroFX.stop(); else heroFX.start();
      toast("Calm mode " + (calm ? "on" : "off"), calm ? "Particles, trails and big motion are switched off." : "Chaos restored.");
    });
    reducedQuery.addEventListener?.("change", () => { if (!motionOK()) heroFX.stop(); else heroFX.start(); });
  })();

  /* ------------------------------------------------------------- toast */
  function toast(title, text, ms = 4200) {
    const t = el("div", { class: "toast", role: "status" }, el("b", {}, title), el("p", {}, text));
    $(".toast-zone").append(t);
    setTimeout(() => { t.classList.add("is-leaving"); setTimeout(() => t.remove(), 320); }, ms);
  }

  /* -------------------------------------------------------- blue screen */
  const bsod = $("#bsod");
  let bsodReturn = null, bsodTimer = 0;
  function triggerBlueScreen(opener) {
    bsodReturn = opener && doc.body.contains(opener) ? opener : $("[data-profile='nyxie']");
    const pct = $("[data-pct]", bsod);
    const btn = $(".bsod__btn", bsod);
    pct.textContent = "0";
    bsod.hidden = false;
    bsod.classList.remove("is-on"); void bsod.offsetWidth; bsod.classList.add("is-on");
    doc.body.style.overflow = "hidden";
    btn.focus();
    let n = 0;
    clearInterval(bsodTimer);
    bsodTimer = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * (n > 80 ? 3 : 11)));
      pct.textContent = String(n);
      if (n >= 100) clearInterval(bsodTimer);
    }, motionOK() ? 160 : 30);
  }
  function closeBlueScreen() {
    if (bsod.hidden) return;
    clearInterval(bsodTimer);
    bsod.hidden = true;
    doc.body.style.overflow = "";
    if (bsodReturn) bsodReturn.focus();
    toast("Nyxie has restarted", "She'd like you to know she is fine. Completely fine. Please never do that again. (Do it again.)", 5200);
  }
  $(".bsod__btn", bsod).addEventListener("click", closeBlueScreen);
  bsod.addEventListener("keydown", (e) => {
    if (e.key === "Tab") { e.preventDefault(); $(".bsod__btn", bsod).focus(); return; }
    if (e.key === "Escape" || e.key === "Enter" || e.key === " " || e.key.length === 1) { e.preventDefault(); closeBlueScreen(); }
  });
  bsod.addEventListener("click", (e) => { if (e.target === bsod || e.target.closest(".bsod__inner")) closeBlueScreen(); });

  /* -------------------------------------------------------- easter eggs */
  if (FX_CONFIG.easterEggs) {
    const eggs = {
      rent: ["A note from Graham Pike", "For the last time: rent is payable by bank transfer. Not in souls, not in blood, not in 'favours'. Thank you."],
      soul: ["Hell HR", "Soul-related enquiries are no longer handled for this employee. Please see your termination notice."],
      hire: ["Owen, probably", "Honestly? She's great with customers. They love being insulted."],
    };
    let buf = "";
    doc.addEventListener("keydown", (e) => {
      if (e.target.closest("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-8);
      for (const [word, [t, m]] of Object.entries(eggs)) {
        if (buf.endsWith(word)) { toast(t, m); buf = ""; }
      }
    });
  }
})();
