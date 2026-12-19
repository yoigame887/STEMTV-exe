(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var out = document.getElementById("typed");
  if (!out) return;

  var lines = [
    "$ whoami",
    "STEMTV CH",
    "$ cat focus.txt",
    "windows / game engine / security"
  ];

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    out.textContent = lines.join("  |  ");
    return;
  }

  var li = 0, ci = 0, deleting = false;

  function tick() {
    var line = lines[li];
    if (!deleting) {
      ci++;
      out.textContent = line.slice(0, ci);
      if (ci >= line.length) {
        deleting = true;
        setTimeout(tick, 1500);
        return;
      }
      setTimeout(tick, 55);
    } else {
      ci--;
      out.textContent = line.slice(0, ci);
      if (ci <= 0) {
        deleting = false;
        li = (li + 1) % lines.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 22);
    }
  }

  tick();
})();
