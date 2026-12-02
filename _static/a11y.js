/* Accessibility helpers for the Veyon documentation (no external dependencies). */
(function () {
  "use strict";

  var mobile = window.matchMedia("(max-width: 768px)");

  function navOpen() {
    var side = document.querySelector("nav.wy-nav-side");
    return !!side && side.classList.contains("shift");
  }

  function syncToggle() {
    var button = document.querySelector("button[data-toggle='wy-nav-top']");
    if (button) {
      button.setAttribute("aria-expanded", navOpen() ? "true" : "false");
    }
  }

  function labelSelectors() {
    var skip = document.querySelector("a.skip-link");
    if (!skip) {
      return;
    }
    var pairs = [
      ["div.version-switch select", skip.dataset.labelVersion],
      ["div.language-switch select", skip.dataset.labelLanguage]
    ];
    pairs.forEach(function (pair) {
      var select = document.querySelector(pair[0]);
      if (select && pair[1] && !select.hasAttribute("aria-label")) {
        select.setAttribute("aria-label", pair[1]);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var side = document.querySelector("nav.wy-nav-side");
    var button = document.querySelector("button[data-toggle='wy-nav-top']");

    if (side) {
      /* the theme toggles the "shift" class; mirror it to aria-expanded */
      new MutationObserver(syncToggle).observe(side, { attributes: true, attributeFilter: ["class"] });
    }
    if (button && side) {
      button.addEventListener("click", function () {
        /* runs before the theme's delegated handler, so the state is still the old one */
        var opening = !navOpen();
        window.setTimeout(function () {
          if (opening && navOpen()) {
            var first = side.querySelector("a, input, select, button");
            if (first) {
              first.focus();
            }
          }
        }, 0);
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mobile.matches && navOpen()) {
          button.click();
          button.focus();
        }
      });
    }

    /* version and language selectors are inserted later by the theme's versions.js */
    var menus = document.querySelector("div.switch-menus");
    if (menus) {
      new MutationObserver(labelSelectors).observe(menus, { childList: true, subtree: true });
      labelSelectors();
    }
    syncToggle();
  });
})();
