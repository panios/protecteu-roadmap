/* Theme bootstrap — classic script, loaded synchronously in <head> so the theme is
 * set BEFORE first paint (no flash). Honours a stored choice, else the OS preference. */
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t !== "light" && t !== "dark") {
      t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();

/* Toggle handler, called by the header button (wired in app.js renderNav). */
window.__toggleTheme = function () {
  var d = document.documentElement;
  var next = d.getAttribute("data-theme") === "dark" ? "light" : "dark";
  d.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  var btn = document.querySelector("[data-theme-toggle]");
  if (btn) {
    btn.setAttribute("aria-pressed", String(next === "dark"));
    btn.textContent = next === "dark" ? "☀ Light" : "☾ Dark";
  }
};
