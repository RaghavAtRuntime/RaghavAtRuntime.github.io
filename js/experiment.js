/*
  "Try it yourself": a confidence-interval calibration test.

  Visitors give a low and a high guess for five questions, aiming to be 90% sure
  each range contains the answer. The result shows how many ranges caught the
  truth, compares that hit rate with a published study, and links it back to how
  model scores get calibrated. Nothing is stored. On completion it pushes a
  "calibration_experiment" event (hit count only) to the Google Tag Manager
  dataLayer; nothing about the visitor's answers is sent.
*/
(function () {
  "use strict";

  var data = window.siteContent.experiment;
  var form = document.getElementById("lab-form");
  var resultEl = document.getElementById("lab-result");
  if (!data || !form || !resultEl) return;

  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return key in values ? values[key] : match;
    });
  }

  // Accept "384,400", "384 400", "1.5k" and "2m" style answers.
  function parse(value) {
    var text = String(value).trim().toLowerCase().replace(/[,\s_]/g, "");
    if (!text) return NaN;
    var scale = 1;
    if (/k$/.test(text)) {
      scale = 1e3;
      text = text.slice(0, -1);
    } else if (/m$/.test(text)) {
      scale = 1e6;
      text = text.slice(0, -1);
    }
    return text === "" || isNaN(text) ? NaN : Number(text) * scale;
  }

  function format(value, unit) {
    if (unit === "year") return String(value);
    return Number(value).toLocaleString("en-US", { maximumFractionDigits: 2 });
  }

  document.getElementById("lab-eyebrow").textContent = data.eyebrow;
  document.getElementById("lab-title").textContent = data.title;
  document.getElementById("lab-intro").textContent = data.intro;

  // The test stays folded away until the visitor opens it.
  var body = document.getElementById("lab-body");
  var opener = document.getElementById("lab-open");
  if (body && opener) {
    opener.textContent = data.open || "Take the test";
    opener.addEventListener("click", function () {
      var open = opener.getAttribute("aria-expanded") !== "true";
      opener.setAttribute("aria-expanded", String(open));
      opener.textContent = open ? "Close the test" : data.open || "Take the test";
      var animate = window.siteAnimateHeight || function (node, show, done) {
        node.hidden = !show;
        if (done) done();
      };
      animate(body, open, function () {
        if (open) rows[0].low.focus({ preventScroll: true });
      });
    });
  }

  var rows = [];
  var list = el("ol", "lab-questions");
  data.questions.forEach(function (question) {
    var item = el("li", "lab-question");
    var prompt = el("p", "lab-question-prompt", question.prompt);
    prompt.style.margin = "0";
    prompt.appendChild(el("span", "lab-question-unit", "in " + question.unit));
    item.appendChild(prompt);

    var range = el("div", "lab-range");
    function input(kind) {
      var id = "lab-" + question.id + "-" + kind;
      var label = el("label", null, question.prompt + ", " + data.labels[kind].toLowerCase() + " guess");
      label.htmlFor = id;
      var field = el("input", "lab-input");
      field.id = id;
      field.type = "text";
      field.inputMode = "decimal";
      field.autocomplete = "off";
      field.placeholder = data.labels[kind];
      range.appendChild(label);
      range.appendChild(field);
      return field;
    }
    var low = input("low");
    range.appendChild(el("span", null, "to"));
    var high = input("high");
    item.appendChild(range);

    var verdict = el("p", "lab-verdict");
    verdict.hidden = true;
    item.appendChild(verdict);

    list.appendChild(item);
    rows.push({ question: question, item: item, low: low, high: high, verdict: verdict });
  });
  form.appendChild(list);

  var submitRow = el("div", "lab-submit-row");
  var submit = el("button", "lab-submit", data.labels.submit);
  submit.type = "submit";
  var error = el("p", "lab-error");
  error.setAttribute("role", "alert");
  submitRow.appendChild(submit);
  submitRow.appendChild(error);
  form.appendChild(submitRow);

  function renderStudy(rate) {
    var study = data.study;
    var wrap = el("div", "lab-study");
    wrap.appendChild(el("h4", "lab-study-heading", study.heading));
    wrap.appendChild(el("p", "lab-study-body", study.body));

    study.groups.forEach(function (group) {
      var figure = el("div", "lab-chart");
      figure.appendChild(el("p", "lab-chart-label", group.label));
      var bars = el("ul", "lab-bars");
      group.rows.forEach(function (row) {
        var value = Number(fill(row.value, { rate: rate }));
        var item = el("li", "lab-bar" + (row.highlight ? " is-highlight" : ""));
        item.appendChild(el("span", "lab-bar-label", row.label));
        var track = el("span", "lab-bar-track");
        var bar = el("span", "lab-bar-fill");
        bar.dataset.value = value;
        track.appendChild(bar);
        item.appendChild(track);
        item.appendChild(el("span", "lab-bar-value", value + "%"));
        bars.appendChild(item);
      });
      figure.appendChild(bars);
      wrap.appendChild(figure);
    });

    wrap.appendChild(el("p", "lab-source", study.source));
    return wrap;
  }

  function reset() {
    rows.forEach(function (row) {
      row.low.value = "";
      row.high.value = "";
      row.low.disabled = row.high.disabled = false;
      row.low.removeAttribute("aria-invalid");
      row.high.removeAttribute("aria-invalid");
      row.item.classList.remove("is-hit", "is-miss");
      row.verdict.hidden = true;
    });
    submitRow.hidden = false;
    error.textContent = "";
    resultEl.hidden = true;
    rows[0].low.focus();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var valid = true;
    rows.forEach(function (row) {
      var low = parse(row.low.value);
      var high = parse(row.high.value);
      var ok = !isNaN(low) && !isNaN(high) && low <= high;
      row.low.setAttribute("aria-invalid", String(isNaN(low) || !ok));
      row.high.setAttribute("aria-invalid", String(isNaN(high) || !ok));
      row.range = [low, high];
      if (!ok) valid = false;
    });
    if (!valid) {
      error.textContent = data.labels.missing;
      return;
    }
    error.textContent = "";

    var hits = 0;
    rows.forEach(function (row) {
      var answer = row.question.answer;
      var hit = answer >= row.range[0] && answer <= row.range[1];
      if (hit) hits++;
      row.low.disabled = row.high.disabled = true;
      row.item.classList.add(hit ? "is-hit" : "is-miss");
      row.verdict.textContent = "";
      row.verdict.appendChild(el("span", "lab-verdict-mark", hit ? "✓" : "✗"));
      row.verdict.appendChild(document.createTextNode("Answer: "));
      row.verdict.appendChild(el("strong", null, row.question.display));
      row.verdict.appendChild(
        document.createTextNode(
          " · your range " +
            format(row.range[0], row.question.unit) +
            " to " +
            format(row.range[1], row.question.unit),
        ),
      );
      row.verdict.hidden = false;
    });
    submitRow.hidden = true;

    var total = rows.length;
    var rate = Math.round((hits / total) * 100);
    var copy = data.results;
    var bucket = copy.buckets.filter(function (b) {
      return hits >= b.min;
    })[0];

    resultEl.textContent = "";
    resultEl.appendChild(
      el("h3", "lab-result-heading", fill(copy.heading, { hits: hits, total: total })),
    );
    resultEl.appendChild(el("p", "lab-result-choice", bucket.text));
    resultEl.appendChild(el("p", "lab-result-body", copy.body));
    resultEl.appendChild(renderStudy(rate));
    resultEl.appendChild(el("p", "lab-closing", data.closing));

    var actions = el("div", "lab-actions");
    var retry = el("button", "lab-retry", data.links.retry);
    retry.type = "button";
    retry.addEventListener("click", reset);
    var more = el("a", "lab-more", data.links.more.label);
    more.href = data.links.more.href;
    actions.appendChild(retry);
    actions.appendChild(more);
    resultEl.appendChild(actions);

    resultEl.hidden = false;
    resultEl.focus({ preventScroll: true });
    resultEl.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });

    var fills = resultEl.querySelectorAll(".lab-bar-fill");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        fills.forEach(function (bar) {
          bar.style.width = bar.dataset.value + "%";
        });
      });
    });

    // Analytics: Google Tag Manager picks this up from the dataLayer
    // (trigger: Custom Event "calibration_experiment").
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: "calibration_experiment", hits: hits, total: total });
    }
  });
})();
