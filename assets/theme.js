/* Light/dark theme switch.
   Loaded in <head> so a saved choice applies before the page paints.
   With no saved choice the site follows the system setting. */
(function () {
  var root = document.documentElement;
  var KEY = "theme";

  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (e) {}

  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function current() {
    return root.dataset.theme || (media.matches ? "dark" : "light");
  }

  function label(btn) {
    var ja = (root.lang || "").indexOf("ja") === 0;
    var next = current() === "dark" ? "light" : "dark";
    var text = ja
      ? (next === "dark" ? "ダークモードに切り替え" : "ライトモードに切り替え")
      : "Switch to " + next + " theme";
    btn.setAttribute("aria-label", text);
    btn.setAttribute("title", text);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    label(btn);
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label(btn);
    });
    media.addEventListener("change", function () { label(btn); });
  });
})();
