/* Shared site behavior: theme, nav, reveal, footer year */

(function () {
  var THEME_KEY = "dvs-theme";

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {}
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    var light = theme === "light";
    toggle.setAttribute("aria-pressed", light ? "true" : "false");
    toggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    var label = toggle.querySelector(".theme-toggle-label");
    if (label) label.textContent = light ? "Dark" : "Light";
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(currentTheme());

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        applyTheme(currentTheme() === "light" ? "dark" : "light");
      });
    }

    var hamburger = document.getElementById("nav-hamburger");
    var mobileNav = document.getElementById("nav-mobile");
    if (hamburger && mobileNav) {
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-controls", "nav-mobile");
      hamburger.addEventListener("click", function () {
        var open = !mobileNav.classList.contains("open");
        hamburger.classList.toggle("open", open);
        mobileNav.classList.toggle("open", open);
        hamburger.setAttribute("aria-expanded", open ? "true" : "false");
      });
      mobileNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          hamburger.classList.remove("open");
          mobileNav.classList.remove("open");
          hamburger.setAttribute("aria-expanded", "false");
        });
      });
    }

    var revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("visible");
      });
    }

    var yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  });
})();
