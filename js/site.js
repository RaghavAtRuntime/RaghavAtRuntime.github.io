/*
  Renders the site from window.siteContent (js/content.js) into the empty
  containers in index.html, then adds the interactions: experience tabs, smooth
  project cards, theme toggle, navigation, scroll effects and small touches.
  You shouldn't need to edit this file to update the site's content.
*/
(function () {
  "use strict";

  var content = window.siteContent;
  var icons = window.siteIcons;
  var SVG_NS = "http://www.w3.org/2000/svg";
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = matchMedia("(hover: hover)").matches;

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

  function link(href, className, text) {
    var anchor = el("a", className, text);
    anchor.href = href;
    if (isExternal(href)) {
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

  var toastTimer;
  function toast(message) {
    var node = byId("toast");
    node.textContent = message;
    node.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      node.classList.remove("is-visible");
    }, 2200);
  }

  // Smoothly open or close an element by animating its height.
  // Exposed for js/experiment.js.
  function animateHeight(node, open, done) {
    if (reduceMotion || !node.animate) {
      node.hidden = !open;
      if (done) done();
      return;
    }
    node.hidden = false;
    var full = node.scrollHeight;
    var animation = node.animate(
      [
        { height: (open ? 0 : full) + "px", opacity: open ? 0 : 1 },
        { height: (open ? full : 0) + "px", opacity: open ? 1 : 0 },
      ],
      { duration: Math.min(650, 280 + full * 0.35), easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    node.style.overflow = "hidden";
    animation.onfinish = function () {
      node.style.overflow = "";
      if (!open) node.hidden = true;
      if (done) done();
    };
  }
  window.siteAnimateHeight = animateHeight;

  /* ---------- Hero ---------- */

  function renderHome() {
    var home = content.home;
    setText("home-greeting", home.greeting);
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
    resume.appendChild(svgIcon(icons.contact.arrow));

    var photo = byId("home-photo");
    photo.src = home.photo.src;
    photo.alt = home.photo.alt;

    var stats = byId("home-stats");
    (home.stats || []).forEach(function (stat) {
      var item = el("li", "stat");
      var value = el("span", "stat-value", (stat.prefix || "") + stat.value.toLocaleString("en-US") + (stat.suffix || ""));
      value.dataset.countTo = stat.value;
      value.dataset.prefix = stat.prefix || "";
      value.dataset.suffix = stat.suffix || "";
      item.appendChild(value);
      item.appendChild(el("span", "stat-label", stat.label));
      stats.appendChild(item);
    });
  }

  // The phrase after the lede cycles through home.rotating.
  function setupRotator() {
    var phrases = content.home.rotating || [];
    var target = byId("home-rotator");
    if (!phrases.length) return;
    var index = 0;

    function show(text) {
      var word = el("span", "rotator-word", text);
      target.textContent = "";
      target.appendChild(word);
    }
    show(phrases[0]);
    if (reduceMotion || phrases.length < 2) return;

    setInterval(function () {
      if (document.hidden) return;
      var current = target.firstChild;
      if (current) current.classList.add("is-leaving");
      setTimeout(function () {
        index = (index + 1) % phrases.length;
        show(phrases[index]);
      }, 340);
    }, 3600);
  }

  /* ---------- Experience tabs ---------- */

  function renderExperience() {
    var experience = content.experience;
    setText("experience-title", experience.title);
    setText("experience-intro", experience.intro);

    var list = byId("experience-tablist");
    var panels = byId("experience-panels");
    var indicator = byId("tab-indicator");
    var tabs = [];
    var panelNodes = [];

    experience.roles.forEach(function (role, i) {
      var orgShort = role.org.split(" · ")[0];
      var tab = el("button", "tab");
      tab.type = "button";
      tab.id = "tab-" + i;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", "panel-" + i);
      tab.appendChild(el("span", "tab-name", orgShort));
      tab.appendChild(el("span", "tab-dates", role.dates));
      list.appendChild(tab);
      tabs.push(tab);

      var panel = el("div", "tab-panel");
      panel.id = "panel-" + i;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.appendChild(el("p", "panel-org", role.org + (role.location ? " · " + role.location : "")));
      panel.appendChild(el("h3", null, role.title));
      panel.appendChild(el("p", "panel-dates", role.dates));
      var points = el("ul", "panel-points");
      (role.points || []).forEach(function (point) {
        points.appendChild(el("li", null, point));
      });
      panel.appendChild(points);
      var footer = el("div", "panel-footer");
      appendTags(footer, role.tags);
      (role.links || []).forEach(function (item) {
        var anchor = link(item.href, "panel-link", item.label + " ");
        anchor.appendChild(el("span", null, "→"));
        footer.appendChild(anchor);
      });
      panel.appendChild(footer);
      panels.appendChild(panel);
      panelNodes.push(panel);
    });

    var active = 0;
    function select(i, focus) {
      active = i;
      tabs.forEach(function (tab, j) {
        var on = j === i;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        panelNodes[j].classList.toggle("is-active", on);
        panelNodes[j].hidden = false;
        panelNodes[j].setAttribute("aria-hidden", String(!on));
        if (on) panelNodes[j].removeAttribute("inert");
        else panelNodes[j].setAttribute("inert", "");
      });
      var tab = tabs[i];
      indicator.style.height = tab.offsetHeight + "px";
      indicator.style.transform = "translateY(" + tab.offsetTop + "px)";
      if (focus) tab.focus();
      // On phones, keep the selected pill in view.
      if (list.scrollWidth > list.clientWidth) {
        list.scrollTo({
          left: tab.offsetLeft - 24,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        select(i);
      });
    });
    list.addEventListener("keydown", function (event) {
      var keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (event.key in keys) {
        event.preventDefault();
        select((active + keys[event.key] + tabs.length) % tabs.length, true);
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        select(event.key === "Home" ? 0 : tabs.length - 1, true);
      }
    });
    window.addEventListener("resize", function () {
      select(active);
    });
    select(0);

    var chips = byId("experience-credentials");
    (experience.credentials || []).forEach(function (text) {
      chips.appendChild(el("li", null, text));
    });
  }

  /* ---------- Selected work ---------- */

  function renderWork() {
    var work = content.work;
    setText("work-title", work.title);
    setText("work-intro", work.intro);

    var list = byId("work-list");
    work.items.forEach(function (project) {
      var details = el("details", "work-item spotlight");
      details.id = project.slug;
      var summary = el("summary");
      summary.appendChild(el("span", "work-title", project.title));
      summary.appendChild(el("span", "work-meta", project.meta));
      var toggle = el("span", "work-toggle");
      toggle.setAttribute("aria-hidden", "true");
      summary.appendChild(toggle);
      details.appendChild(summary);

      var body = el("div", "work-body");
      var inner = el("div", "work-body-inner");
      project.paragraphs.forEach(function (paragraph) {
        inner.appendChild(el("p", null, paragraph));
      });
      var tags = el("div", "work-tags");
      appendTags(tags, project.tags);
      inner.appendChild(tags);
      if (project.link) {
        var anchor = link(project.link.href, "work-link", project.link.label);
        anchor.appendChild(svgIcon(icons.contact.arrow));
        inner.appendChild(anchor);
      }
      body.appendChild(inner);
      details.appendChild(body);
      list.appendChild(details);

      // Animate opening and closing instead of snapping.
      summary.addEventListener("click", function (event) {
        if (reduceMotion || !body.animate) return;
        event.preventDefault();
        if (details.open) {
          animateHeight(body, false, function () {
            details.open = false;
            body.hidden = false;
          });
          details.classList.add("is-closing");
        } else {
          details.open = true;
          animateHeight(body, true);
        }
      });
    });

    var archive = byId("work-archive-list");
    if (!work.archive || !work.archive.length) {
      archive.parentNode.hidden = true;
      return;
    }
    setText("work-archive-heading", work.archiveHeading);
    work.archive.forEach(function (item) {
      var li = el("li");
      var anchor = link(item.href, null);
      anchor.appendChild(el("span", null, item.title));
      anchor.appendChild(svgIcon(icons.contact.arrow));
      li.appendChild(anchor);
      archive.appendChild(li);
    });
  }

  /* ---------- Skills, off the clock, contact ---------- */

  function renderSkills() {
    var skills = content.skills;
    setText("skills-title", skills.title);
    var list = byId("skills-list");
    skills.categories.forEach(function (category) {
      var row = el("div", "skill-row");
      row.appendChild(el("dt", null, category.name));
      var tags = el("dd");
      appendTags(tags, category.tags);
      row.appendChild(tags);
      list.appendChild(row);
    });
  }

  function renderOffTheClock() {
    var section = content.offTheClock;
    setText("off-the-clock-title", section.title);
    setText("off-the-clock-intro", section.intro);
    var list = byId("off-the-clock-list");
    section.items.forEach(function (item) {
      var li = el("li");
      var card = item.link ? link(item.link, "hobby spotlight") : el("div", "hobby spotlight");
      var icon = el("span", "hobby-icon");
      icon.appendChild(svgIcon(icons.hobby[item.icon]));
      card.appendChild(icon);
      card.appendChild(el("span", "hobby-title", item.title));
      card.appendChild(el("span", "hobby-caption", item.caption));
      if (item.link) card.appendChild(el("span", "hobby-cta", "Listen ↗"));
      li.appendChild(card);
      list.appendChild(li);
    });
  }

  function renderContact() {
    var contact = content.contact;
    setText("contact-title", contact.title);
    setText("contact-lede", contact.lede);

    var email = byId("contact-email");
    email.textContent = contact.email;
    email.href = "mailto:" + contact.email;

    var copy = byId("copy-email");
    copy.appendChild(svgIcon(icons.contact.copy));
    copy.addEventListener("click", function () {
      var done = function () {
        copy.textContent = "";
        copy.appendChild(svgIcon(icons.contact.check));
        toast("Email copied to clipboard");
        setTimeout(function () {
          copy.textContent = "";
          copy.appendChild(svgIcon(icons.contact.copy));
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(contact.email).then(done, function () {
          location.href = email.href;
        });
      } else {
        location.href = email.href;
      }
    });

    var list = byId("contact-links");
    contact.links.forEach(function (item) {
      var li = el("li");
      var anchor = link(item.href, null);
      anchor.appendChild(svgIcon(icons.contact[item.type]));
      anchor.appendChild(document.createTextNode(item.label));
      li.appendChild(anchor);
      list.appendChild(li);
    });
  }

  function renderFooter() {
    var footer = content.footer;
    setText("footer-name", footer.name + " · " + footer.location);
    setText("footer-updated", footer.updated);
  }

  /* ---------- Theme ---------- */

  function setupThemeToggle() {
    var root = document.documentElement;
    var toggle = byId("theme-toggle");

    function apply(theme) {
      var label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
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
    if (!saved) saved = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    apply(saved === "dark" ? "dark" : "light");

    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      if (reduceMotion || !document.startViewTransition) {
        apply(next);
        return;
      }
      // Circular reveal from the toggle button.
      var box = toggle.getBoundingClientRect();
      var x = box.left + box.width / 2;
      var y = box.top + box.height / 2;
      var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      var transition = document.startViewTransition(function () {
        apply(next);
      });
      transition.ready.then(function () {
        document.documentElement.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
          { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      });
    });
  }

  /* ---------- Navigation ---------- */

  function setupNavigation() {
    var nav = byId("primary-nav");
    var navLinks = nav.querySelectorAll("a[data-nav]");
    var indicator = byId("nav-indicator");

    function setCurrent(page) {
      var current = null;
      navLinks.forEach(function (anchor) {
        var on = anchor.dataset.page === page;
        if (on) {
          anchor.setAttribute("aria-current", "page");
          current = anchor;
        } else {
          anchor.removeAttribute("aria-current");
        }
      });
      if (current) {
        indicator.style.width = current.offsetWidth + "px";
        indicator.style.transform = "translateX(" + current.offsetLeft + "px)";
        indicator.style.opacity = "1";
      } else {
        indicator.style.opacity = "0";
      }
    }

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
      if (target === details && !details.open) details.querySelector("summary").click();
      requestAnimationFrame(function () {
        target.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
    window.addEventListener("hashchange", openDeepLink);
    document.addEventListener("click", function (event) {
      var anchor = event.target.closest('a[href^="#"]');
      if (anchor && anchor.hash === location.hash && anchor.hash.includes(":")) {
        event.preventDefault();
        openDeepLink();
      }
    });
    openDeepLink();
  }

  function setupMobileMenu() {
    var header = byId("topbar");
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
  }

  /* ---------- Scroll effects ---------- */

  // Progress bar, compact header and back-to-top button, in one rAF-throttled handler.
  function setupScrollEffects() {
    var bar = byId("scroll-progress");
    var header = byId("topbar");
    var toTop = byId("to-top");
    var ticking = false;

    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - innerHeight;
      var y = scrollY;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      header.classList.toggle("is-scrolled", y > 12);
      toTop.classList.toggle("is-visible", y > innerHeight * 0.9);
    }
    addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    addEventListener("resize", update);
    update();

    toTop.addEventListener("click", function () {
      scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      byId("home").focus({ preventScroll: true });
    });
  }

  // Sections and cards ease in as they scroll into view.
  function setupReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var selectors = [
      ".section-head",
      ".tabs",
      ".chip-row",
      ".work-item",
      ".archive",
      ".lab-card",
      ".skill-row",
      ".hobby-row > li",
      ".contact-card",
    ];
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var node = entry.target;
          observer.unobserve(node);
          node.classList.add("is-visible");
          var delay = parseFloat(node.style.getPropertyValue("--reveal-delay")) || 0;
          setTimeout(function () {
            node.classList.remove("reveal", "is-visible");
            node.style.removeProperty("--reveal-delay");
          }, delay * 1000 + 900);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    selectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node) {
        if (node.getBoundingClientRect().top < innerHeight) return;
        var siblings = node.parentNode.querySelectorAll(":scope > " + node.tagName);
        var index = Array.prototype.indexOf.call(siblings, node);
        node.style.setProperty("--reveal-delay", Math.min(index, 5) * 0.07 + "s");
        node.classList.add("reveal");
        observer.observe(node);
      });
    });
  }

  // Hero stats count up the first time they're on screen.
  function setupCountUp() {
    var nodes = document.querySelectorAll("[data-count-to]");
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        var node = entry.target;
        var target = Number(node.dataset.countTo);
        var start = performance.now();
        (function tick(now) {
          var progress = Math.min((now - start) / 1400, 1);
          var value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
          node.textContent = node.dataset.prefix + value.toLocaleString("en-US") + node.dataset.suffix;
          if (progress < 1) requestAnimationFrame(tick);
        })(start);
      });
    });
    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  // A soft light follows the cursor across cards, and the portrait tilts slightly.
  function setupPointerEffects() {
    if (!canHover || reduceMotion) return;
    document.addEventListener(
      "pointermove",
      function (event) {
        var card = event.target.closest && event.target.closest(".spotlight");
        if (!card) return;
        var box = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - box.left + "px");
        card.style.setProperty("--my", event.clientY - box.top + "px");
      },
      { passive: true },
    );

    var photo = byId("hero-photo");
    photo.addEventListener("pointermove", function (event) {
      var box = photo.getBoundingClientRect();
      var x = (event.clientX - box.left) / box.width - 0.5;
      var y = (event.clientY - box.top) / box.height - 0.5;
      photo.style.setProperty("--tilt-y", (x * 10).toFixed(2) + "deg");
      photo.style.setProperty("--tilt-x", (-y * 10).toFixed(2) + "deg");
    });
    photo.addEventListener("pointerleave", function () {
      photo.style.setProperty("--tilt-x", "0deg");
      photo.style.setProperty("--tilt-y", "0deg");
    });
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
    setupRotator,
    setupScrollEffects,
    setupCountUp,
    setupReveal,
    setupPointerEffects,
  ].forEach(function (step) {
    try {
      step();
    } catch (error) {
      console.error(error);
    }
  });

  // For anyone who opens the console: hello.
  try {
    console.log("%craghav@runtime:~$ %cwhoami", "color:#55613f;font-weight:700", "color:inherit");
    console.log(
      "You opened the console, so you're my kind of visitor. The site is plain HTML, CSS and JS: github.com/RaghavAtRuntime/raghavatruntime.github.io",
    );
  } catch (error) {}
})();
