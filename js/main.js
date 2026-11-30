/* Builds the page from window.PORTFOLIO (js/data.js).
   You should not need to edit this file to change your details. */
(function () {
  "use strict";

  var D = window.PORTFOLIO || {};
  var P = D.profile || {};
  var root = document.documentElement;

  // Animations run only when the visitor has not asked for reduced motion.
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var motionOK = !reduceMotion && "IntersectionObserver" in window;
  var finePointer = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  if (motionOK) root.classList.add("js-reveal");

  /* ---------- helpers ---------- */
  function $(sel) { return document.querySelector(sel); }
  function has(list) { return Array.isArray(list) && list.length > 0; }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Only allow web, mail and relative links (blocks javascript: URLs).
  function safeUrl(url) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (/^(https?:|mailto:|tel:)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u)) return esc(u);
    return "";
  }
  function initials(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "•";
    var first = parts[0][0];
    var last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase();
  }
  // The badge letters: profile.initials when given, otherwise worked out from the name.
  function monogram() {
    return String(P.initials || "").trim().toUpperCase() || initials(P.name);
  }
  function external(url) {
    return /^https?:/i.test(String(url || "")) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  /* ---------- icons (Lucide-style, inline) ---------- */
  var I = {
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    x: '<path d="M4 4l16 16"/><path d="M20 4 4 20"/>',
    twitter: '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
    youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    dribbble: '<circle cx="12" cy="12" r="10"/><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/>',
  };
  function svg(name, size) {
    var s = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || "") + "</svg>";
  }
  function socialIcon(label) {
    var key = String(label || "").toLowerCase().trim();
    return I[key] ? key : "globe";
  }

  /* ---------- resume button ---------- */
  function resumeButton(cls) {
    var pdf = safeUrl(P.resumePdf);
    if (pdf) {
      return '<a class="' + cls + '" href="' + pdf + '" download>' + svg("download") + "<span>Download résumé</span></a>";
    }
    return '<button class="' + cls + '" type="button" data-print>' + svg("printer") + "<span>Print résumé</span></button>";
  }

  /* ---------- sections ---------- */
  var count = 0;
  function section(id, eyebrow, titleHtml, bodyHtml) {
    var el = document.getElementById(id);
    if (!el) return;
    if (!bodyHtml) {
      el.remove();
      var link = document.querySelector('.nav__links a[href="#' + id + '"]');
      if (link) link.remove();
      return;
    }
    count += 1;
    el.setAttribute("aria-labelledby", id + "-title");
    el.innerHTML =
      '<div class="section__head reveal">' +
        '<p class="eyebrow"><span class="eyebrow__num">' + String(count).padStart(2, "0") + " — </span>" + esc(eyebrow) + "</p>" +
        '<h2 class="section__title" id="' + id + '-title">' + titleHtml + "</h2>" +
      "</div>" +
      '<div class="section__body">' + bodyHtml + "</div>";
  }

  function bullets(list) {
    if (!has(list)) return "";
    return '<ul class="bullets">' + list.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>";
  }
  function tags(list) {
    if (!has(list)) return "";
    return '<ul class="tags" aria-label="Technologies">' + list.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }

  function renderHero() {
    var email = esc(P.email);
    var contactBits = [P.email, P.phone, P.location].filter(Boolean).map(esc);
    (D.socials || []).forEach(function (s) { if (s.url) contactBits.push(esc(String(s.url).replace(/^https?:\/\/(www\.)?/i, ""))); });

    var portrait = safeUrl(P.photo)
      ? '<img src="' + safeUrl(P.photo) + '" alt="Portrait of ' + esc(P.name) + '">'
      : '<span class="monogram" aria-hidden="true">' + esc(monogram()) + "</span>";

    var stats = has(D.stats)
      ? '<dl class="stats">' + D.stats.map(function (s) {
          return '<div class="stat reveal"><dt>' + esc(s.label) + '</dt><dd data-count="' + esc(s.value) + '">' + esc(s.value) + "</dd></div>";
        }).join("") + "</dl>"
      : "";

    // Name split into letters so each one can rise into place.
    var i = 0;
    var words = String(P.name || "").trim().split(/\s+/);
    var wordHtml = words.map(function (word) {
      return '<span class="word">' + Array.from(word).map(function (ch) {
        return '<span class="char" style="--i:' + (i++) + '">' + esc(ch) + "</span>";
      }).join("") + "</span>";
    });
    // A one-letter last word (an initial) stays on the same line as the word before it.
    if (wordHtml.length > 1 && words[words.length - 1].length === 1) {
      var tail = wordHtml.splice(-2);
      wordHtml.push('<span class="keep">' + tail.join(" ") + "</span>");
    }
    var nameHtml = wordHtml.join(" ");

    var roles = (P.rotatingRoles || []).filter(Boolean);
    var roleText = P.role || roles[0] || "";
    var roleHtml = roles.length > 1
      ? '<span class="sr-only">' + esc(roleText) + "</span>" +
        '<span class="typed" id="typed" aria-hidden="true">' + esc(roles[0]) + "</span>" +
        '<span class="caret" aria-hidden="true"></span>' +
        '<span class="print-only print-inline">' + esc(roleText) + "</span>"
      : esc(roleText);

    // Spinning "available" badge that links to the contact section.
    var badgeWord = String(P.badgeText || "Available for work").toUpperCase() + " • ";
    var badgeRepeat = Math.max(1, Math.round(44 / badgeWord.length));
    var badge = P.available
      ? '<a class="badge" href="#contact" aria-label="Get in touch">' +
          '<svg class="badge__ring" viewBox="0 0 120 120" aria-hidden="true">' +
            '<defs><path id="badgePath" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs>' +
            '<text><textPath href="#badgePath" textLength="282" lengthAdjust="spacing">' + esc(new Array(badgeRepeat + 1).join(badgeWord)) + "</textPath></text>" +
          "</svg>" +
          '<span class="badge__icon">' + svg("arrowUpRight", 20) + "</span>" +
        "</a>"
      : "";

    $("#hero").innerHTML =
      '<div class="hero__bg" aria-hidden="true"><span class="blob blob--1"></span><span class="blob blob--2"></span><span class="blob blob--3"></span></div>' +
      '<div class="hero__text">' +
        (P.available ? '<p class="status intro" style="--d:80ms"><span class="status__dot" aria-hidden="true"></span>' + esc(P.availabilityText || "Open to opportunities") + "</p>" : "") +
        '<h1 class="hero__name" aria-label="' + esc(P.name) + '"><span aria-hidden="true">' + nameHtml + "</span></h1>" +
        (roleText ? '<p class="hero__role intro" style="--d:620ms">' + roleHtml + "</p>" : "") +
        (P.tagline ? '<p class="hero__tagline intro" style="--d:760ms">' + esc(P.tagline) + "</p>" : "") +
        '<p class="print-only print-contact">' + contactBits.join("  ·  ") + "</p>" +
        '<div class="hero__cta intro" style="--d:900ms">' +
          (has(D.projects) ? '<a class="btn btn--primary" href="#work"><span>View my work</span>' + svg("arrowRight") + "</a>" : "") +
          resumeButton("btn btn--ghost") +
        "</div>" +
        '<ul class="hero__meta intro" style="--d:1040ms">' +
          (P.location ? "<li>" + svg("pin", 16) + esc(P.location) + "</li>" : "") +
          (P.email ? '<li><a href="mailto:' + email + '">' + svg("mail", 16) + email + "</a></li>" : "") +
        "</ul>" +
      "</div>" +
      '<div class="hero__visual intro" style="--d:420ms">' +
        '<figure class="hero__portrait' + (safeUrl(P.photo) ? " hero__portrait--photo" : "") + '">' + portrait +
          '<span class="sheen" aria-hidden="true"></span>' +
          (P.role || P.location
            ? "<figcaption><span>" + esc(P.role) + "</span><span>" + esc(P.location) + "</span></figcaption>"
            : "") +
        "</figure>" +
        badge +
      "</div>" +
      stats;
  }

  function renderMarquee() {
    var el = $("#marquee");
    var items = [];
    (D.skills || []).forEach(function (g) { (g.items || []).forEach(function (s) { if (s) items.push(s); }); });
    if (!items.length) { el.remove(); return; }
    while (items.length < 12) items = items.concat(items);
    var group = '<ul class="marquee__group">' + items.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
    el.innerHTML = '<div class="marquee__track">' + group + group + "</div>";
  }

  function renderAbout() {
    var paras = (P.about || []).filter(Boolean);
    if (!paras.length) return section("about", "About", "", "");
    var hl = has(P.highlights)
      ? '<ul class="highlights">' + P.highlights.map(function (h) {
          return '<li class="highlight reveal"><h3>' + esc(h.title) + "</h3>" + (h.text ? "<p>" + esc(h.text) + "</p>" : "") + "</li>";
        }).join("") + "</ul>"
      : "";
    section("about", "About", "A little <em>about me</em>",
      '<div class="about reveal">' + paras.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" + hl);
  }

  var HUES = [228, 158, 18, 268, 192, 338];
  function renderWork() {
    var list = D.projects || [];
    if (!list.length) return section("work", "Work", "", "");
    // Featured projects first, the rest keep their order.
    var sorted = list.filter(function (p) { return p.featured; }).concat(list.filter(function (p) { return !p.featured; }));
    var cards = sorted.map(function (p, i) {
      var img = safeUrl(p.image);
      var media = img
        ? '<img src="' + img + '" alt="Screenshot of ' + esc(p.title) + '" loading="lazy">'
        : '<div class="placeholder" style="--h:' + HUES[i % HUES.length] + '" aria-hidden="true"><span>' + esc(p.title) + "</span></div>";
      var meta = [p.year, p.role].filter(Boolean).map(esc).join("  ·  ");
      var live = safeUrl(p.live), code = safeUrl(p.code);
      var links = (live ? '<a class="link" href="' + live + '"' + external(p.live) + ">Live site" + svg("arrowUpRight", 16) + "</a>" : "") +
                  (code ? '<a class="link" href="' + code + '"' + external(p.code) + ">Source code" + svg("arrowUpRight", 16) + "</a>" : "");
      return '<article class="project' + (p.featured ? " project--featured" : "") + ' reveal">' +
        '<div class="project__media">' + media + "</div>" +
        '<div class="project__content">' +
          (meta ? '<p class="project__meta">' + meta + "</p>" : "") +
          '<h3 class="project__title">' + esc(p.title) + "</h3>" +
          (p.summary ? '<p class="project__summary">' + esc(p.summary) + "</p>" : "") +
          bullets(p.highlights) +
          tags(p.tech) +
          (links ? '<div class="project__links">' + links + "</div>" : "") +
        "</div>" +
      "</article>";
    }).join("");
    section("work", "Work", "Selected <em>projects</em>", '<div class="projects">' + cards + "</div>");
  }

  function renderExperience() {
    var list = D.experience || [];
    if (!list.length) return section("experience", "Experience", "", "");
    var items = list.map(function (j) {
      return '<li class="job reveal">' +
        '<p class="job__period">' + esc(j.start) + (j.start ? " — " : "") + esc(j.end || "Present") + "</p>" +
        "<div>" +
          '<h3 class="job__role">' + esc(j.role) + (j.company ? ' <span class="job__company">at ' + esc(j.company) + "</span>" : "") + "</h3>" +
          (j.location ? '<p class="job__loc">' + esc(j.location) + "</p>" : "") +
          bullets(j.points) +
        "</div>" +
      "</li>";
    }).join("");
    section("experience", "Experience", "Where I've <em>worked</em>", '<ol class="timeline">' + items + "</ol>");
  }

  function renderSkills() {
    var list = (D.skills || []).filter(function (g) { return has(g.items); });
    if (!list.length) return section("skills", "Skills", "", "");
    var groups = list.map(function (g) {
      return '<div class="skill-group reveal"><h3>' + esc(g.group) + '</h3><ul class="chips">' +
        g.items.map(function (s, n) { return '<li style="--c:' + n + '">' + esc(s) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    section("skills", "Skills", "My <em>toolkit</em>", '<div class="skills">' + groups + "</div>");
  }

  function renderEducation() {
    var edu = D.education || [], certs = D.certifications || [];
    if (!edu.length && !certs.length) return section("education", "Education", "", "");
    var eduHtml = edu.length
      ? '<div><h3 class="mini-title">Education</h3><ul>' + edu.map(function (e) {
          return '<li class="edu-item reveal">' + (e.year ? '<p class="edu__year">' + esc(e.year) + "</p>" : "") +
            "<h4>" + esc(e.degree) + "</h4>" + (e.school ? "<p>" + esc(e.school) + "</p>" : "") +
            (e.note ? '<p class="edu__note">' + esc(e.note) + "</p>" : "") + "</li>";
        }).join("") + "</ul></div>"
      : "";
    var certHtml = certs.length
      ? '<div><h3 class="mini-title">Certifications</h3><ul>' + certs.map(function (c) {
          var url = safeUrl(c.url);
          var inner = (c.year ? '<p class="edu__year">' + esc(c.year) + "</p>" : "") +
            "<h4>" + esc(c.name) + (url ? " " + svg("arrowUpRight", 15) : "") + "</h4>" +
            (c.issuer ? "<p>" + esc(c.issuer) + "</p>" : "");
          var pts = (c.points || []).length
            ? '<ul class="edu__points">' + c.points.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"
            : "";
          return '<li class="edu-item reveal">' + (url ? '<a href="' + url + '"' + external(c.url) + ">" + inner + "</a>" : inner) + pts + "</li>";
        }).join("") + "</ul></div>"
      : "";
    var title = edu.length && certs.length ? "Education &amp; <em>certificates</em>" : edu.length ? "My <em>education</em>" : "My <em>certificates</em>";
    section("education", edu.length ? "Education" : "Certificates", title, '<div class="edu-grid">' + eduHtml + certHtml + "</div>");
  }

  function renderContact() {
    var C = D.contact || {};
    var el = $("#contact");
    var socials = (D.socials || []).filter(function (s) { return safeUrl(s.url); });
    if (!P.email && !socials.length && !P.phone) {
      el.remove();
      var link = document.querySelector('.nav__links a[href="#contact"]');
      if (link) link.remove();
      return;
    }
    count += 1;
    var email = esc(P.email);
    el.setAttribute("aria-labelledby", "contact-title");
    el.innerHTML =
      '<div class="contact reveal">' +
        '<p class="eyebrow">' + String(count).padStart(2, "0") + " — Contact</p>" +
        '<h2 class="contact__title" id="contact-title">' + esc(C.heading || "Let's work together.") + "</h2>" +
        (C.text ? '<p class="contact__text">' + esc(C.text) + "</p>" : "") +
        (P.email
          ? '<div class="contact__email"><a href="mailto:' + email + '">' + email + "</a>" +
            '<button class="icon-btn" type="button" id="copyEmail" aria-label="Copy email address">' + svg("copy") + "</button>" +
            '<span class="copy-status" id="copyStatus" role="status" aria-live="polite"></span></div>'
          : "") +
        // Social links and the phone number. The phone shows even when there are no social links.
        (socials.length || P.phone
          ? '<ul class="socials">' + socials.map(function (s) {
              return '<li><a href="' + safeUrl(s.url) + '"' + external(s.url) + ">" + svg(socialIcon(s.label), 17) + esc(s.label) + "</a></li>";
            }).join("") +
            (P.phone ? '<li><a href="tel:' + esc(String(P.phone).replace(/[^\d+]/g, "")) + '">' + svg("phone", 17) + esc(P.phone) + "</a></li>" : "") +
            "</ul>"
          : "") +
      "</div>";
  }

  function renderChrome() {
    var name = P.name || "Portfolio";
    $("#brandMark").textContent = monogram();
    $("#brandName").textContent = name;
    $("#navResume").outerHTML = resumeButton("btn btn--small nav__resume");
    $("#footer").innerHTML =
      "<p>© " + new Date().getFullYear() + " " + esc(name) + ". All rights reserved.</p>" +
      '<a href="#top" class="footer__top">Back to top ' + svg("arrowUp", 16) + "</a>";

    document.title = P.role ? name + " — " + P.role : name;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && P.tagline) desc.setAttribute("content", P.tagline);
  }

  /* ---------- behaviour ---------- */
  function setupTheme() {
    var btn = $("#themeToggle");
    var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    function current() {
      return root.getAttribute("data-theme") || (mq && mq.matches ? "dark" : "light");
    }
    function paint() {
      var dark = current() === "dark";
      btn.innerHTML = svg(dark ? "sun" : "moon");
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      paint();
    });
    if (mq && mq.addEventListener) mq.addEventListener("change", paint);
    paint();
  }

  function setupMenu() {
    var nav = $("#nav"), btn = $("#menuToggle");
    function set(open) {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      btn.innerHTML = svg(open ? "close" : "menu");
    }
    btn.addEventListener("click", function () { set(!nav.classList.contains("is-open")); });
    $("#navLinks").addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
    set(false);

    function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Highlights the menu link of the section on screen, with a sliding pill.
  function setupActiveLinks() {
    if (!("IntersectionObserver" in window)) return;
    var navLinks = $("#navLinks");
    var links = Array.prototype.slice.call(navLinks.querySelectorAll("a"));
    var pill = document.createElement("span");
    pill.className = "nav__pill";
    pill.setAttribute("aria-hidden", "true");
    navLinks.appendChild(pill);
    var active = null;

    function movePill() {
      if (!active) { pill.style.opacity = "0"; return; }
      pill.style.width = active.offsetWidth + "px";
      pill.style.transform = "translateX(" + active.offsetLeft + "px)";
      pill.style.opacity = "1";
    }
    function setActive(id) {
      active = null;
      links.forEach(function (a) {
        var on = !!id && a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        if (on) { a.setAttribute("aria-current", "true"); active = a; } else a.removeAttribute("aria-current");
      });
      movePill();
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id === "hero" ? null : entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) io.observe(target);
    });
    io.observe($("#hero"));
    window.addEventListener("resize", movePill);
  }

  // Thin accent bar at the top that fills as you scroll.
  function setupProgress() {
    var bar = $("#progress");
    var ticking = false;
    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // Types each role from data.js, then deletes it and types the next one.
  function setupTypewriter() {
    var el = $("#typed");
    var roles = (P.rotatingRoles || []).filter(Boolean);
    if (!el || roles.length < 2 || reduceMotion) return;
    var r = 0, n = roles[0].length, deleting = true;
    function tick() {
      var word = roles[r];
      if (deleting) {
        n -= 1;
        el.textContent = word.slice(0, n);
        if (n <= 0) { deleting = false; r = (r + 1) % roles.length; return setTimeout(tick, 380); }
        return setTimeout(tick, 32);
      }
      n += 1;
      el.textContent = roles[r].slice(0, n);
      if (n >= roles[r].length) { deleting = true; return setTimeout(tick, 2200); }
      return setTimeout(tick, 60 + Math.random() * 55);
    }
    setTimeout(tick, 3200);
  }

  // Counts stats up from 0 ("15+" counts 0 → 15 and keeps the "+").
  function setupCounters() {
    if (!motionOK) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var el = entry.target;
        var m = String(el.getAttribute("data-count")).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
        if (!m) return;
        var target = parseFloat(m[2]);
        var decimals = (m[2].split(".")[1] || "").length;
        var start = null, duration = 1700;
        function frame(t) {
          if (start === null) start = t;
          var p = Math.min(1, (t - start) / duration);
          var eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          el.textContent = m[1] + (target * eased).toFixed(decimals) + m[3];
          if (p < 1) requestAnimationFrame(frame);
        }
        el.textContent = m[1] + (0).toFixed(decimals) + m[3];
        requestAnimationFrame(frame);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach(function (el) { io.observe(el); });
  }

  // Project cards tilt toward the mouse, with a soft light under the cursor.
  function setupTilt() {
    if (reduceMotion || !finePointer) return;
    document.querySelectorAll(".project").forEach(function (card) {
      var max = card.classList.contains("project--featured") ? 3 : 6;
      var raf = 0;
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
          card.style.transition = "transform .15s ease-out, box-shadow .35s, border-color .35s";
          card.style.transform = "perspective(1100px) rotateX(" + ((0.5 - y) * max).toFixed(2) + "deg) rotateY(" +
            ((x - 0.5) * max).toFixed(2) + "deg) translateY(-4px)";
        });
      });
      card.addEventListener("pointerleave", function () {
        cancelAnimationFrame(raf);
        card.style.transition = "transform .7s cubic-bezier(.2,.8,.2,1), box-shadow .35s, border-color .35s";
        card.style.transform = "";
      });
    });
  }

  // Buttons lean slightly toward the mouse.
  function setupMagnetic() {
    if (reduceMotion || !finePointer) return;
    document.querySelectorAll(".hero .btn, .badge, .socials a").forEach(function (el) {
      var pull = el.classList.contains("badge") ? 0.25 : 0.18;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = "translate(" + (dx * pull).toFixed(1) + "px," + (dy * pull * 1.4).toFixed(1) + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  // The glow in the contact block follows the mouse.
  function setupContactGlow() {
    var box = $(".contact");
    if (!box || reduceMotion || !finePointer) return;
    box.addEventListener("pointermove", function (e) {
      var r = box.getBoundingClientRect();
      box.style.setProperty("--cx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      box.style.setProperty("--cy", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
    box.addEventListener("pointerleave", function () {
      box.style.removeProperty("--cx");
      box.style.removeProperty("--cy");
    });
  }

  function setupReveal() {
    if (!motionOK) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-visible");
        io.unobserve(el);
        // Drop the stagger delay once shown so hover effects stay instant.
        setTimeout(function () { el.style.transitionDelay = ""; }, 1400);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach(function (el) {
      // Items side by side come in one after another.
      var group = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); });
      var index = group.indexOf(el);
      if (index > 0) el.style.transitionDelay = Math.min(index, 6) * 90 + "ms";
      io.observe(el);
    });
    // Printing must never hide content that has not scrolled into view yet.
    window.addEventListener("beforeprint", function () {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
    });
  }

  function setupActions() {
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-print]")) window.print();
    });
    var copy = $("#copyEmail");
    if (!copy) return;
    var status = $("#copyStatus");
    var timer;
    copy.addEventListener("click", function () {
      function done(ok) {
        copy.innerHTML = svg(ok ? "check" : "copy");
        status.textContent = ok ? "Copied" : "Press Ctrl+C to copy";
        clearTimeout(timer);
        timer = setTimeout(function () { copy.innerHTML = svg("copy"); status.textContent = ""; }, 2000);
      }
      try {
        navigator.clipboard.writeText(P.email).then(function () { done(true); }, function () { done(false); });
      } catch (err) { done(false); }
    });
  }

  /* ---------- go ---------- */
  renderHero();
  renderMarquee();
  renderAbout();
  renderWork();
  renderExperience();
  renderSkills();
  renderEducation();
  renderContact();
  renderChrome();
  setupTheme();
  setupMenu();
  setupActiveLinks();
  setupReveal();
  setupActions();
  setupProgress();
  setupTypewriter();
  setupCounters();
  setupTilt();
  setupMagnetic();
  setupContactGlow();
})();
