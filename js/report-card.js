/* ArgonMesh Static Report Card & A2A Leaderboard Progressive Enhancement (Zero-XSS) */
(function () {
  "use strict";

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } finally {
      document.body.removeChild(ta);
    }
  }

  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-copy-target");
      var el = targetId ? document.getElementById(targetId) : null;
      if (!el) return;
      var text = el.textContent || "";
      var orig = btn.textContent;
      var done = function () {
        btn.textContent = "Copied ✓";
        window.setTimeout(function () {
          btn.textContent = orig;
        }, 1600);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text).then(done, function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });
  });

  var searchEl = document.getElementById("a2a-search");
  var tableEl = document.getElementById("a2a-ranked-tbody");
  var countEl = document.getElementById("a2a-match-count");
  if (!searchEl || !tableEl) return;

  var activeChip = "all";
  var rows = Array.prototype.slice.call(tableEl.querySelectorAll("tr"));

  function applyA2aFilter() {
    var q = (searchEl.value || "").trim().toLowerCase();
    var shown = 0;
    rows.forEach(function (tr) {
      var hay = (tr.getAttribute("data-search") || "").toLowerCase();
      var tags = (tr.getAttribute("data-tags") || "").split(" ");
      var matchChip = activeChip === "all" || tags.indexOf(activeChip) >= 0;
      var matchQ = !q || hay.indexOf(q) >= 0;
      var vis = matchChip && matchQ;
      tr.style.display = vis ? "" : "none";
      if (vis) shown += 1;
    });
    if (countEl) {
      countEl.textContent = "Showing " + shown + " of " + rows.length + " external endpoints";
    }
  }

  searchEl.addEventListener("input", applyA2aFilter);
  document.querySelectorAll("[data-a2a-filter]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeChip = chip.getAttribute("data-a2a-filter") || "all";
      document.querySelectorAll("[data-a2a-filter]").forEach(function (c) {
        c.classList.toggle("active", c === chip);
      });
      applyA2aFilter();
    });
  });
})();
