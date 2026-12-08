const D = [
  {
    n: "Mining & Mineral Resources",
    tag: "Mining",
    img: "./assets/mining.jpeg",
    desc: "This division focuses on mineral exploration, mining investments, technical advisory and mineral asset development.",
    services: [],
    clients: "",
  },
  {
    n: "Petroleum & Energy",
    tag: "Energy",
    img: "./assets/energy.jpeg",
    desc: "This division focuses on investment opportunities in the petroleum and energy sectors.",
    services: [
      "Oil and gas project identification.",
      "Petroleum investment facilitation.",
      "Energy project development.",
      "Strategic partnerships.",
      "Commercial negotiations and transaction coordination.",
      "Identification of investors and project financiers.",
      "Petroleum infrastructure investment opportunities.",
    ],
    clients:
      "Oil and gas operators, petroleum distributors, energy companies, investors, infrastructure developers and strategic partners.",
  },
  {
    n: "Construction & Infrastructure",
    tag: "Construction",
    img: "./assets/construct.jpeg",
    desc: "This division supports the development and financing of infrastructure and construction projects.",
    services: [
      "Infrastructure investment advisory.",
      "Construction project development.",
      "Identification of development partners.",
      "Project financing coordination.",
      "Commercial and technical partner sourcing.",
      "Project feasibility coordination.",
      "trategic public and private sector partnerships.",
      "Target clients: Construction companies, engineering firms, infrastructure developers, government-related project sponsors and institutional investors.",
    ],
    clients: "",
  },
  {
    n: "Corporate Finance & Investment Advisory",
    tag: "Advisory",
    img: "./assets/finance.jpeg",
    desc: "This division will be one of the Group's central strategic departments.Its purpose is to connect businesses and investment projects with appropriate financial resources and strategic partners.",
    services: [
      "Corporate finance advisory",
      "Capital raising support",
      "Investment structuring",
      "Financial modelling and business valuation",
      "Mergers and acquisitions support",
      "Investor identification and introductions",
      "Transaction coordination",
      "Corporate restructuring advisory",
      "Strategic business development",
    ],
    clients:
      "Private companies, investment funds, financial institutions, entrepreneurs, project developers and multinational corporations.",
  },
  {
    n: "Real Estate & Property Investment",
    tag: "Real estate",
    img: "./assets/investment.jpg",
    desc: "This division focuses on real estate investment, development and strategic property transactions.",
    services: [
      "Real estate investment advisory.",
      "Commercial and residential property development.",
      "Property asset valuation.",
      "Real estate investment opportunities.",
      "Identification of property investors.",
      "Development partnerships.",
      "Property portfolio advisory.",
      "Commercial real estate transactions.",
    ],
    clients: "",
  },
];

const cards = document.getElementById("cards"),
  tabs = document.getElementById("tabs"),
  panel = document.getElementById("panel");
const ACT = "bg-sage-900 text-gold",
  IDLE = "text-muted hover:text-sage-900 hover:bg-black/5";

