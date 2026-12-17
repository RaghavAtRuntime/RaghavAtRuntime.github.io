/*
  Renders the site from window.siteContent (js/content.js) into index.html.
  Interaction is deliberately minimal: rows open in place, the theme toggles,
  the hero shows Toronto local time, and the masthead marks the current
  section. No scroll animation. You shouldn't need to edit this file.
*/
(function () {
  "use strict";

  var content = window.siteContent;

  /* ---------- Helpers ---------- */

  function byId(id) {
    return document.getElementById(id);
  }

  function setText(id, text) {
    var node = byId(id);
    if (node) node.textContent = text || "";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isExternal(href) {
    return /^https?:/.test(href) || /\.pdf$/.test(href);
  }

  function link(href, text, className) {
    var anchor = el("a", className, text);
    anchor.href = href;
    if (isExternal(href)) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    return anchor;
  }

  /* ---------- Hero ---------- */

  function renderHero() {
    var home = content.home;
    byId("wordmark").textContent = home.name;
    setText("hero-name", home.name);
    setText("hero-positioning", home.positioning);
    setText("hero-role", home.role);
    setText("hero-location", home.location);

    var photo = byId("hero-photo");
    photo.src = home.photo.src;
    photo.alt = home.photo.alt;

    var links = byId("hero-links");
    home.links.forEach(function (item) {
      var li = el("li");
      li.appendChild(link(item.href, item.label));
      links.appendChild(li);
    });
  }

  // "22:04 EST": Toronto local time, refreshed every 30 seconds.
  function setupClock() {
    var node = byId("hero-clock");
    var zone = content.home.timeZone || "America/Toronto";
    var format = new Intl.DateTimeFormat("en-CA", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZoneName: "short",
    });
    function tick() {
      var parts = format.formatToParts(new Date());
      function get(type) {
        var part = parts.filter(function (p) {
          return p.type === type;
        })[0];
        return part ? part.value : "";
      }
      node.textContent = get("hour") + ":" + get("minute") + " " + get("timeZoneName");
      node.dateTime = new Date().toISOString();
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Key figures ---------- */

  function renderFigures() {
    var figures = content.figures;
    setText("figures-title", figures.title);
    var body = byId("figures-rows");
    figures.rows.forEach(function (row) {
      var tr = el("tr");
      tr.appendChild(el("td", "year", row.year || "\u2014"));
      tr.appendChild(el("td", null, row.label));
      tr.appendChild(el("td", "value", row.value));
      body.appendChild(tr);
    });
  }

  /* ---------- Expandable ledger rows ---------- */

  // A <details> row whose marker reads + when closed and − when open.
  function ledgerRow(className, cells, buildBody) {
    var details = el("details", "entry " + className);
    var summary = el("summary");
    cells.forEach(function (cell) {
      summary.appendChild(cell);
    });
    var mark = el("span", "entry-mark", "+");
    mark.setAttribute("aria-hidden", "true");
    summary.appendChild(mark);
    details.appendChild(summary);
    var body = el("div", "entry-body");
    buildBody(body);
    details.appendChild(body);
    details.addEventListener("toggle", function () {
      mark.textContent = details.open ? "\u2212" : "+";
    });
    return details;
  }

  function titleCell(title, sub) {
    var cell = el("span", "entry-title", title);
    if (sub) cell.appendChild(el("span", "entry-sub", sub));
    return cell;
  }

  function metaLine(label, text) {
    var meta = el("p", "entry-meta");
    meta.appendChild(el("span", "entry-meta-label", label + "  "));
    meta.appendChild(document.createTextNode(text));
    return meta;
  }

  /* ---------- Experience ---------- */

  function renderExperience() {
    var experience = content.experience;
    setText("experience-title", experience.title);
    setText("experience-intro", experience.intro);
    var list = byId("experience-rows");

    experience.roles.forEach(function (role) {
      var cells = [
        el("span", "exp-dates", role.dates),
        titleCell(role.title, role.org),
        el("span", "exp-loc", role.location || ""),
      ];
      list.appendChild(
        ledgerRow("exp-row", cells, function (body) {
          var points = el("ul");
          (role.points || []).forEach(function (point) {
            points.appendChild(el("li", null, point));
          });
          body.appendChild(points);
          if (role.focus) body.appendChild(metaLine("Focus", role.focus));
          if (role.links && role.links.length) {
            var links = el("p", "entry-links");
            role.links.forEach(function (item) {
              links.appendChild(link(item.href, item.label + " \u2192"));
            });
            body.appendChild(links);
          }
        }),
      );
    });
  }

  /* ---------- Work index ---------- */

  function renderWork() {
    var work = content.work;
    setText("work-title", work.title);
    setText("work-intro", work.intro);
    var list = byId("work-rows");

    work.items.forEach(function (item) {
      var cells = [
        el("span", "work-year", item.year || "\u2014"),
        titleCell(item.title),
        el("span", "work-focus", item.focus || ""),
      ];

      // Rows with only a link are plain links; the arrow shows on hover.
      if (!item.paragraphs && item.link) {
        var wrap = el("div", "entry work-row");
        var anchor = link(item.link.href, null, "entry-line");
        cells.forEach(function (cell) {
          anchor.appendChild(cell);
        });
        var arrow = el("span", "entry-mark", isExternal(item.link.href) ? "\u2197" : "\u2192");
        arrow.setAttribute("aria-hidden", "true");
        anchor.appendChild(arrow);
        wrap.appendChild(anchor);
        list.appendChild(wrap);
        return;
      }

      var row = ledgerRow("work-row", cells, function (body) {
        (item.paragraphs || []).forEach(function (paragraph) {
          body.appendChild(el("p", null, paragraph));
        });
        if (item.context) body.appendChild(metaLine("Context", item.context));
        if (item.link) {
          var links = el("p", "entry-links");
          links.appendChild(link(item.link.href, (item.link.label || "Open") + " \u2197"));
          body.appendChild(links);
        }
      });
      if (item.slug) row.id = item.slug;
      list.appendChild(row);
    });
  }

  /* ---------- Capabilities, education, outside work, contact ---------- */

  function definitionRow(term, definition) {
    var row = el("div");
    row.appendChild(el("dt", null, term));
    var dd = el("dd");
    if (typeof definition === "string") dd.textContent = definition;
    else dd.appendChild(definition);
    row.appendChild(dd);
    return row;
  }

  function renderSkills() {
    var skills = content.skills;
    setText("skills-title", skills.title);
    var list = byId("skills-rows");
    skills.categories.forEach(function (category) {
      list.appendChild(definitionRow(category.name, category.tags.join(", ")));
    });
  }

  function renderEducation() {
    var education = content.education;
    setText("education-title", education.title);
    var body = byId("education-rows");
    education.rows.forEach(function (row) {
      var tr = el("tr");
      tr.appendChild(el("td", "year", row.year));
      var cell = el("td");
      cell.appendChild(el("span", "entry-title", row.title));
      if (row.detail) cell.appendChild(el("span", "detail", row.detail));
      tr.appendChild(cell);
      body.appendChild(tr);
    });
  }

  // e.g. "Guitar (@guitaraghav), bouldering, squash, strategy games and Atlas, a golden retriever."
  function renderOutside() {
    var outside = content.outside;
    setText("outside-title", outside.title);
    var p = byId("outside-text");
    var items = outside.items;
    items.forEach(function (item, i) {
      var label = i === 0 ? item.label.charAt(0).toUpperCase() + item.label.slice(1) : item.label;
      if (item.href && !item.note) {
        p.appendChild(link(item.href, label));
      } else {
        p.appendChild(document.createTextNode(label));
        if (item.note) {
          p.appendChild(document.createTextNode(" ("));
          p.appendChild(item.href ? link(item.href, item.note) : document.createTextNode(item.note));
          p.appendChild(document.createTextNode(")"));
        }
      }
      var sep = i < items.length - 2 ? ", " : i === items.length - 2 ? " and " : ".";
      p.appendChild(document.createTextNode(sep));
    });
  }

  function renderContact() {
    var contact = content.contact;
    setText("contact-title", contact.title);
    setText("contact-note", contact.note);
    var list = byId("contact-rows");
    contact.rows.forEach(function (row) {
      list.appendChild(definitionRow(row.label, row.href ? link(row.href, row.value) : row.value));
    });
  }

  function renderFooter() {
    var footer = content.footer;
    setText("footer-name", footer.name + " \u00b7 " + footer.location);
    setText("footer-updated", footer.updated);
  }

  /* ---------- Behaviour ---------- */

  function setupTheme() {
    var root = document.documentElement;
    var toggle = byId("theme-toggle");
    function current() {
      var set = root.getAttribute("data-theme");
      if (set) return set;
      return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    function label() {
      var dark = current() === "dark";
      toggle.textContent = dark ? "Light" : "Dark";
      toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    toggle.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("raghav-theme", next);
      } catch (error) {}
      label();
    });
    label();
  }

  // Underline the masthead link for the section being read.
  function setupNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = document.querySelectorAll(".masthead-nav a[href^='#']");
    var map = {};
    links.forEach(function (a) {
      map[a.getAttribute("href").slice(1)] = a;
    });
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            a.removeAttribute("aria-current");
          });
          var match = map[entry.target.id];
          if (match) match.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach(function (section) {
      observer.observe(section);
    });
  }

  // "#work:<slug>" opens that row and jumps to it.
  function setupDeepLinks() {
    function open() {
      var parts = location.hash.slice(1).split(":");
      if (parts.length < 2) return;
      var row = byId(parts[1]);
      if (!row || row.tagName !== "DETAILS") return;
      row.open = true;
      row.scrollIntoView({ block: "start" });
    }
    window.addEventListener("hashchange", open);
    document.addEventListener("click", function (event) {
      var anchor = event.target.closest('a[href^="#"]');
      if (anchor && anchor.hash === location.hash && anchor.hash.indexOf(":") !== -1) {
        event.preventDefault();
        open();
      }
    });
    open();
  }

  [
    renderHero,
    renderFigures,
    renderExperience,
    renderWork,
    renderSkills,
    renderEducation,
    renderOutside,
    renderContact,
    renderFooter,
    setupClock,
    setupTheme,
    setupNav,
    setupDeepLinks,
  ].forEach(function (step) {
    try {
      step();
    } catch (error) {
      console.error(error);
    }
  });
})();
