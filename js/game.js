/* NIC Tech - Star Catcher mini game */
/* game */
var gc = $("gc"),
  x = gc.getContext("2d"),
  run = 0,
  sc = 0,
  lv = 3,
  px = 240,
  its = [],
  tk = 0,
  best = 0;
try {
  best = +localStorage.getItem("ntbest") || 0;
} catch (e) {}
$("gb").textContent = best;
function gstop() {
  run = 0;
}
function gpos(e) {
  var r = gc.getBoundingClientRect();
  px = ((e.clientX - r.left) * 480) / r.width;
}
gc.addEventListener("pointermove", gpos);
gc.addEventListener("pointerdown", gpos);
$("gstart").onclick = function () {
  sc = 0;
  lv = 3;
  its = [];
  tk = 0;
  run = 1;
  $("gstart").textContent = "Restart";
  loop();
};
function hud() {
  $("gs").textContent = sc;
  $("gl").textContent = lv;
}
function loop() {
  if (!run) return;
  x.clearRect(0, 0, 480, 300);
  tk++;
  if (tk % 32 == 0)
    its.push({ x: 20 + Math.random() * 440, y: -10, b: Math.random() < 0.28 });
  x.font = "22px serif";
  x.textAlign = "center";
  its = its.filter(function (i) {
    i.y += 2.2 + sc / 12;
    x.fillText(i.b ? "💣" : "⭐", i.x, i.y);
    if (i.y > 272 && i.y < 300 && Math.abs(i.x - px) < 38) {
      if (i.b) lv--;
      else sc++;
      hud();
      return false;
    }
    if (i.y > 300) {
      if (!i.b) {
        lv--;
        hud();
      }
      return false;
    }
    return true;
  });
  x.fillStyle = "#3d8bff";
  x.shadowColor = "#22e3ff";
  x.shadowBlur = 14;
  x.fillRect(px - 36, 282, 72, 10);
  x.shadowBlur = 0;
  if (lv <= 0) {
    run = 0;
    if (sc > best) {
      best = sc;
      $("gb").textContent = best;
      try {
        localStorage.setItem("ntbest", best);
      } catch (e) {}
    }
    x.fillStyle = "#e8eeff";
    x.font = "700 26px Sora";
    x.fillText("Game over · " + sc, 240, 150);
    toast("Game over! Score: " + sc);
    return;
  }
  requestAnimationFrame(loop);
}