D.forEach((d, i) => {
  const dark = i === 1;
  const c = document.createElement("button");
  c.type = "button";
  c.className =
    (dark
      ? "bg-gold/10 border border-gold/60"
      : "bg-white/5 border border-white/10 hover:border-gold/60") +
    " text-left rounded-xl p-6 hover:-translate-y-1 transition-all";
  c.innerHTML = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${dark ? "bg-gold text-black" : "bg-white/10 text-linen"}">Division ${i + 1}</span>
   <div class="font-serif text-2xl font-bold mt-4 leading-tight text-white">${d.tag}</div>
   <p class="text-xs mt-2 text-linen/60">${d.n}</p>`;
  c.onclick = () => {
    pick(i);
    document.getElementById("divisions").scrollIntoView();
  };
  cards.appendChild(c);

  const t = document.createElement("button");
  t.type = "button";
  t.setAttribute("role", "tab");
  t.className =
    "flex-1 min-w-[150px] py-3 px-4 rounded-lg text-sm font-semibold transition-all cursor-pointer";
  t.innerHTML = `<span class="block text-[11px] uppercase tracking-wider opacity-70">Division ${i + 1}</span>${d.tag}`;
  t.onclick = () => pick(i);
  t.onkeydown = (e) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowLeft") {
      e.preventDefault();
      pick((i + (k === "ArrowRight" ? 1 : D.length - 1)) % D.length, true);
    }
  };
  tabs.appendChild(t);
});

function pick(i, focus) {
  const d = D[i];
  [...tabs.children].forEach((b, j) => {
    b.className =
      b.className.replace(ACT, "").replace(IDLE, "").trim() +
      " " +
      (j === i ? ACT : IDLE);
    b.setAttribute("aria-selected", j === i);
    b.tabIndex = j === i ? 0 : -1;
  });
  if (focus) tabs.children[i].focus();
  let h = `<div class="fade">
   <span class="text-xs font-bold uppercase tracking-widest text-terracotta-600 block mb-2">Division ${i + 1}</span>
   <h3 class="font-serif text-3xl sm:text-4xl font-bold text-sage-900 mb-6">${d.n}</h3>

   <div class="max-w-3xl mb-8">
     <img
       src="${d.img}"
       alt="${d.n}"
       class="w-full h-72 object-cover rounded-xl shadow-card"
     />
     
   </div>`;
  if (d.desc)
    h += `<p class="text-base text-charcoal leading-relaxed max-w-3xl mb-8">${d.desc}</p>`;
  if (!d.desc && !d.services.length)
    h += `<div class="p-6 rounded-lg bg-white border border-black/10 text-sm text-muted max-w-xl">Details coming soon.</div>`;
  if (d.services.length || d.clients) {
    h += `<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">`;
    if (d.services.length)
      h += `<div class="${d.clients ? "lg:col-span-7" : "lg:col-span-12"} bg-white rounded-lg p-6 border border-black/10">
      <h4 class="font-serif text-2xl font-bold text-sage-900 mb-4">Services</h4>
      <ul class="grid sm:grid-cols-2 gap-3">${d.services.map((s) => `<li class="flex items-start gap-3 text-sm text-charcoal"><span class="mt-1.5 w-2 h-2 rounded-full bg-terracotta-500 shrink-0"></span>${s}</li>`).join("")}</ul></div>`;
    if (d.clients)
      h += `<div class="${d.services.length ? "lg:col-span-5" : "lg:col-span-12"} bg-sage-900 text-linen rounded-lg p-6">
      <span class="inline-block px-3 py-1 rounded-full bg-white/10 text-linen text-xs font-semibold mb-4">Target clients</span>
      <p class="text-sm text-linen/85 leading-relaxed">${d.clients}</p></div>`;
    h += `</div>`;
  }
  panel.innerHTML = h + `</div>`;
}
pick(0);
/* TODO: remplacer par les vraies coordonnées (href vide = pas de lien) */
const CONTACT = [
  {
    label: "Address",
    value: "136,Avenue allée du chaillu, Brazzaville, Republic of congo",
    href: "#",
    icon: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  },
  {
    label: "Phone",
    value: "+242 0410 7111",
    icon: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  },
  {
    label: "Email",
    value: "Mcco.service@outlook.fr",
    href: "Mcco.service@outlook.fr",
    icon: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  },
  {
    label: "Opening hours",
    value: "Mon–Fri: 9 AM – 6 PM",
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  },
];
CONTACT.forEach((c) => {
  const el = document.createElement("div");
  el.className = "bg-white rounded-xl p-6 border border-black/10 shadow-card";
  const val = c.href
    ? `<a href="${c.href}" class="hover:text-terracotta-600 transition-colors break-words">${c.value}</a>`
    : `<span class="break-words">${c.value}</span>`;
  el.innerHTML = `<div class="w-12 h-12 rounded-lg bg-sage-900 border border-gold/40 flex items-center justify-center mb-4"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#D4AF5A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.icon}</svg></div>
    <h3 class="text-xs font-bold uppercase tracking-wider text-terracotta-600 mb-1.5">${c.label}</h3>
    <p class="font-serif text-xl font-bold text-sage-900 leading-snug">${val}</p>`;
  document.getElementById("contact-grid").appendChild(el);
});
const chipEl = (t, c) => {
  const e = document.createElement("li");
  e.className = c;
  e.textContent = t;
  return e;
};
[
  ["100%", "Client commitment"],
  ["10+ yrs", "Combined expertise"],
  ["< 24h", "Quote turnaround"],
  ["RCCM", "CG-BZV-01-2026-A10-01628"],
].forEach(([n, l]) => {
  const d = document.createElement("div");
  d.innerHTML = `<dd class="font-serif text-5xl sm:text-6xl font-bold text-sage-900 leading-none">${n}</dd><dt class="text-xs font-bold uppercase tracking-wider text-terracotta-600 mt-3">${l}</dt>`;
  document.getElementById("stats-grid").appendChild(d);
});

