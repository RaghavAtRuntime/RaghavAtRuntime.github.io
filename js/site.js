/*
  Renders the site from window.siteContent (js/content.js) into the empty
  containers in index.html, then wires up the theme toggle, navigation, mobile
  menu, scroll reveals and count-up figures. You shouldn't need to edit this
  file to update the site's content.
*/
(function () {
  "use strict";

  var content = window.siteContent;
  var icons = window.siteIcons;
  var SVG_NS = "http://www.w3.org/2000/svg";
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Helpers ---------- */

  function byId(id) {
    return document.getElementById(id);
  }

  function setText(id, text) {
    byId(id).textContent = text || "";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function isExternal(href) {
    return /^https?:/.test(href) || /\.pdf$/.test(href);
  }

  function link(item, className) {
    var anchor = el("a", className, item.label);
    anchor.href = item.href;
    if (item.external || isExternal(item.href)) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    return anchor;
  }

  function svgIcon(markup, className) {
    var svg = document.createElementNS(SVG_NS, "svg");
    if (className) svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = (markup || []).join("");
    return svg;
  }

  function appendTags(parent, tags) {
    (tags || []).forEach(function (tag) {
      parent.appendChild(el("span", "tag", tag));
    });
  }

  /* ---------- Home ---------- */

  function renderHome() {
    var home = content.home;
    setText("home-title", home.title);
    setText("home-lede", home.lede);

    var facts = byId("home-facts");
    home.facts.forEach(function (fact) {
      var dt = el("dt");
      dt.appendChild(svgIcon(icons.fact[fact[0].toLowerCase()] || icons.fact.location, "fact-icon"));
      dt.appendChild(el("span", "fact-label", fact[0]));
      facts.appendChild(dt);
      facts.appendChild(el("dd", null, fact[1]));
    });

    var cta = byId("home-cta");
    cta.textContent = home.cta.label;
    cta.href = home.cta.href;
    var resume = byId("home-resume");
    resume.textContent = home.resume.label;
    resume.href = home.resume.href;

    var photo = byId("home-photo");
    photo.src = home.photo.src;
    photo.alt = home.photo.alt;
  }

  /* ---------- Experience ---------- */

  function renderExperience() {
    var experience = content.experience;
    setText("experience-title", experience.title);
    setText("experience-intro", experience.intro);

    var timeline = byId("experience-timeline");
    experience.roles.forEach(function (role, index) {
      var item = el("article", "journey-item");
      var number = index + 1;
      item.appendChild(el("span", "journey-number", (number < 10 ? "0" : "") + number));

      var body = el("div", "journey-body");
      body.appendChild(el("p", "journey-label", role.org + (role.location ? " · " + role.location : "")));
      body.appendChild(el("h3", null, role.title));
      body.appendChild(el("p", "journey-role", role.dates));

      var points = el("ul", "journey-points");
      (role.points || []).forEach(function (point) {
        points.appendChild(el("li", null, point));
      });
      body.appendChild(points);

      if (role.links && role.links.length) {
        var more = el("p", "journey-read-more");
        role.links.forEach(function (item, i) {
          if (i) more.appendChild(document.createTextNode(" · "));
          more.appendChild(link({ label: item.label + " \u2192", href: item.href }));
        });
        body.appendChild(more);
      }

      var tags = el("div", "journey-themes");
      appendTags(tags, role.tags);
      body.appendChild(tags);
      item.appendChild(body);
      timeline.appendChild(item);
    });

    var education = experience.education;
    setText("education-heading", education.heading);
    var list = byId("education-list");
    education.items.forEach(function (entry) {
      var item = el("div", "credential");
      var icon = el("span", "credential-icon");
      icon.appendChild(svgIcon(icons.fact[entry.icon]));
      item.appendChild(icon);
      var text = el("div", "credential-content");
      text.appendChild(el("span", "credential-label", entry.label));
      text.appendChild(el("strong", null, entry.value));
      if (entry.detail) text.appendChild(el("span", "credential-detail", entry.detail));
      if (entry.tags) {
        var tags = el("div", "credential-distinctions");
        appendTags(tags, entry.tags);
        text.appendChild(tags);
      }
      item.appendChild(text);
      list.appendChild(item);
    });
  }

  /* ---------- Selected work ---------- */

  function renderWork() {
    var work = content.work;
    setText("work-title", work.title);
    setText("work-intro", work.intro);

    var list = byId("work-list");
    work.items.forEach(function (project) {
      var details = el("details", "case-study");
      details.id = project.slug;
      var summary = el("summary");
      summary.appendChild(el("span", "case-title", project.title));
      var meta = el("span", "case-meta", project.meta);
      meta.appendChild(el("span", "case-toggle"));
      summary.appendChild(meta);
      details.appendChild(summary);

      var body = el("div", "case-body");
      project.paragraphs.forEach(function (paragraph) {
        body.appendChild(el("p", null, paragraph));
      });
      var tags = el("div");
      appendTags(tags, project.tags);
      body.appendChild(tags);
      if (project.link) body.appendChild(link(project.link, "case-pdf-link"));
      details.appendChild(body);
      list.appendChild(details);
    });

    var archive = byId("work-archive-list");
    if (!work.archive || !work.archive.length) {
      archive.parentNode.hidden = true;
      return;
    }
    setText("work-archive-heading", work.archiveHeading);
    work.archive.forEach(function (item) {
      var li = el("li");
      li.appendChild(link({ label: item.title + " \u2197", href: item.href }));
      archive.appendChild(li);
    });
  }

  /* ---------- Skills ---------- */

  function renderSkills() {
    var skills = content.skills;
    setText("skills-title", skills.title);
    var grid = byId("skills-grid");
    skills.categories.forEach(function (category, index) {
      var column = el("article", "capability");
      var header = el("div", "capability-header");
      var icon = el("span", "capability-icon");
      icon.appendChild(svgIcon(icons.skill[category.icon]));
      header.appendChild(icon);
      header.appendChild(el("span", "capability-number", "0" + (index + 1)));
      column.appendChild(header);
      column.appendChild(el("h3", null, category.name));
      var tags = el("div", "capability-tags");
      appendTags(tags, category.tags);
      column.appendChild(tags);
      grid.appendChild(column);
    });
  }

  /* ---------- Off the clock ---------- */

  function renderOffTheClock() {
    var section = content.creativeWork;
    setText("off-the-clock-title", section.title);
    setText("off-the-clock-intro", section.intro);

    var list = byId("off-the-clock-list");
    section.items.forEach(function (item) {
      var card = item.link ? link(item.link, "feature-item") : el("article", "feature-item feature-item--static");
      card.textContent = "";
      if (item.link) card.setAttribute("aria-label", item.title + " — " + item.meta);
      if (item.media && item.media.src) {
        var media = el("span", "feature-media feature-media--image");
        media.setAttribute("aria-hidden", "true");
        if (item.media.aspectRatio) media.style.aspectRatio = item.media.aspectRatio;
        var image = el("img");
        image.src = item.media.src;
        image.alt = "";
        image.loading = "lazy";
        media.appendChild(image);
        card.appendChild(media);
      }
      card.appendChild(el("h2", null, item.title));
      if (item.meta) card.appendChild(el("p", "feature-meta", item.meta));
      if (item.summary) card.appendChild(el("p", "feature-summary", item.summary));
      if (item.link) card.appendChild(el("span", "feature-cta", item.link.label + " \u2197"));
      list.appendChild(card);
    });
  }

  /* ---------- Contact and footer ---------- */

  function renderContact() {
    var contact = content.contact;
    setText("contact-title", contact.title);
    setText("contact-lede", contact.lede);
    var list = byId("contact-list");
    contact.links.forEach(function (item) {
      var li = el("li");
      li.appendChild(svgIcon(icons.contact[item.type], "icon"));
      var anchor = link(item);
      anchor.appendChild(el("span", "contact-sub", item.sublabel));
      li.appendChild(anchor);
      list.appendChild(li);
    });
  }

  function renderFooter() {
    var footer = content.footer;
    setText("footer-name", footer.name + " - " + footer.location);
    setText("footer-updated", footer.updated);
  }

  /* ---------- Behaviour ---------- */

  function setupThemeToggle() {
    var root = document.documentElement;
    var toggle = byId("theme-toggle");

    function applyTheme(theme) {
      var label =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      root.setAttribute("data-theme", theme);
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
      try {
        localStorage.setItem("raghav-theme", theme);
      } catch (error) {}
    }

    var saved = null;
    try {
      saved = localStorage.getItem("raghav-theme");
    } catch (error) {}
    if (!saved) {
      saved = matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    applyTheme(saved === "dark" ? "dark" : "light");

    toggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  function setupNavigation() {
    var navLinks = document.querySelectorAll("nav a[data-nav]");

    function setCurrent(page) {
      navLinks.forEach(function (anchor) {
        if (anchor.dataset.page === page) anchor.setAttribute("aria-current", "page");
        else anchor.removeAttribute("aria-current");
      });
    }

    // Highlight the nav link for the section crossing the middle of the viewport.
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setCurrent(entry.target.dataset.page);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    document.querySelectorAll("main > section[data-page]").forEach(function (section) {
      observer.observe(section);
    });

    // "#work:<slug>" opens that project and scrolls to it.
    function openDeepLink() {
      var parts = location.hash.slice(1).split(":");
      if (parts.length < 2) return;
      var details = byId(parts[1]);
      var target = details && details.tagName === "DETAILS" ? details : byId(parts[0]);
      if (!target) return;
      if (target === details) details.open = true;
      requestAnimationFrame(function () {
        target.scrollIntoView({ block: "start" });
      });
    }

    window.addEventListener("hashchange", openDeepLink);
    // Clicking a deep link that is already in the URL doesn't fire hashchange.
    document.addEventListener("click", function (event) {
      var anchor = event.target.closest('a[href^="#"]');
      if (anchor && anchor.hash === location.hash && anchor.hash.includes(":")) {
        event.preventDefault();
        openDeepLink();
      }
    });
    openDeepLink();
  }

  // Figures like "3,000+" and "50%" count up the first time they scroll into view.
  function setupCountUp() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var pattern = /(\d{1,3}(?:,\d{3})+|\d+)([+%])/g;
    var walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
    var textNodes = [];
    while (walker.nextNode()) {
      if (pattern.test(walker.currentNode.nodeValue)) textNodes.push(walker.currentNode);
      pattern.lastIndex = 0;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        var node = entry.target;
        var target = Number(node.dataset.value.replace(/,/g, ""));
        var grouped = node.dataset.value.indexOf(",") !== -1;
        var suffix = node.dataset.suffix;
        var start = performance.now();
        (function tick(now) {
          var progress = Math.min((now - start) / 1200, 1);
          var current = Math.round(target * (1 - Math.pow(1 - progress, 3)));
          node.textContent = (grouped ? current.toLocaleString("en-US") : current) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        })(start);
      });
    });

    textNodes.forEach(function (textNode) {
      var fragment = document.createDocumentFragment();
      var text = textNode.nodeValue;
      var last = 0;
      text.replace(pattern, function (match, value, suffix, offset) {
        fragment.appendChild(document.createTextNode(text.slice(last, offset)));
        var span = el("span", "count-up", match);
        span.dataset.value = value;
        span.dataset.suffix = suffix;
        fragment.appendChild(span);
        observer.observe(span);
        last = offset + match.length;
      });
      fragment.appendChild(document.createTextNode(text.slice(last)));
      textNode.parentNode.replaceChild(fragment, textNode);
    });
  }

  // Sections and cards ease in as they scroll into view. Skipped entirely
  // under reduced motion, so content is never hidden.
  function setupReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var groups = [
      "section[data-page]:not(#home) > h1",
      "section[data-page]:not(#home) > .section-intro",
      ".journey-item",
      ".credential",
      "details.case-study",
      ".research-strip",
      ".lab-card",
      ".capability",
      ".feature-item",
      ".contact-lede",
      ".contact-list li",
    ];

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var node = entry.target;
          observer.unobserve(node);
          node.classList.add("is-visible");
          // Once revealed, hand transforms back to the element's own hover styles.
          var delay = parseFloat(node.style.getPropertyValue("--reveal-delay"));
          setTimeout(
            function () {
              node.classList.remove("reveal", "is-visible");
              node.style.removeProperty("--reveal-delay");
            },
            delay * 1000 + 800,
          );
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    groups.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node) {
        // Anything already on screen when the page loads stays put.
        if (node.getBoundingClientRect().top < window.innerHeight) return;
        // Stagger siblings of the same kind (e.g. a row of cards).
        var index = Array.prototype.indexOf.call(
          node.parentNode.querySelectorAll(":scope > " + node.tagName),
          node,
        );
        node.style.setProperty(
          "--reveal-delay",
          Math.min(index, 5) * 0.07 + "s",
        );
        node.classList.add("reveal");
        observer.observe(node);
      });
    });
  }

  // Figures like "220+" and "40%" count up the first time they scroll into view.
  function setupCountUp() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var pattern = /(\d{1,3}(?:,\d{3})+|\d+)([+%])/g;
    var walker = document.createTreeWalker(
      document.querySelector("main"),
      NodeFilter.SHOW_TEXT,
    );
    var textNodes = [];
    while (walker.nextNode()) {
      if (pattern.test(walker.currentNode.nodeValue)) {
        textNodes.push(walker.currentNode);
      }
      pattern.lastIndex = 0;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        var node = entry.target;
        var target = Number(node.dataset.value.replace(/,/g, ""));
        var grouped = node.dataset.value.indexOf(",") !== -1;
        var suffix = node.dataset.suffix;
        var start = performance.now();
        (function tick(now) {
          var progress = Math.min((now - start) / 1200, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.round(target * eased);
          node.textContent =
            (grouped ? current.toLocaleString("en-US") : current) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        })(start);
      });
    });

    textNodes.forEach(function (textNode) {
      var fragment = document.createDocumentFragment();
      var text = textNode.nodeValue;
      var last = 0;
      text.replace(pattern, function (match, value, suffix, offset) {
        fragment.appendChild(document.createTextNode(text.slice(last, offset)));
        // The real figure stays in place until the animation starts.
        var span = el("span", "count-up", match);
        span.dataset.value = value;
        span.dataset.suffix = suffix;
        fragment.appendChild(span);
        observer.observe(span);
        last = offset + match.length;
      });
      fragment.appendChild(document.createTextNode(text.slice(last)));
      textNode.parentNode.replaceChild(fragment, textNode);
    });
  }

  // Small screens: the nav collapses into a drop-down menu behind a toggle button.
  function setupMobileMenu() {
    var header = document.querySelector(".topbar");
    var toggle = byId("nav-toggle");
    var nav = byId("primary-nav");

    function setOpen(open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("nav-open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    var desktop = matchMedia("(min-width: 761px)");
    var close = function () {
      setOpen(false);
    };
    // Safari before 14 only supports the older addListener API.
    if (desktop.addEventListener) desktop.addEventListener("change", close);
    else desktop.addListener(close);
  }

  // Each part runs independently, so a problem in one can't stop the rest.
  [
    renderHome,
    renderExperience,
    renderWork,
    renderSkills,
    renderOffTheClock,
    renderContact,
    renderFooter,
    setupThemeToggle,
    setupNavigation,
    setupMobileMenu,
    setupCountUp,
    setupReveal,
  ].forEach(function (step) {
    try {
      step();
    } catch (error) {
      console.error(error);
    }
  });

  // For anyone who opens the console: hello.
  try {
    console.log(
      "%craghav@runtime:~$ %cwhoami",
      "color:#2e5b55;font-weight:600",
      "color:inherit",
    );
    console.log(
      "You opened the console, so you're my kind of visitor. The whole site is plain HTML, CSS and JS: github.com/RaghavAtRuntime/raghavatruntime.github.io",
    );
  } catch (error) {}
})();
