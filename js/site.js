/* Studio Jorian - page scripts. Content lives in data.js. */
(function () {
  "use strict";
  var S = window.SITE || {}, WORKS = window.WORKS || [], TABS = window.MEDIA_TABS || [];
  var ARCH = window.ARCHIVE || { items: [] }, POSTS = window.POSTS || [];
  var page = document.body.getAttribute("data-page");
  var C = window.CONTENT || {}, BUSINESS = C.business || {};
  /* content.js (made from your spreadsheet) overrides the fields of works and archive photos that have the same id. */
  function applyContent(list, over) {
    (list || []).forEach(function (w) {
      var c = (over || {})[w.id];
      if (c) for (var k in c) if (c[k] !== "" && c[k] != null) w[k] = c[k];
    });
  }
  /* Works added through the spreadsheet (tools/import_content.py) are listed newest first, before the built-in ones. */
  (C.newWorks || []).slice().reverse().forEach(function (w) { WORKS.unshift(w); });
  applyContent(WORKS, C.works);
  applyContent(ARCH.items, C.archive);
  /* ?preview=all (or =objects) adds clearly labelled stand-ins so pages that are still empty can be judged. */
  var PREVIEW = /[?&]preview=(all|objects)\b/.test(location.search), PREVIEW_ALL = /[?&]preview=all\b/.test(location.search);
  /* Phasing: things marked `later: true` in data.js stay hidden until window.PHASE.later is true (the preview shows them). */
  var LATER_ON = !!(window.PHASE && window.PHASE.later) || PREVIEW;
  function kept(x) { return LATER_ON || !x.later; }
  if (!LATER_ON) {
    var laterMedia = {};
    TABS.forEach(function (t) { if (t.later) laterMedia[t.value] = true; });
    TABS = window.MEDIA_TABS = TABS.filter(kept);
    window.COLLECTIONS = (window.COLLECTIONS || []).filter(kept);
    if (window.COMMISSIONS && window.COMMISSIONS.kinds) window.COMMISSIONS.kinds = window.COMMISSIONS.kinds.filter(kept);
    WORKS = window.WORKS = WORKS.filter(function (w) { return !laterMedia[w.medium]; });
  }
  var ph = function (t, c, w, h) { return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><rect width="100%" height="100%" fill="' + c + '"/><text x="50%" y="50%" fill="#1b1f22" font-family="sans-serif" font-size="' + Math.round(w / 16) + '" text-anchor="middle">' + t + '</text></svg>'); };
  if (PREVIEW) {
    var mk = function (id, title, med, c, w, h, extra) {
      var o = { id: id, title: title, medium: med, thumb: ph("Photo to come", c, w, h), image: ph("Photo to come", c, w, h), w: w, h: h, hue: 0, sat: 0, lum: 0.5, color: c, size: "", year: "", description: "", alt: "Stand-in for a photo of " + title + "." };
      for (var k in extra) o[k] = extra[k];
      return o;
    };
    var view = function (t, c) { return { image: ph(t, c, 800, 600), thumb: ph(t, c, 120, 120), caption: t + " (stand-in)" }; };
    window.WORKS = WORKS = WORKS.concat([
      mk("x-chair", "Sample: chair", "Woodwork", "#d9b48a", 800, 600, { materials: "Oak, oiled (example)", size: "80 x 45 x 45 cm (example)", status: "available", price: "Price here", details: [view("Side view", "#cfa97e"), view("Back view", "#c49f73"), view("Joint detail", "#e0bf98")], description: "A description of the piece goes here. Several photos show it from different sides." }),
      mk("x-lamp", "Sample: lamp", "Design object", "#c9b8e0", 600, 800, { materials: "Brass, glass (example)" }),
      mk("x-bust", "Sample: statue", "Sculpture", "#cfd4da", 600, 800, { materials: "Plaster (example)" }),
      mk("x-shirt", "Sample: shirt", "Clothing", "#a9c3dc", 700, 800, { materials: "Organic cotton (example)", description: "Clothing would show sizes and a small-run note here." }),
      mk("x-frame", "Sample: frame", "Frame", "#b9bfd3", 800, 640, { materials: "Walnut (example)" }),
      mk("x-print", "Sample: art print", "Print", "#dfe2f0", 640, 800, { materials: "Giclee on cotton paper (example)", price: "Price here" })
    ]);
    if (PREVIEW_ALL) {
      var tr = WORKS.filter(function (w) { return w.id === "terrace"; })[0];
      if (tr) { tr.stage = "in progress"; tr.updated = "28 November 2026 (example)"; tr.framed = "Framed in oak, made by me (example)"; tr.price = "Price here"; tr.status = "available"; tr.size = "60 x 80 cm (example)"; tr.year = "2026 (example)"; tr.description = "A sample description. It would say what the work shows, what it is made of, and what it means to you."; }
    }
  }
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- small helpers ---------- */
  function el(tag, attrs) {
    var n = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) n.append(arguments[i]);
    return n;
  }
  function store(k, v) {
    try { if (v === undefined) return window.localStorage.getItem(k); window.localStorage.setItem(k, v); } catch (e) { return null; }
    return null;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function isSample(w) { return !!(w.cover && w.cover.sample); }
  function mediumColor(m) {
    var t = (window.MEDIA_TABS || []).filter(function (x) { return x.value === m; })[0];
    return t && t.color ? t.color : "";
  }
  function gem(m) {
    var c = mediumColor(m), g = el("span", { class: "gem", "aria-hidden": "true" });
    if (c) g.style.setProperty("--c", c);
    return g;
  }
  function workHref(w) { return "artwork.html?id=" + encodeURIComponent(w.id) + (PREVIEW ? "&preview=" + (PREVIEW_ALL ? "all" : "objects") : ""); }
  function igUrl() { return "https://www.instagram.com/" + encodeURIComponent(S.instagram) + "/"; }
  function paragraphs(text) {
    return String(text || "").split(/\n\s*\n/).filter(Boolean).map(function (t) {
      var p = el("p"), re = /\[([^\]]+)\]\(([^)]+)\)/g, last = 0, m;   // [text](link) is turned into a link
      t = t.trim();
      while ((m = re.exec(t))) { p.append(document.createTextNode(t.slice(last, m.index)), el("a", { href: m[2], text: m[1] })); last = re.lastIndex; }
      p.append(document.createTextNode(t.slice(last)));
      return p;
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl && S.year) yearEl.textContent = S.year;
  var social = document.getElementById("footer-social");
  if (social) {
    if (S.instagram) social.append(el("a", { href: igUrl(), rel: "noopener", text: "Instagram" }));
    if (S.spotify) social.append(el("a", { href: S.spotify, rel: "noopener", text: "Spotify" }));
    if (S.email) social.append(el("a", { href: "mailto:" + S.email, text: "Email" }));
  }
  var hasBusiness = ["name", "kvk", "vat", "address", "phone", "payment", "shipping", "returns", "defects", "commissions", "complaints", "terms"].some(function (k) { return BUSINESS[k]; });
  var rights = document.querySelector('.site-footer a[href="rights.html"]');
  if (rights && (hasBusiness || PREVIEW_ALL)) rights.after(el("a", { href: "info.html", text: "Shipping and returns" }));

  /* ---------- work in progress marker ---------- */
  function isWip(w) { return /progress/i.test(w.stage || ""); }
  function wipBadge() { return el("span", { class: "wip-badge", text: "In progress" }); }

  /* ---------- work: tabs and grid ---------- */
  function figure(w) {
    var img = el("img", { src: w.thumb, alt: w.alt || w.title, width: w.w, height: w.h, loading: "lazy" });
    var meta = isSample(w) ? "Album cover, sample" : w.medium;
    var cap = el("figcaption", {}, el("span", { class: "cap-title", text: w.title }), el("span", { class: "cap-meta" }, gem(w.medium), document.createTextNode(meta)));
    var a = el("a", { href: workHref(w) }, img, cap);
    if (isWip(w)) a.insertBefore(wipBadge(), img);
    return el("figure", { class: "work" + (isWip(w) ? " is-wip" : "") }, a);
  }

  /* "Paintings" is a combined tab: oil, watercolor and mixed media together. */
  var PAINTING_MEDIA = ["Oil painting", "Watercolor", "Mixed media"];
  function inTab(w, v) { return v === "Paintings" ? PAINTING_MEDIA.indexOf(w.medium) >= 0 : w.medium === v; }
  function tabList() {
    var list = [{ label: "All", value: null }, { label: "Paintings", value: "Paintings", color: "#1b1f22", text: "#ffffff" }];
    TABS.forEach(function (t) { list.push(t); });
    WORKS.forEach(function (w) {
      if (w.medium && !list.some(function (t) { return t.value === w.medium; })) list.push({ label: w.medium, value: w.medium });
    });
    return list.filter(function (t) {
      return t.value === null || WORKS.some(function (w) { return inTab(w, t.value) && !isSample(w); }) || (t.value === "Album cover" && WORKS.some(function (w) { return w.medium === t.value; }));
    });
  }

  function initWork() {
    var tabsEl = document.getElementById("tabs"), grid = document.getElementById("grid");
    var tabs = tabList(), buttons = [], current = null, stage = "all";
    var hash = decodeURIComponent(location.hash.slice(1));
    if (hash && tabs.some(function (t) { return t.value === hash; })) current = hash;

    function show() {
      grid.textContent = "";
      grid.className = "grid" + (current === "Album cover" ? " covers" : "");
      var list = WORKS.filter(function (w) { return current === null ? !isSample(w) : inTab(w, current); })
        .filter(function (w) { return stage === "all" || (stage === "wip") === isWip(w); });
      if (!list.length) grid.append(el("p", { class: "empty", text: "Nothing here yet." }));
      list.forEach(function (w) { grid.append(figure(w)); });
      buttons.forEach(function (b) { b.el.setAttribute("aria-pressed", String(b.value === current)); });
    }
    tabs.forEach(function (t) {
      var b = el("button", { type: "button", text: t.label, "aria-pressed": "false" });
      if (t.color) { b.style.setProperty("--c", t.color); b.style.setProperty("--t", t.text || "#fff"); }
      b.addEventListener("click", function () {
        current = t.value;
        try { history.replaceState(null, "", current === null ? location.pathname + location.search : "#" + encodeURIComponent(current)); } catch (e) { /* not essential */ }
        show();
      });
      buttons.push({ el: b, value: t.value });
      tabsEl.append(el("li", {}, b));
    });
    if (WORKS.some(function (w) { return isWip(w) && !isSample(w); })) {
      var bar = el("div", { class: "stagebar", role: "group", "aria-label": "Show" }), sb = [];
      [["all", "All"], ["done", "Finished"], ["wip", "In progress"]].forEach(function (o) {
        var b = el("button", { type: "button", text: o[1], "aria-pressed": String(o[0] === "all") });
        b.addEventListener("click", function () { stage = o[0]; sb.forEach(function (x) { x[1].setAttribute("aria-pressed", String(x[0] === stage)); }); show(); });
        sb.push([o[0], b]); bar.append(b);
      });
      tabsEl.parentNode.insertBefore(bar, tabsEl.nextSibling);
    }
    show();
  }

  /* ---------- single artwork ---------- */
  function initArtwork() {
    var root = document.getElementById("artwork");
    var id = new URLSearchParams(location.search).get("id");
    var i = WORKS.findIndex(function (w) { return w.id === id; });
    if (i < 0) {
      root.className = "page";
      root.append(el("h1", { text: "Work not found" }), el("p", {}, el("a", { href: "work.html", text: "Back to all work" })));
      document.title = "Work not found | " + S.name;
      return;
    }
    var w = WORKS[i];
    var group = WORKS.filter(function (x) { return !!x.cover === !!w.cover && (!isSample(x) || isSample(w)); });
    var start = group.indexOf(w), current = -1;
    var head = document.querySelector(".site-header");
    root.classList.add("gallery");

    /* left: a reel of pictures that snaps one work at a time. right: one card that stays put while its text changes. */
    var details = el("div", { class: "details" });
    var reel = el("div", { class: "reel", tabindex: "0", role: "region", "aria-label": "Works. Swipe or scroll up and down to move between them." });
    function makeSlide(x, copy) {
      var stage = x.cover ? coverStage(x) : paintingStage(x, details);
      var slide = el("section", { class: "slide", "data-id": x.id, "aria-label": x.title }, stage);
      if (copy) { slide.setAttribute("aria-hidden", "true"); slide.setAttribute("inert", ""); }
      return slide;
    }
    var slides = group.map(function (x) { return makeSlide(x, false); });
    /* it loops: a copy of the last work sits above the first, and a copy of the first below the last.
       Landing on a copy jumps (unseen) to the real one, so scrolling up from 1 reaches the last, and the other way round. */
    var loop = group.length > 1;
    var all = slides.slice();
    if (loop) {
      all.unshift(makeSlide(group[group.length - 1], true));
      all.push(makeSlide(group[0], true));
    }
    all.forEach(function (s) { reel.append(s); });
    var lead = loop ? 1 : 0;
    var card = el("aside", { class: "label", "aria-label": "About this work" });
    var counter = el("span", { class: "counter" });
    var pager = el("nav", { class: "pager", "aria-label": "More work" }, el("a", { href: "#", text: "All work" }), counter);
    details.append(card, pager);
    root.append(reel, details);

    function size() {
      root.style.setProperty("--head-h", (head ? head.offsetHeight : 72) + "px");
      root.style.setProperty("--slide-h", reel.clientHeight + "px");
    }
    function goTo(n, instant) {
      n = Math.max(-lead, Math.min(group.length - 1 + lead, n));
      reel.scrollTo({ top: all[n + lead].offsetTop, behavior: instant || reduce ? "auto" : "smooth" });
    }
    function unwrap() {
      if (!loop) return;
      var k = Math.round(reel.scrollTop / reel.clientHeight);
      if (k === 0) reel.scrollTo({ top: all[group.length].offsetTop, behavior: "auto" });
      else if (k === all.length - 1) reel.scrollTo({ top: all[1].offsetTop, behavior: "auto" });
    }
    var restTimer = null, pending = null;
    reel.addEventListener("scroll", function () { clearTimeout(restTimer); restTimer = setTimeout(function () { pending = null; unwrap(); }, 150); }, { passive: true });
    /* keys: one work per press, and quick repeated presses keep adding up instead of being lost while it glides */
    reel.addEventListener("keydown", function (e) {
      var step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, " ": e.shiftKey ? -1 : 1 }[e.key];
      if (!step || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      pending = (pending === null ? current : pending) + step;
      goTo(pending);
    });
    function setActive(n) {
      if (n === current) return;
      current = n;
      var x = group[n];
      document.title = x.title + " | " + S.name;
      try { history.replaceState(null, "", workHref(x)); } catch (err) { /* some browsers refuse on file:// */ }
      var fresh = buildCard(x);
      card.replaceChildren.apply(card, Array.prototype.slice.call(fresh.childNodes));
      card.setAttribute("data-kind", x.cover ? "cover" : "painting");
      pager.firstChild.setAttribute("href", "work.html#" + encodeURIComponent(x.medium || ""));
      counter.textContent = group.length > 1 ? (n + 1) + " / " + group.length : "";
      card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
    }
    size();
    window.addEventListener("resize", function () { size(); goTo(current, true); });
    setActive(start);
    goTo(start, true);
    try { reel.focus({ preventScroll: true }); } catch (err) { /* not essential */ }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) setActive(((all.indexOf(e.target) - lead) % group.length + group.length) % group.length);
        });
      }, { root: reel, threshold: 0.6 });
      all.forEach(function (s) { io.observe(s); });
    }

    /* swiping the picture to the left opens this work's own Instagram post, if its link is known */
    var t0 = null;
    reel.addEventListener("touchstart", function (e) { t0 = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    reel.addEventListener("touchend", function (e) {
      if (!t0 || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - t0.x, dy = e.changedTouches[0].clientY - t0.y;
      t0 = null;
      var x = group[current];
      if (dx < -90 && Math.abs(dx) > Math.abs(dy) * 2 && !x.cover && igPost(x)) window.open(igPost(x), "_blank", "noopener");
    }, { passive: true });
  }

  function igPost(w) { return /^https:\/\/(www\.)?instagram\.com\//.test(w.instagram || "") ? w.instagram : ""; }

  function buildCard(w) {
    var c = w.cover || {};
    var label = el("div", {});
    label.append(el("p", { class: "label-maker", text: w.cover ? "Cover art by " + S.name : S.name }));
    label.append(el("h1", { class: "work-title", text: w.title }));
    if (c.artist || c.album) label.append(el("p", { class: "label-line", text: [c.artist, c.album].filter(Boolean).join(", ") }));
    var line = [w.medium, w.year || c.year].filter(Boolean).join(", ");
    if (line) label.append(el("p", { class: "label-line", text: line }));
    if (w.materials) label.append(el("p", { class: "label-line", text: w.materials }));
    if (w.size) label.append(el("p", { class: "label-line", text: w.size }));
    if (w.framed) label.append(el("p", { class: "label-line", text: w.framed === true ? "Comes framed." : String(w.framed) }));
    var desc = el("div", { class: "desc" });
    paragraphs(w.description).forEach(function (p) { desc.append(p); });
    if (isSample(w)) {
      desc.append(el("p", { class: "note", text: "Sample only: the night cabin painting cropped square, to show how the viewer works. Real covers will appear here." }));
    }
    if (desc.childNodes.length) label.append(desc);
    var STATUS = { "available": "Available", "reserved": "Reserved", "sold": "Sold", "not for sale": "Not for sale" };
    var offer = [window.SHOW_PRICES === false ? "" : w.price, STATUS[w.status]].filter(Boolean).join(". ");
    var acts = el("div", { class: "label-acts" });
    if (offer) acts.append(el("p", { class: "label-price", text: offer }));
    if (isWip(w)) acts.append(el("p", { class: "label-line wip-line", text: "Work in progress." + (w.updated ? " Last updated " + w.updated + "." : "") }));
    if (w.print && !isWip(w)) {
      acts.append(el("p", { class: "label-line" }, el("a", { href: "posters.html", text: "Also available as a poster" })));
    }
    if (c.listen) acts.append(el("p", { class: "label-line" }, el("a", { href: c.listen, rel: "noopener", text: "Listen on Spotify" })));
    if (!isSample(w) && S.email) {
      var subject = (w.cover ? "Question about the cover: " : "Question about: ") + w.title;
      acts.append(el("p", { class: "label-line" }, el("a", { href: "mailto:" + S.email + "?subject=" + encodeURIComponent(subject), text: w.print || w.price || w.status === "available" ? "Ask about this work" : "Ask about this work or a similar one" })));
    }
    if (!isSample(w) && igPost(w)) acts.append(el("p", { class: "label-line" }, el("a", { href: igPost(w), rel: "noopener", target: "_blank", text: "See this work on Instagram" })));
    if (!isSample(w) && S.instagram) acts.append(el("p", { class: "label-line" }, el("a", { href: "https://ig.me/m/" + encodeURIComponent(S.instagram), rel: "noopener", target: "_blank", text: "Ask on Instagram" })));
    if (acts.childNodes.length) label.append(acts);
    return label;
  }

  /* ---------- hover enlargement: shown in the card's place, never on the picture itself ---------- */
  function attachZoom(stage, img, w, host) {
    var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!canHover || !canHover.matches || !host) return;
    img.classList.add("zoomable");
    var pane = null;
    function show(ev) {
      if (window.innerWidth <= 860) return;
      var box = host.getBoundingClientRect();
      var size = Math.min(460, box.width - 40, box.height - 40);
      if (size < 220) return;
      pane = el("div", { class: "zoom-pane", "aria-hidden": "true" });
      pane.style.cssText = "width:" + size + "px;height:" + size + "px;background-image:url('" + w.image + "')";
      pane._size = size;
      host.append(pane);
      host.classList.add("zooming");
      move(ev);
    }
    function move(ev) {
      if (!pane) return;
      var rect = img.getBoundingClientRect(), size = pane._size;
      var f = Math.min(3, Math.max(1.8, (img.naturalWidth || rect.width) / rect.width));
      var x = Math.max(0, Math.min(rect.width, ev.clientX - rect.left)), y = Math.max(0, Math.min(rect.height, ev.clientY - rect.top));
      pane.style.backgroundSize = rect.width * f + "px " + rect.height * f + "px";
      pane.style.backgroundPosition = (size / 2 - x * f) + "px " + (size / 2 - y * f) + "px";
    }
    function hide() { if (pane) { pane.remove(); pane = null; host.classList.remove("zooming"); } }
    img.addEventListener("mouseenter", show);
    img.addEventListener("mousemove", move);
    img.addEventListener("mouseleave", hide);
    var reelEl = stage.closest(".reel");
    if (reelEl) reelEl.addEventListener("scroll", hide, { passive: true });
  }

  /* ---------- painting on the wall, with optional detail views ---------- */
  function paintingStage(w, host) {
    var details = (w.details || []).filter(function (d) { return d && d.image; });
    var stage = el("div", { class: "stage" });
    var img = el("img", { src: w.image, alt: w.alt || w.title, loading: "lazy", decoding: "async" });
    stage.append(img);
    if (!details.length) {
      if (w.zoom) attachZoom(stage, img, w, host);
      return stage;
    }
    stage.classList.add("has-details");
    var cap = el("p", { class: "detail-cap", "aria-live": "polite" });
    var views = [{ image: w.image, thumb: w.thumb, alt: w.alt || w.title, caption: "", label: "Whole work" }]
      .concat(details.map(function (d, i) { return { image: d.image, thumb: d.thumb || d.image, alt: d.alt || d.caption || (w.title + ", detail " + (i + 1)), caption: d.caption || "", label: "Detail " + (i + 1) }; }));
    var strip = el("ul", { class: "detail-strip", "aria-label": "Whole work and details" });
    var buttons = views.map(function (v, i) {
      var b = el("button", { type: "button", "aria-pressed": i === 0 ? "true" : "false", "aria-label": v.label }, el("img", { src: v.thumb, alt: "" }));
      b.addEventListener("click", function () {
        img.src = v.image; img.alt = v.alt; cap.textContent = v.caption;
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
      strip.append(el("li", {}, b));
      return b;
    });
    stage.append(cap, strip);
    return stage;
  }

  /* ---------- album cover viewer: tilts with the pointer or a finger, with a record or CD half out ---------- */
  function coverStage(w) {
    var c = w.cover || {};
    var viewer = el("div", {
      class: "viewer", tabindex: "0", role: "group",
      "aria-label": "Album cover. Move the pointer over it, or touch and drag, to tilt it. The arrow keys also tilt it."
    });
    var assembly = el("div", { class: "assembly", "data-mode": "cover" });
    var scene = el("div", { class: "scene" });
    var vinyl = el("div", { class: "disc vinyl", "aria-hidden": "true" });
    vinyl.style.setProperty("--label", c.label || "#c9b36a");
    var cd = el("div", { class: "disc cd", "aria-hidden": "true" });
    var sleeve = el("div", { class: "sleeve" }, el("img", { src: w.image, alt: w.alt || w.title, draggable: "false" }));
    scene.append(vinyl, cd, sleeve);
    assembly.append(scene);
    viewer.append(assembly);

    var modes = el("div", { class: "modes", role: "group", "aria-label": "Show the cover as" });
    [["cover", "Cover"], ["vinyl", "Vinyl"], ["cd", "CD"]].forEach(function (m) {
      var b = el("button", { type: "button", text: m[1], "aria-pressed": m[0] === "cover" ? "true" : "false" });
      b.addEventListener("click", function () {
        assembly.setAttribute("data-mode", m[0]);
        Array.prototype.forEach.call(modes.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
      modes.append(b);
    });
    var hint = el("p", { class: "hint", text: reduce ? "" : "Move over the cover, or touch and drag, to tilt it." });
    tilt(viewer, assembly);
    return el("div", { class: "stage cover-stage" }, viewer, modes, hint);
  }

  function tilt(viewer, assembly) {
    if (reduce) return;
    var MAX = 17, px = 0, py = 0, tx = 0, ty = 0, raf = 0, down = false;
    function apply() {
      viewer.style.setProperty("--ry", (px * MAX).toFixed(2) + "deg");
      viewer.style.setProperty("--rx", (-py * MAX).toFixed(2) + "deg");
      viewer.style.setProperty("--gx", ((px + 1) * 50).toFixed(1) + "%");
      viewer.style.setProperty("--gy", ((py + 1) * 50).toFixed(1) + "%");
      viewer.style.setProperty("--sheen", (30 + px * 60).toFixed(1) + "deg");
    }
    function frame() {
      px += (tx - px) * 0.16; py += (ty - py) * 0.16;
      if (Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002) { apply(); raf = requestAnimationFrame(frame); }
      else { px = tx; py = ty; apply(); raf = 0; }
    }
    function go() { if (!raf) raf = requestAnimationFrame(frame); }
    function aim(e) {
      var r = assembly.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
      go();
    }
    function rest() { tx = 0; ty = 0; go(); }
    viewer.addEventListener("pointerdown", function (e) {
      down = true;
      if (e.pointerType !== "mouse") { try { viewer.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } }
      aim(e);
    });
    viewer.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse" || down) aim(e); });
    viewer.addEventListener("pointerup", function (e) { down = false; if (e.pointerType !== "mouse") rest(); });
    viewer.addEventListener("pointercancel", function () { down = false; rest(); });
    viewer.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") rest(); });
    viewer.addEventListener("keydown", function (e) {
      var s = 0.4;
      if (e.key === "ArrowLeft") tx = clamp(tx - s, -1, 1);
      else if (e.key === "ArrowRight") tx = clamp(tx + s, -1, 1);
      else if (e.key === "ArrowUp") ty = clamp(ty - s, -1, 1);
      else if (e.key === "ArrowDown") ty = clamp(ty + s, -1, 1);
      else if (e.key === "Escape" || e.key === "Home") { tx = 0; ty = 0; }
      else return;
      e.preventDefault();
      go();
    });
    apply();
  }

  /* ---------- horizontal slider: native scrolling and swiping, plus previous/next buttons ---------- */
  function slider(items) {
    var wrap = el("div", { class: "slider" });
    var track = el("div", { class: "slider-track", tabindex: "0", role: "group", "aria-label": "Scroll sideways to see more" });
    items.forEach(function (i) { track.append(i); });
    var prev = el("button", { type: "button", class: "slider-btn slider-prev", "aria-label": "Show earlier works", text: "\u2039" });
    var next = el("button", { type: "button", class: "slider-btn slider-next", "aria-label": "Show more works", text: "\u203A" });
    function step(d) { track.scrollBy({ left: d * Math.max(200, track.clientWidth * 0.8), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      prev.hidden = track.scrollLeft <= 2; next.hidden = track.scrollLeft >= max;
      wrap.classList.toggle("has-more", max > 0);
    }
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    track.querySelectorAll("img").forEach(function (im) { im.addEventListener("load", update); });
    wrap.append(track, prev, next);
    setTimeout(update, 0);
    return wrap;
  }

  /* ---------- collections ---------- */
  function initCollections() {
    var groups = window.COLLECTIONS || [];
    var root = document.getElementById("collections");
    groups.forEach(function (g) {
      var list = WORKS.filter(function (w) { return !isSample(w) && g.media.indexOf(w.medium) >= 0; });
      var sec = el("section", { class: "coll coll-" + (g.size || "s") + (list.length ? "" : " is-empty") });
      var head = el("h2", { text: g.title });
      sec.append(head);
      sec.append(el("p", { text: list.length ? g.text : (g.empty || g.text) }));
      if (list.length) {
        sec.append(slider(list.map(function (w) {
          var a = el("a", { href: workHref(w), "aria-label": w.title + (isWip(w) ? " (in progress)" : "") }, el("img", { src: w.thumb, alt: "", loading: "lazy" }));
          if (isWip(w)) a.append(wipBadge());
          return a;
        })));
        sec.append(el("p", { class: "coll-link" }, el("a", { href: "work.html" + (g.hash ? "#" + encodeURIComponent(g.hash) : ""), text: g.link || "See all" })));
      } else {
        sec.append(el("p", { class: "coll-soon", text: "In preparation" }));
      }
      root.append(sec);
    });
    /* the archive: one more scrolling row, in colour order like the archive page itself */
    var items = (ARCH.items || []).slice();
    if (items.length) {
      items.sort(function (a, b) {
        function key(it) { return (it.sat < 0.15) ? 1000 + (it.lum || 0) * 100 : it.hue; }
        return key(a) - key(b);
      });
      var asec = el("section", { class: "coll coll-l" }, el("h2", { text: "Archive of " + (ARCH.maker || "my grandfather") }));
      asec.append(slider(items.map(function (it) {
        var im = el("img", { src: it.thumb, alt: "", loading: "lazy", draggable: "false" });
        if (it.w && it.h) { im.setAttribute("width", it.w); im.setAttribute("height", it.h); }
        return el("a", { href: "archive.html", "aria-label": (it.title || "Archive work") + ", open the archive" }, im);
      })));
      asec.append(el("p", { class: "coll-link" }, el("a", { href: "archive.html", text: "Open the archive" })));
      root.append(asec);
    }
  }

  /* ---------- archive: colour mosaic, lightbox ---------- */
  function previewItems() {
    // Stand-ins for the layout only: different crops of the paintings already on the site.
    var pool = WORKS.filter(function (w) { return !w.cover; });
    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var ars = [1.5, 0.75, 1, 1.33, 0.8, 1.78, 0.67, 1.2], out = [];
    for (var i = 0; i < 36; i++) {
      var w = pool[i % pool.length], ar = ars[(i * 3 + Math.floor(rnd() * 3)) % ars.length];
      var minZoom = (w.w / w.h) / ar * 1.03 * 100;
      out.push({
        id: "p" + i, title: "Sample tile " + (i + 1), year: "", medium: "", ar: ar, image: w.image,
        preview: { src: w.thumb, zoom: Math.max(150 + rnd() * 180, minZoom), x: rnd() * 100, y: rnd() * 100 },
        color: w.color, hue: (w.hue + (rnd() - 0.5) * 40 + 360) % 360, sat: w.sat, lum: w.lum
      });
    }
    return out;
  }

  function initArchive() {
    var preview = /[?&]preview\b/.test(location.search);
    var items = preview ? previewItems() : (ARCH.items || []).slice();
    var lede = document.getElementById("archive-lede"), note = document.getElementById("archive-note");
    var bar = document.getElementById("archive-bar"), root = document.getElementById("mosaic"), notes = document.getElementById("archive-notes");
    lede.textContent = ARCH.maker ? "Work by " + ARCH.maker + ", my grandfather." : "Work by my grandfather.";
    if (ARCH.note) note.textContent = ARCH.note; else note.remove();

    if (!items.length) {
      notes.remove();
      root.replaceWith(el("div", { class: "page" },
        el("p", { class: "empty", text: "The archive is being prepared. Photos of the work will appear here." }),
        el("p", {}, el("a", { href: "archive.html?preview=1", text: "See how the layout will look" }))));
      return;
    }

    var state = { sort: "colour" };
    var list = [], cur = 0;

    function src(it, big) { return big ? it.image : it.thumb; }
    function sorted() {
      if (state.sort !== "colour") return items.slice();
      function key(it) { return (it.sat < 0.15) ? 1000 + (it.lum || 0) * 100 : it.hue; }
      return items.slice().sort(function (a, b) { return key(a) - key(b); });
    }

    /* lightbox */
    var big = el("img", { alt: "" }), cap = el("p", { class: "lb-cap" });
    var bClose = el("button", { type: "button", class: "lb-btn lb-close", text: "Close" });
    var bPrev = el("button", { type: "button", class: "lb-btn lb-prev", text: "Previous" });
    var bNext = el("button", { type: "button", class: "lb-btn lb-next", text: "Next" });
    var printLink = el("a", { class: "lb-print", text: "Ask about an art print of this work" });
    var dlg = el("dialog", { class: "lightbox", "aria-label": "Archive viewer" }, el("div", { class: "lb-body" }, big, cap, printLink), bClose, bPrev, bNext);
    document.body.append(dlg);
    function show(i) {
      if (!list.length) return;
      cur = (i + list.length) % list.length;
      var it = list[cur];
      big.src = it.preview ? it.image : src(it, true);
      big.alt = it.alt || it.title || "";
      cap.textContent = [it.title, it.year, it.medium].filter(Boolean).join(", ");
      if (it.description) cap.append(el("span", { class: "lb-desc", text: it.description }));
      if (it.chosenBy) cap.append(el("span", { class: "lb-desc", text: "Chosen by " + it.chosenBy }));
      if (ARCH.prints !== false && S.email) {
        printLink.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Art print from the archive: " + (it.title || it.id || ("photo " + (cur + 1))));
        printLink.hidden = false;
      } else printLink.hidden = true;
    }
    bClose.addEventListener("click", function () { dlg.close(); });
    bPrev.addEventListener("click", function () { show(cur - 1); });
    bNext.addEventListener("click", function () { show(cur + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { show(cur - 1); e.preventDefault(); }
      else if (e.key === "ArrowRight") { show(cur + 1); e.preventDefault(); }
    });

    /* mosaic */
    function tile(it, idx) {
      var b = el("button", { type: "button", class: "tile", "aria-label": it.title || ("Work " + (idx + 1)) });
      var ar = it.preview ? it.ar : it.w / it.h;
      b.style.setProperty("--ar", ar.toFixed(3));
      b.style.setProperty("--c", it.color || "#666");
      if (it.preview) {
        var t = el("span", { class: "tile-img sim" });
        t.style.backgroundImage = "url(" + it.preview.src + ")";
        t.style.backgroundSize = it.preview.zoom.toFixed(0) + "% auto";
        t.style.backgroundPosition = it.preview.x.toFixed(0) + "% " + it.preview.y.toFixed(0) + "%";
        b.append(t);
      } else {
        b.append(el("img", { src: src(it, false), alt: "", loading: "lazy", width: it.w, height: it.h, draggable: "false", "data-i": String(idx) }));
      }
      var capText = [it.title, it.year].filter(Boolean).join(", ");
      if (capText) b.append(el("span", { class: "tile-cap", text: capText }));
      b.addEventListener("click", function () { show(idx); dlg.showModal(); });
      return b;
    }
    function render() {
      list = sorted();
      root.textContent = "";
      list.forEach(function (it, i) { root.append(tile(it, i)); });
    }
    bar.remove();
    if (preview) {
      notes.append(el("p", { text: "Layout preview. These tiles are crops of Studio Jorian paintings used as stand-ins. They are not the archive." }));
    }
    if (!notes.children.length) notes.remove();
    render();
  }

  /* ---------- journal ---------- */
  function initJournal() {
    var root = document.getElementById("posts");
    var posts = POSTS.slice();
    if (PREVIEW_ALL) posts = [
      { title: "Sample post: a new painting is finished", date: "16 November 2026", image: ph("Photo", "#d9d4c8", 900, 600), alt: "Stand-in photo", body: "This is how a news post looks. A few paragraphs about what you made, what happened, or where you will show work.\n\nA second paragraph. Posts can have one picture and a date. The newest post comes first." },
      { title: "Sample post: working on a room divider", date: "2 November 2026", body: "A post without a picture looks like this." }
    ];
    if (!posts.length) { root.append(el("p", { class: "empty", text: "No posts yet. News about new work will appear here." })); return; }
    posts.forEach(function (p) {
      var art = el("article", { class: "post" }, el("h2", { text: p.title }));
      if (p.date) art.append(el("time", { text: p.date }));
      if (p.image) art.append(el("img", { class: "post-img", src: p.image, alt: p.alt || "", loading: "lazy" }));
      paragraphs(p.body).forEach(function (x) { art.append(x); });
      root.append(art);
    });
  }

  /* ---------- posters ---------- */
  var PR = window.PRINTS || { sizes: [] };
  function money(v) { return (PR.currency || "\u20AC") + v; }
  function initPosters() {
    var root = document.getElementById("posters");
    root.append(el("p", { class: "lede", text: "Most of my paintings and watercolors are available as posters." }));
    if (PR.examples && PR.examples.length) {
      root.append(el("h2", { text: "Examples" }));
      var gal = el("div", { class: "poster-examples" });
      PR.examples.forEach(function (x) {
        var fig = el("figure", {});
        fig.append(el("a", { href: x.image, "aria-label": x.title + ", larger" }, el("img", { src: x.thumb, width: x.w, height: x.h, alt: x.alt || x.title, loading: "lazy" })));
        var cap = el("figcaption", {});
        cap.append(x.work ? el("a", { href: "artwork.html?id=" + encodeURIComponent(x.work), text: x.title }) : document.createTextNode(x.title));
        fig.append(cap);
        gal.append(fig);
      });
      root.append(gal);
    }
    var table = el("table", { class: "price-table" }, el("caption", { text: "Poster sizes and prices" }));
    var head = el("tr", {}, el("th", { scope: "col", text: "Size" }), el("th", { scope: "col", text: "Price" }));
    table.append(el("thead", {}, head));
    var tb = el("tbody");
    PR.sizes.forEach(function (r) { tb.append(el("tr", {}, el("th", { scope: "row", text: r.size }), el("td", { text: money(r.price) }))); });
    table.append(tb);
    root.append(table);
    if (PR.vatText) root.append(el("p", { class: "fine", text: PR.vatText }));
    if (PR.material) root.append(el("p", { text: "Material: " + PR.material.replace(/\.$/, "") + "." }));
    if (PR.layout) root.append(el("p", { text: PR.layout }));
    root.append(el("h2", { text: "Shipping" }));
    if (PR.shipping) { root.append(el("p", { text: "Shipping within the Netherlands: " + money(PR.shipping.fee) + " per order." })); root.append(el("p", { text: PR.shipping.text })); }
    if (hasBusiness || PREVIEW_ALL) root.append(el("p", {}, el("a", { href: "info.html", text: "Shipping, returns and cancelling" })));
    root.append(el("h2", { text: "How to order" }));
    root.append(el("p", { text: PR.ordering }));
    var links = el("p", {});
    if (S.email) links.append(el("a", { class: "btn", href: "mailto:" + S.email + "?subject=" + encodeURIComponent("Poster order") + "&body=" + encodeURIComponent("Work:\nSize:\nDelivery address:\n"), text: "Order by email" }));
    if (S.instagram) { links.append(document.createTextNode(" ")); links.append(el("a", { href: "https://ig.me/m/" + encodeURIComponent(S.instagram), rel: "noopener", target: "_blank", text: "or message me on Instagram" })); }
    root.append(links);
    root.append(el("p", { class: "fine" }, document.createTextNode("To see which works are available, "), el("a", { href: "work.html", text: "browse the work" }), document.createTextNode(". Album covers and woodwork are not offered as posters.")));
  }

  /* ---------- business details ---------- */
  function initInfo() {
    var root = document.getElementById("info");
    var B = PREVIEW_ALL ? {
      name: "Studio Jorian (sample)", kvk: "12345678 (sample)", vat: "NL000000000B00 (sample)", address: "Street 1, 1234 AB Place (sample)", phone: "+31 6 00000000 (sample)",
      payment: "A sample paragraph about how and when you pay.",
      shipping: "A sample paragraph about how shipping costs are worked out.",
      returns: "A sample paragraph about changing your mind: the 14 days, how to cancel, who pays the return, when you get your money back.",
      defects: "A sample paragraph about what happens if a work arrives damaged or is not as described.",
      commissions: "A sample paragraph about commissions.",
      complaints: "A sample paragraph about how to make a complaint."
    } : BUSINESS;
    /* Plain sections first, the formal details last. */
    [["payment", "Paying"], ["shipping", "Shipping"], ["returns", "Changing your mind"], ["defects", "If something is wrong"], ["commissions", "Commissions"], ["complaints", "Complaints"]].forEach(function (f) {
      if (B[f[0]]) { root.append(el("h2", { id: f[0], text: f[1] })); paragraphs(B[f[0]]).forEach(function (x) { root.append(x); }); }
    });
    if (hasBusiness || PREVIEW_ALL) {
      /* Official EU notice, shown unchanged (the rules do not allow editing it). */
      root.append(el("h2", { text: "Legal guarantee" }));
      root.append(el("p", {}, el("a", { href: "img/eu-legal-guarantee-notice.jpg" }, el("img", { class: "eu-notice", src: "img/eu-legal-guarantee-notice.jpg", width: "1253", height: "1773", loading: "lazy", alt: "EU notice on the legal guarantee: minimum two-year legal guarantee protection for goods sold in the European Union. Consumers can claim free repair or replacement, and in some cases a price reduction or full reimbursement, if goods do not match the description or do not function as intended. Contact the seller as soon as possible and provide proof of purchase. More information: europa.eu/youreurope/guarantees." }))));
      root.append(el("p", { class: "fine" }, document.createTextNode("More about your rights: "), el("a", { href: "https://europa.eu/youreurope/guarantees", rel: "noopener", text: "europa.eu/youreurope/guarantees" })));
    }
    if (B.terms) { root.append(el("h2", { text: "Other terms" })); paragraphs(B.terms).forEach(function (x) { root.append(x); }); }
    root.append(el("h2", { text: "Who I am" }));
    var dl = el("dl", { class: "contact-list" });
    [["name", "Trading name"], ["kvk", "KVK number"], ["vat", "VAT number"], ["address", "Address"], ["phone", "Phone"]].forEach(function (f) {
      if (B[f[0]]) dl.append(el("dt", { text: f[1] }), el("dd", { text: B[f[0]] }));
    });
    if (S.email) dl.append(el("dt", { text: "Email" }), el("dd", {}, el("a", { href: "mailto:" + S.email, text: S.email })));
    if (S.instagram) dl.append(el("dt", { text: "Instagram" }), el("dd", {}, el("a", { href: igUrl(), rel: "noopener", text: "@" + S.instagram })));
    root.append(dl);
    if (B.returns && S.email) {
      root.append(el("h2", { text: "Cancel a purchase" }));
      root.append(el("p", { text: "To cancel within the 14 days, send me the details below by email or Instagram. You can use your own words; the form only lists what I need." }));
      var form = ["To: " + (B.name || "Studio Jorian") + (B.address ? ", " + B.address : "") + ", " + S.email, "", "I hereby give notice that I withdraw from my purchase of the following:", "", "Ordered on / received on:", "Name:", "Address:", "Date:"].join("\n");
      root.append(el("p", {}, el("a", { class: "btn", href: "mailto:" + S.email + "?subject=" + encodeURIComponent("Cancelling my purchase") + "&body=" + encodeURIComponent(form), text: "Cancel a purchase by email" })));
    }
  }

  /* ---------- contact ---------- */
  function initContact() {
    var root = document.getElementById("contact-details");
    var dl = el("dl", { class: "contact-list" });
    if (S.email) dl.append(el("dt", { text: "Email" }), el("dd", {}, el("a", { href: "mailto:" + S.email, text: S.email })));
    if (S.instagram) dl.append(el("dt", { text: "Instagram" }), el("dd", {}, el("a", { href: igUrl(), rel: "noopener", text: "@" + S.instagram })));
    if (S.spotify) dl.append(el("dt", { text: "Spotify" }), el("dd", {}, el("a", { href: S.spotify, rel: "noopener", text: "Music with my cover art" })));
    if (dl.children.length) root.append(dl);
    else root.append(el("p", { class: "todo", text: "TODO: add your email address and Instagram username in js/data.js." }));
  }

  /* ---------- commissions: choose what, then one message ---------- */
  function initCommissions() {
    var C2 = window.COMMISSIONS || { kinds: [], steps: [] };
    var root = document.getElementById("commissions");
    if (C2.intro) root.append(el("p", { class: "lede", text: C2.intro }));
    var layout = el("div", { class: "comm-layout" });
    var list = el("div", { class: "comm-kinds", role: "radiogroup", "aria-label": "What would you like?" });
    var aside = el("aside", { class: "comm-ask", "aria-live": "polite" });
    var kinds = C2.kinds;
    var cur = 0;
    var btns = [];
    function mailto() {
      var k = kinds[cur];
      var subject = (k.status === "soon" ? "Question about: " : "Commission: ") + k.title;
      var body = (C2.template || []).join("\n");
      return "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    }
    function render() {
      btns.forEach(function (b, i) { b.setAttribute("aria-checked", String(i === cur)); b.tabIndex = i === cur ? 0 : -1; b.classList.toggle("on", i === cur); });
      var k = kinds[cur];
      aside.textContent = "";
      aside.append(el("h2", { text: k.title }));
      if (k.status === "soon") aside.append(el("p", { text: "This is being prepared. You can still ask what is possible." }));
      if (S.email) aside.append(el("p", {}, el("a", { class: "btn", href: mailto(), text: k.status === "soon" ? "Ask about this" : "Write to me" })));
      if (S.instagram) {
        var ig = el("p", { class: "ig-alt" }, document.createTextNode("Or "),
          el("a", { href: "https://ig.me/m/" + encodeURIComponent(S.instagram), rel: "noopener", target: "_blank", text: "message me on Instagram" }));
        var copy = el("button", { type: "button", class: "copy-btn", text: "Copy a starting message" });
        copy.addEventListener("click", function () {
          var txt = (C2.template || []).filter(function (l) { return l.indexOf("attach") < 0; }).join("\n").replace("Hello,", "Hello, I would like to ask about: " + k.title + ".");
          var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy a starting message"; }, 2500); };
          try { navigator.clipboard.writeText(txt).then(done, function () { copy.textContent = "Copying is not available here"; }); } catch (e) { copy.textContent = "Copying is not available here"; }
        });
        ig.append(document.createTextNode(" "), copy);
        aside.append(ig, el("p", { class: "ig-note", text: "Instagram cannot fill in the message for you. Paste it there, and send your sketches and photos in the same chat." }));
      }
      if (C2.bring && C2.bring.length) {
        aside.append(el("p", { class: "bring-h", text: "It helps if you send" }));
        var ul = el("ul", { class: "bring" });
        C2.bring.forEach(function (t) { ul.append(el("li", { text: t })); });
        aside.append(ul);
      }
    }
    kinds.forEach(function (k, i) {
      var row = el("div", { class: "kind" + (k.status === "soon" ? " is-soon" : "") });
      var b = el("button", { type: "button", role: "radio", class: "kind-btn" }, el("span", { class: "kind-title", text: k.title }));
      if (k.status === "soon") b.append(el("span", { class: "badge", text: "Coming" }));
      if (k.text) b.append(el("span", { class: "kind-text", text: k.text }));
      b.addEventListener("click", function () { cur = i; render(); });
      b.addEventListener("keydown", function (e) {
        var d = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1 : (e.key === "ArrowUp" || e.key === "ArrowLeft") ? -1 : 0;
        if (d) { e.preventDefault(); cur = (cur + d + kinds.length) % kinds.length; render(); btns[cur].focus(); }
      });
      btns.push(b); row.append(b);
      var ex = (k.examples || []).map(function (id) { return WORKS.filter(function (w) { return w.id === id; })[0]; }).filter(Boolean);
      if (ex.length) {
        var ths = el("div", { class: "kind-ex" });
        ex.forEach(function (w) { ths.append(el("a", { href: workHref(w), "aria-label": "Example: " + w.title }, el("img", { src: w.thumb, alt: "", loading: "lazy" }))); });
        row.append(ths);
      }
      list.append(row);
    });
    layout.append(list, aside);
    root.append(layout);
    render();
    if (C2.steps && C2.steps.length) {
      root.append(el("h2", { class: "steps-h", text: "How it works" }));
      var ol = el("ol", { class: "steps" });
      C2.steps.forEach(function (t) { ol.append(el("li", { text: t })); });
      root.append(ol);
    }
    if (hasBusiness && BUSINESS.commissions) {
      root.append(el("p", { class: "fine" }, el("a", { href: "info.html#commissions", text: "Terms for commissions" })));
    } else if (C2.terms) { root.append(el("h2", { text: "Terms" })); paragraphs(C2.terms).forEach(function (x) { root.append(x); }); }
  }

  /* ---------- about ---------- */
  function initAbout() {
    var A = window.ABOUT || {}, root = document.getElementById("about-story"), fig = document.getElementById("about-portrait");
    var src = A.portrait || (PREVIEW_ALL ? ph("Photo of you", "#d9d4c8", 800, 1000) : "");
    if (fig) {
      if (src) {
        fig.append(el("img", { src: src, alt: A.portraitAlt || (A.portrait ? "" : "Stand-in for a photo of the maker") }));
        var cap = A.portraitCaption || (A.portrait ? "" : "Sample: a photo of you or your studio");
        if (cap) fig.append(el("figcaption", { text: cap }));
        fig.closest(".about-grid").classList.add("has-portrait");
      } else fig.remove();
    }
    if (!root || !A.story) return;
    var story = LATER_ON ? A.story.replace(/\{\{\/?later\}\}/g, "") : A.story.replace(/\{\{later\}\}[\s\S]*?\{\{\/later\}\}/g, "");
    paragraphs(story).forEach(function (p) { root.append(p); });
  }

  /* ---------- home: two columns that drift on their own and can be moved by hand ---------- */
  function initHome() {
    var cols = Array.prototype.slice.call(document.querySelectorAll(".col"));
    var pool = WORKS.filter(function (w) { return !isSample(w) && w.home !== false; });
    var feat = pool.filter(function (w) { return typeof w.featured === "number"; });
    if (feat.length) pool = feat.sort(function (a, b) { return a.featured - b.featured; });
    if (!cols.length || !pool.length) return;
    var userPaused = false;
    var pauseBtn = document.getElementById("pause-motion");
    if (pauseBtn) {
      if (reduce) { userPaused = true; pauseBtn.hidden = true; }
      pauseBtn.addEventListener("click", function () {
        userPaused = !userPaused;
        pauseBtn.setAttribute("aria-pressed", String(userPaused));
        pauseBtn.textContent = userPaused ? "Play motion" : "Pause motion";
      });
    }
    var GAP = 16, states = [];
    var lists = cols.map(function (_, c) { return pool.filter(function (__, i) { return i % cols.length === c; }); });
    lists = lists.map(function (l) { return l.length ? l : pool; });

    function card(w, hidden) {
      var a = el("a", { href: workHref(w), draggable: "false" });
      var img = el("img", { src: w.thumb, alt: hidden ? "" : (w.alt || w.title), width: w.w, height: w.h, draggable: "false", decoding: "async" });
      a.append(img);
      if (hidden) { a.setAttribute("tabindex", "-1"); a.setAttribute("aria-hidden", "true"); } else { a.setAttribute("aria-label", w.title); }
      return a;
    }

    function build(idx) {
      var col = cols[idx], s = states[idx], track = col.querySelector(".track"), items = lists[idx];
      track.textContent = "";
      var colW = col.clientWidth || 300, colH = col.clientHeight || 600;
      var setH = items.reduce(function (sum, w) { return sum + colW * w.h / w.w + GAP; }, 0);
      var reps = Math.max(1, Math.ceil((colH * 1.15) / setH));
      var unit = [], r, k;
      for (r = 0; r < reps; r++) for (k = 0; k < items.length; k++) unit.push([items[k], r > 0]);
      unit.forEach(function (u) { track.append(card(u[0], u[1])); });
      unit.forEach(function (u) { track.append(card(u[0], true)); });
      var first = track.children[0], second = track.children[unit.length];
      s.unitH = second.offsetTop - first.offsetTop;
      s.track = track;
    }

    cols.forEach(function (col, idx) {
      var s = { dir: Number(col.getAttribute("data-dir")) || 1, speed: idx % 2 ? 13 : 17, pos: idx * 140, lastTouch: 0, paused: false, dragging: false, moved: 0, captured: false, suppress: false, unitH: 0 };
      states.push(s);
      build(idx);

      col.addEventListener("wheel", function (e) {
        e.preventDefault();
        var d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
        s.pos += d; s.lastTouch = performance.now();
      }, { passive: false });

      col.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        s.dragging = true; s.moved = 0; s.captured = false; s.startY = e.clientY; s.startPos = s.pos; s.pid = e.pointerId;
      });
      col.addEventListener("pointermove", function (e) {
        if (!s.dragging) return;
        var dy = e.clientY - s.startY;
        s.moved = Math.max(s.moved, Math.abs(dy));
        if (s.moved > 6 && !s.captured) { col.setPointerCapture(s.pid); s.captured = true; }
        if (s.captured) { s.pos = s.startPos - dy; s.lastTouch = performance.now(); }
      });
      function end() {
        if (!s.dragging) return;
        s.dragging = false;
        if (s.moved > 6) { s.suppress = true; setTimeout(function () { s.suppress = false; }, 0); }
        s.lastTouch = performance.now();
      }
      col.addEventListener("dragstart", function (e) { e.preventDefault(); });
      col.addEventListener("pointerup", end);
      col.addEventListener("pointercancel", end);
      col.addEventListener("click", function (e) { if (s.suppress) { e.preventDefault(); e.stopPropagation(); } }, true);

      // hold still while someone is looking at or focusing a piece
      col.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") s.paused = true; });
      col.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { s.paused = false; s.lastTouch = performance.now(); } });
      col.addEventListener("focusin", function () { s.paused = true; });
      col.addEventListener("focusout", function () { s.paused = false; });
    });

    var last = performance.now();
    function tick(now) {
      var dt = Math.min(64, now - last) / 1000; last = now;
      states.forEach(function (s) {
        if (!s.unitH) return;
        var idle = now - s.lastTouch > 1500;
        if (!userPaused && !s.paused && !s.dragging && idle) s.pos += s.dir * s.speed * dt;
        s.pos = ((s.pos % s.unitH) + s.unitH) % s.unitH;
        s.track.style.transform = "translate3d(0," + (-s.pos).toFixed(2) + "px,0)";
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    var timer;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(function () { cols.forEach(function (_, i) { build(i); }); }, 150);
    });
  }

  var init = { home: initHome, work: initWork, artwork: initArtwork, collections: initCollections, archive: initArchive, journal: initJournal, contact: initContact, commissions: initCommissions, about: initAbout, info: initInfo, posters: initPosters }[page];
  if (init) init();
})();