D.forEach((d) => {
  const l = document.createElement("li");
  l.innerHTML =
    '<a class="hover:text-white" href="#divisions">' + d.tag + "</a>";
  document.getElementById("foot-divisions").appendChild(l);
});
const mb = document.getElementById("menu-btn"),
  mm = document.getElementById("mobile-menu");
if (mb && mm) {
  const setMenu = (o) => {
    mm.classList.toggle("hidden", !o);
    mb.setAttribute("aria-expanded", o);
    mb.setAttribute("aria-label", o ? "Close menu" : "Open menu");
    mb.querySelector("path").setAttribute(
      "d",
      o ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16",
    );
  };
  mb.onclick = () => setMenu(mm.classList.contains("hidden"));
  mm.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  addEventListener("resize", () => {
    if (innerWidth >= 1024) setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) setMenu(false);
  });
}

/* TODO: remplacer par les vrais membres. photo: "photos/nom.jpg" (optionnel) */
const TEAM = [
  {
    name: "Princesse-Herculana",
    role: "MCCO CEO",
    bio: "Leads MCCO's strategic vision, institutional partnerships and cross-divisional operations across mining, energy, infrastructure and advisory.",
    photo: "assets/ceo.jpeg",
  },
  {
    name: "Isaac Moukendi Moulounda",
    role: "General Director",
    bio: "General Director at MCCO, contributing to executive management, operational coordination and strategic execution.",
    photo: "assets/general-direct.jpeg",
  },
  {
    name: "Mister Durwood",
    role: "MCCO Shareholder",
    bio: "Shareholder at MCCO, supporting the company's growth as well as its key projects and strategic partnerships.",
    photo: "assets/Advisor.jpeg",
  },
  {
    name: "Ramzi Harchaoui",
    role: "MCCO, Country Director (Algeria)",
    bio: "Country Director for MCCO in Algeria, overseeing local presence, partnerships and market activity.",
    photo: "assets/ramzi.jpeg",
  },
  {
    name: "Khalil - Brahim ",
    role: "MCCO, Country Director (Morocco)",
    bio: "Country Director for MCCO in Morocco, overseeing local presence, partnerships and market activity.",
    photo: "assets/marocco.jpeg",
  },
  {
    name: "Serge Tumba Tshibangu",
    role: "MCCO Partner (DRC)",
    bio: "Partner at MCCO, supporting strategic initiatives, partnerships and business development.",
    photo: "assets/partner.jpeg",
  },
  {
    name: "Mister CONNO",
    role: "Country Director ( South Africa)",
    bio: "Country Director for MCCO in South Africa, overseeing local presence, partnerships and market activity.",
    photo: "assets/conno.jpeg",
  },
  {
    name: "SUZANA LELESSA",
    role: "Diamond Sales & Procurement Manager ( Angola )",
    bio: "Oversees diamond sourcing, procurement, and commercial sales across Angola, ensuring reliable supply chains and strong partner relationships.",
    photo: "assets/leles.jpeg",
  },

  {
    name: "TONY ALEXANDER",
    role: "Investor Relations Officer ( Cape Town )",
    bio: "Manages investor communications and stakeholder relations from Cape Town, fostering transparency, trust, and long-term alignment with partners.",
    photo: "assets/partner2.jpeg",
  },
];
const esc = (v) =>
  String(v).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const initials = (n) =>
  n
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
/* Carrousel : 3 cartes par groupe (2 sur tablette, 1 sur mobile) */
(function teamCarousel() {
  const $ = (id) => document.getElementById(id);
  const vp = $("team-viewport"),
    track = $("team-track"),
    dots = $("team-dots"),
    prev = $("team-prev"),
    next = $("team-next"),
    count = $("team-count");
  const N = TEAM.length;
  if (!N) return;

  track.innerHTML = TEAM.map(
    (
      m,
      i,
    ) => `<div class="team-slide shrink-0 px-2.5 py-3" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${N}">
    <article class="h-full bg-linen rounded-xl p-6 border border-black/10 shadow-card text-center">
      <div class="mx-auto w-32 h-32 rounded-full bg-sage-900 ring-4 ring-gold/70 ring-offset-4 ring-offset-linen overflow-hidden flex items-center justify-center mb-5">
        ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" class="w-full h-full object-cover object-top" />` : `<span class="font-serif text-4xl font-bold text-gold">${esc(initials(m.name))}</span>`}
      </div>
      <h3 class="font-serif text-2xl font-bold text-sage-900 leading-tight">${esc(m.name)}</h3>
      <p class="text-xs font-bold uppercase tracking-wider text-terracotta-600 mt-1">${esc(m.role)}</p>
      <p class="text-sm text-muted leading-relaxed mt-3">${esc(m.bio)}</p>
    </article></div>`,
  ).join("");

  const slides = [...track.children];
  let perView = 3,
    page = 0,
    pages = 1;
  const viewCount = () =>
    Math.min(N, innerWidth >= 1024 ? 3 : innerWidth >= 640 ? 2 : 1);

  function go(p, instant) {
    page = Math.max(0, Math.min(p, pages - 1));
    const first = Math.max(0, Math.min(page * perView, N - perView));
    const last = Math.min(N, first + perView);
    track.style.transitionDuration = instant ? "0ms" : "";
    track.style.transform = `translateX(-${(first * 100) / perView}%)`;
    slides.forEach((s, i) =>
      s.toggleAttribute("inert", i < first || i >= last),
    );
    prev.disabled = page === 0;
    next.disabled = page === pages - 1;
    [...dots.children].forEach((d, i) => {
      d.className =
        "h-2.5 rounded-full transition-all " +
        (i === page ? "w-8 bg-gold" : "w-2.5 bg-black/20 hover:bg-black/40");
      d.setAttribute("aria-current", i === page);
    });
    count.textContent = `${first + 1}–${last} / ${N}`;
  }

  function layout() {
    perView = viewCount();
    pages = Math.ceil(N / perView);
    slides.forEach((s) => (s.style.flexBasis = 100 / perView + "%"));
    dots.innerHTML = Array.from(
      { length: pages },
      (_, i) =>
        `<button type="button" data-page="${i}" aria-label="Group ${i + 1} of ${pages}"></button>`,
    ).join("");
    go(page, true);
  }

  prev.onclick = () => go(page - 1);
  next.onclick = () => go(page + 1);
  dots.onclick = (e) => {
    const b = e.target.closest("button[data-page]");
    if (b) go(+b.dataset.page);
  };
  vp.onkeydown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(page + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(page - 1);
    }
  };
  let x0 = null;
  vp.addEventListener("pointerdown", (e) => {
    x0 = e.clientX;
  });
  vp.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) go(page + (dx < 0 ? 1 : -1));
  });
  vp.addEventListener("pointercancel", () => {
    x0 = null;
  });
  let t;
  addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(layout, 120);
  });
  layout();
})();
[
  "Mining",
  "Petroleum",
  "Construction",
  "Corporate Finance",
  "Mineral Assets Valuation",
  "Audits",
  "Mine Planning",
  "Geology",
  "Capital Raising",
  "Real Estate",
].forEach((x) => {
  const li = document.createElement("li");
  li.className =
    "flex items-center gap-3 bg-linen rounded-lg p-4 border border-black/10 text-sm font-semibold text-sage-900";
  li.innerHTML =
    '<span class="w-2.5 h-5 rounded-full bg-gold shrink-0"></span>' + x;
  document.getElementById("expertise-list").appendChild(li);
});
document.getElementById("year").textContent = new Date().getFullYear();

const bar = document.getElementById("progress"),
  secs = document.querySelectorAll("main section[id]"),
  links = document.querySelectorAll(".nav-link");
function onScroll() {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (h > 0 ? Math.min(100, (scrollY / h) * 100) : 0) + "%";
  let cur = "";
  secs.forEach((s) => {
    if (scrollY >= s.offsetTop - 140) cur = s.id;
  });
  links.forEach((l) =>
    l.classList.toggle("active", l.getAttribute("href") === "#" + cur),
  );
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
