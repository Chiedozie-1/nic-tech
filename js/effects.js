/* NIC Tech - Typing headline, terminal, counters */
/* typing + terminal + counters */
var W = [
    "websites that move businesses forward",
    "web apps that solve real problems",
    "AI solutions that make work smarter",
    "digital products people love",
  ],
  wi = 0,
  ci = 0,
  del = 0,
  tw = $("tw");
(function ty() {
  if (!document.getElementById("tw")) return;
  var w = W[wi];
  ci += del ? -1 : 1;
  tw.textContent = w.slice(0, ci);
  var d = del ? 45 : 95;
  if (!del && ci == w.length) {
    del = 1;
    d = 1400;
  } else if (del && ci == 0) {
    del = 0;
    wi = (wi + 1) % W.length;
    d = 300;
  }
  setTimeout(ty, RM ? 1e9 : d);
})();
var L = [
    "<em>$</em> npm run build",
    "✔ Web app compiled",
    "✔ AI module connected",
    "✔ Product ready for launch",
    "<em>$</em> deploy --live",
  ],
  tm = $("tm");
function term() {
  tm.innerHTML = "";
  var i = 0;
  (function n() {
    if (i < L.length) {
      tm.innerHTML += L[i++] + "<br>";
      setTimeout(n, RM ? 0 : 600);
    } else tm.innerHTML += '<span class="cur"></span>';
  })();
}
function count() {
  [].forEach.call(document.querySelectorAll("[data-n]"), function (el) {
    var n = +el.dataset.n,
      s = null;
    (function f(t) {
      s = s || t;
      var p = RM ? 1 : Math.min((t - s) / 1400, 1);
      el.textContent =
        Math.round(n * (1 - Math.pow(1 - p, 3))) + (n == 50 ? "+" : "");
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  });
}
