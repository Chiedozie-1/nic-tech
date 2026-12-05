/* NIC Tech - Data, rendering, forms, and scroll reveal */
/* Safe lookup: shared scripts run on every page, so a missing element returns a harmless stand-in */
var NOP = new Proxy(function () {}, {
  get: function (t, k) {
    if (typeof k == "symbol") return undefined;
    if (k == "toString" || k == "valueOf")
      return function () {
        return "";
      };
    return NOP;
  },
  set: function () {
    return true;
  },
  apply: function () {
    return NOP;
  },
});
var $ = function (i) {
    return document.getElementById(i) || NOP;
  },
  RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
var META = {
  home: [
    "NIC Tech | Web Development, SEO, AI Automation, 2D Games & Templates",
    "NIC Tech builds fast websites, SEO, AI automation and 2D games. Buy website templates and play our games.",
  ],
  services: [
    "Services | Web Design, SEO Audit, AI Automation | NIC Tech",
    "Web development, web design, website management, SEO auditing, AI automation and 2D game development.",
  ],
  games: [
    "Bounce Reborn | Solo Browser Adventure | NIC Tech",
    "Explore 30 worlds, collect rings, and reach the portal in Bounce Reborn, a solo browser adventure by NIC Tech.",
  ],
  templates: [
    "Website Templates Coming Soon | NIC Tech",
    "A new collection of responsive, SEO-ready website templates is in the works at NIC Tech.",
  ],
  about: [
    "About NIC Tech | Startup Web & Game Studio",
    "Meet NIC Tech, a Port Harcourt startup building websites, AI tools and 2D games.",
  ],
  contact: [
    "Contact NIC Tech | Get a Free Quote",
    "Tell us about your project and get a quote within one business day.",
  ],
};
var S = [
  [
    "assets/icons/web.png",
    "High-converting Business websites",
    "Modern, fast loading websites designed to turn visitors into paying customers, built with clean structure and mobile responsiveness from day one.",
  ],
  [
    "assets/icons/ai-auto.png",
    "Custom Web Applications & MVPs",
    "Need a booking system, client portal, or SaaS product? i design, build, and deploy full-stack web apps tailored to your exact workflow.",
  ],
  [
    "assets/icons/product.png",
    "AI & Workflow Automation",
    "stop wasting hours on repetitive tasks. I integrate smart AI chatbots, automated WhatsApp/email follow-ups, and connected business tools that work 24/7",
  ],
  [
    "assets/icons/solution.png",
    "Technical SEO & Google Visibility",
    "A gereat website is useless if nobody finds it. I optimize site speed, structure, and search keywords so your business shows up when customers search.",
  ],
];
/* Projects: [name, category, description, image file name (assets/images/projects/<name>.png), emoji, gradient, link, link label]. Replace the "projects.html" links with real project URLs. */
var P = [

    [
    "Bet-Control",
    "Client Project · Web Design & Development · UI/UX",
    "Designed and developed a responsive, privacy-focused product website featuring clear user pathways (for bettors, parents, and organizations), interactive UI previews, and fast mobile performance.",
    "betcontrol",
    "",
    "linear-gradient(135deg,#1e3a8a,#6366f1)",
    "https://usebetcontrol.com",
    "Visit Live Site",
  ],

  [
    "PromptCV",
    "AI · Career Technology",
    "A smarter approach to creating professional CVs.",
    "promptcv",
    "",
    "linear-gradient(135deg,#1d4ed8,#22e3ff)",
    "https://promptcvbynic.vercel.app/",
    "View work in progress",
  ],
  [
    "Bounce Reborn",
    "Gaming · Digital Product",
    "A browser-based game built for casual play and progression.",
    "bounce-reborn",
    "",
    "linear-gradient(135deg,#312e81,#3d8bff)",
    "https://bounce-reborn.vercel.app/",
    "View project",
  ],
  [
    "SentinelAI",
    "Cybersecurity · AI",
    "An intelligent approach to malware detection.",
    "sentinelai",
    "",
    "linear-gradient(135deg,#0c4a6e,#38bdf8)",
    "projects.html",
    "View project",
  ],

  // [
  //   "Client projects",
  //   "Websites · Client Work",
  //   "Selected websites and solutions we have delivered for clients.",
  //   "client-projects",
  //   "",
  //   "linear-gradient(135deg,#065f46,#22e3ff)",
  //   "contact.html",
  //   "Work with us",
  // ],
];
var T = [
  ["Business", "#3d8bff"],
  ["E-commerce", "#22e3ff"],
  ["Portfolio", "#6366f1"],
  ["Restaurant", "#38bdf8"],
  ["Landing page", "#2563eb"],
  ["Blog", "#0ea5e9"],
];
var io = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
function card(c, h) {
  return '<article class="card rv">' + h + "</article>";
}
function pcard(p, i) {
  return (
    '<article class="proj rv' +
    (i % 2 ? " flip" : "") +
    '"><div class="pv" style="background:' +
    p[5] +
    '"><span class="pe">' +
    p[4] +
    '</span><img src="assets/images/projects/' +
    p[3] +
    '.png" alt="' +
    p[0] +
    ' screenshot" loading="lazy" onerror="this.remove()"></div><div class="pt"><span class="tag">' +
    p[1] +
    "</span><h3>" +
    p[0] +
    "</h3><p>" +
    p[2] +
    '</p><a class="btn ghost" href="' +
    p[6] +
    '">' +
    p[7] +
    "</a></div></article>"
  );
}
[].forEach.call(document.querySelectorAll("[data-r=pg]"), function (el) {
  el.innerHTML = P.slice(0, +el.dataset.limit || P.length)
    .map(pcard)
    .join("");
});
[].forEach.call(document.querySelectorAll("[data-r=sg]"), function (el) {
  el.innerHTML = S.map(function (s) {
    var icon = /\.(png|jpe?g|svg|webp)(?:$|\?)/i.test(s[0])
      ? '<img src="' + s[0] + '" alt="" loading="lazy">'
      : s[0];
    return card(
      0,
      '<div class="ic">' +
        icon +
        "</div><h3>" +
        s[1] +
        "</h3><p>" +
        s[2] +
        "</p>",
    );
  }).join("");
});
function toast(m) {
  var t = $("toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(t.h);
  t.h = setTimeout(function () {
    t.classList.remove("on");
  }, 2200);
}
function tabs(el, items, fn) {
  el.innerHTML = "";
  ["All"].concat(items).forEach(function (c, i) {
    var b = document.createElement("button");
    b.textContent = c;
    b.setAttribute("aria-pressed", i == 0);
    b.onclick = function () {
      [].forEach.call(el.children, function (x) {
        x.setAttribute("aria-pressed", x == b);
      });
      fn(c);
    };
    el.appendChild(b);
  });
}
function uniq(a, i) {
  return a
    .map(function (x) {
      return x[i];
    })
    .filter(function (v, k, s) {
      return s.indexOf(v) == k;
    });
}
function rt(filter) {
  $("tgrid").innerHTML = T.map(function (t) {
    return filter == "All" || t[0] == filter
      ? '<article class="card template-placeholder rv" aria-hidden="true"><div class="shot"><s style="width:40%"></s><div class="b" style="background:linear-gradient(135deg,' +
          t[1] +
          ',#0a1736)"></div><div class="c"><u></u><u></u><u></u></div></div></article>'
      : "";
  }).join("");
  reveal();
}
tabs($("ttabs"), uniq(T, 0), rt);
rt("All");
$("menu").onclick = function () {
  var o = $("links").classList.toggle("open");
  this.setAttribute("aria-expanded", o);
};
$("cf").onsubmit = function (e) {
  e.preventDefault();
  var f = e.target;
  location.href =
    "mailto:nictech005@gmail.com?subject=" +
    encodeURIComponent("Project enquiry: " + f.s.value) +
    "&body=" +
    encodeURIComponent(f.m.value + "\n\n" + f.n.value + " (" + f.e.value + ")");
  $("ok").textContent =
    "Thanks, your email app is opening to send this message.";
};
/* reveal + tilt */
function reveal() {
  [].forEach.call(document.querySelectorAll(".rv:not(.in)"), function (el, i) {
    el.style.transitionDelay = (i % 6) * 70 + "ms";
    io.observe(el);
  });
}
document.addEventListener("pointermove", function (e) {
  var c = e.target.closest && e.target.closest(".card");
  if (!c || RM || e.pointerType == "touch") return;
  var r = c.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width - 0.5,
    y = (e.clientY - r.top) / r.height - 0.5;
  c.style.transform =
    "perspective(700px) rotateY(" + x * 8 + "deg) rotateX(" + -y * 8 + "deg)";
});
document.addEventListener("pointerout", function (e) {
  var c = e.target.closest && e.target.closest(".card");
  if (c) c.style.transform = "";
});
addEventListener(
  "scroll",
  function () {
    var h = document.documentElement;
    $("bar").style.width =
      (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + "%";
  },
  { passive: true },
);
