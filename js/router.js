/* NIC Tech - Highlights the current page in the navigation and starts per-page animations */
function route() {
  var p = document.body.dataset.page;
  [].forEach.call(document.querySelectorAll("#links a"), function (a) {
    a.classList.toggle("on", a.getAttribute("data-p") == p);
  });
  reveal();
  if (p == "home") term();
}
