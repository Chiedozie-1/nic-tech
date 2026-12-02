/* NIC Tech - Animated particle background */
/* particle background */
var bg = $("bg"),
  b = bg.getContext("2d"),
  P = [],
  m = { x: -999, y: -999 };
function rs() {
  bg.width = innerWidth;
  bg.height = innerHeight;
}
rs();
addEventListener("resize", rs);
for (var i = 0; i < 70; i++)
  P.push({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
  });
addEventListener("pointermove", function (e) {
  m.x = e.clientX;
  m.y = e.clientY;
});
(function pf() {
  b.clearRect(0, 0, bg.width, bg.height);
  P.forEach(function (p, i) {
    if (!RM) {
      p.x += p.vx;
      p.y += p.vy;
    }
    if (p.x < 0 || p.x > bg.width) p.vx *= -1;
    if (p.y < 0 || p.y > bg.height) p.vy *= -1;
    b.fillStyle = "rgba(34,227,255,.7)";
    b.fillRect(p.x, p.y, 2, 2);
    for (var j = i + 1; j < P.length; j++) {
      var q = P[j],
        d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 120) {
        b.strokeStyle = "rgba(61,139,255," + (0.25 - d / 600) + ")";
        b.beginPath();
        b.moveTo(p.x, p.y);
        b.lineTo(q.x, q.y);
        b.stroke();
      }
    }
    var md = Math.hypot(p.x - m.x, p.y - m.y);
    if (md < 150) {
      b.strokeStyle = "rgba(34,227,255," + (0.5 - md / 300) + ")";
      b.beginPath();
      b.moveTo(p.x, p.y);
      b.lineTo(m.x, m.y);
      b.stroke();
    }
  });
  if (!RM) requestAnimationFrame(pf);
})();
