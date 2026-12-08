const DIVISIONS = [
  {
    name: "Mining & Mineral Resources",
    tag: "Mining",
    img: "./assets/mining.jpeg",
    desc: "This division focuses on mineral exploration, mining investments, technical advisory and mineral asset development.",
    services: [
      "Mineral exploration advisory.",
      "Mining investment facilitation.",
      "Technical and geological consulting.",
      "Mineral asset evaluation and development.",
      "Strategic partnerships and joint ventures.",
      "Transaction and negotiation support.",
    ],
    clients:
      "Mining operators, exploration companies, institutional investors, project sponsors and strategic partners.",
  },
  {
    name: "Petroleum & Energy",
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
    name: "Construction & Infrastructure",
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
      "Strategic public and private sector partnerships.",
    ],
    clients:
      "Construction companies, engineering firms, infrastructure developers, government-related project sponsors and institutional investors.",
  },
  {
    name: "Corporate Finance & Investment Advisory",
    tag: "Advisory",
    img: "./assets/finance.jpeg",
    desc: "This division is one of the Group's central strategic departments. Its purpose is to connect businesses and investment projects with appropriate financial resources and strategic partners.",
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
    name: "Real Estate & Property Investment",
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
    clients:
      "Property developers, real estate investors, institutional funds, corporate occupiers and strategic partners.",
  },
];

const CONTACT = [
  {
    label: "Address",
    value: "136, Avenue Allée du Chaillu, Brazzaville, Republic of Congo",
    icon: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  },
  {
    label: "Phone",
    value: "+242 0410 7111",
    href: "tel:+24204107111",
    icon: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  },
  {
    label: "Email",
    value: "Mcco.service@outlook.fr",
    href: "mailto:Mcco.service@outlook.fr",
    icon: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  },
  {
    label: "Opening hours",
    value: "Mon–Fri: 9 AM – 6 PM",
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  },
];

const STATS = [
  ["100%", "Client commitment"],
  ["10+ yrs", "Combined expertise"],
  ["< 24h", "Quote turnaround"],
  ["RCCM", "CG-BZV-01-2026-A10-01628"],
];

const EXPERTISE = [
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
];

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
    name: "Khalil - Brahim",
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
    name: "Mister Conno",
    role: "Country Director (South Africa)",
    bio: "Country Director for MCCO in South Africa, overseeing local presence, partnerships and market activity.",
    photo: "assets/conno.jpeg",
  },
  {
    name: "Suzana Lelessa",
    role: "Diamond Sales & Procurement Manager (Angola)",
    bio: "Oversees diamond sourcing, procurement, and commercial sales across Angola, ensuring reliable supply chains and strong partner relationships.",
    photo: "assets/leles.jpeg",
  },
  {
    name: "Tony Alexander",
    role: "Investor Relations Officer (Cape Town)",
    bio: "Manages investor communications and stakeholder relations from Cape Town, fostering transparency, trust, and long-term alignment with partners.",
    photo: "assets/partner2.jpeg",
  },
];

const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const initials = (n) =>
  String(n ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

(function initDivisions() {
  const cards = document.getElementById("cards");
  const tabs = document.getElementById("tabs");
  const panel = document.getElementById("panel");
  const footDivisions = document.getElementById("foot-divisions");
  if (!cards || !tabs || !panel) return;

  const ACTIVE_CLASS = "bg-sage-900 text-gold";
  const IDLE_CLASS = "text-muted hover:text-sage-900 hover:bg-black/5";

  function selectDivision(index, focusTab = false) {
    const d = DIVISIONS[index];
    if (!d) return;

    [...tabs.children].forEach((btn, idx) => {
      const base = btn.className
        .replace(ACTIVE_CLASS, "")
        .replace(IDLE_CLASS, "")
        .trim();
      btn.className = `${base} ${idx === index ? ACTIVE_CLASS : IDLE_CLASS}`;
      btn.setAttribute("aria-selected", String(idx === index));
      btn.tabIndex = idx === index ? 0 : -1;
    });

    if (focusTab && tabs.children[index]) {
      tabs.children[index].focus();
    }

    const servicesHtml = d.services.length
      ? `<div class="${d.clients ? "lg:col-span-7" : "lg:col-span-12"} bg-white rounded-lg p-6 border border-black/10"><h4 class="font-serif text-2xl font-bold text-sage-900 mb-4">Services</h4><ul class="grid sm:grid-cols-2 gap-3">${d.services.map((s) => `<li class="flex items-start gap-3 text-sm text-charcoal"><span class="mt-1.5 w-2 h-2 rounded-full bg-terracotta-500 shrink-0"></span>${esc(s)}</li>`).join("")}</ul></div>`
      : "";

    const clientsHtml = d.clients
      ? `<div class="${d.services.length ? "lg:col-span-5" : "lg:col-span-12"} bg-sage-900 text-linen rounded-lg p-6"><span class="inline-block px-3 py-1 rounded-full bg-white/10 text-linen text-xs font-semibold mb-4">Target clients</span><p class="text-sm text-linen/85 leading-relaxed">${esc(d.clients)}</p></div>`
      : "";

    const bodyHtml =
      !d.desc && !d.services.length
        ? `<div class="p-6 rounded-lg bg-white border border-black/10 text-sm text-muted max-w-xl">Details coming soon.</div>`
        : `${d.desc ? `<p class="text-base text-charcoal leading-relaxed max-w-3xl mb-8">${esc(d.desc)}</p>` : ""}${servicesHtml || clientsHtml ? `<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">${servicesHtml}${clientsHtml}</div>` : ""}`;

    panel.innerHTML = `<div class="fade"><span class="text-xs font-bold uppercase tracking-widest text-terracotta-600 block mb-2">Division ${index + 1}</span><h3 class="font-serif text-3xl sm:text-4xl font-bold text-sage-900 mb-6">${esc(d.name)}</h3><div class="max-w-3xl mb-8"><img src="${esc(d.img)}" alt="${esc(d.name)}" class="w-full h-72 object-cover rounded-xl shadow-card" /></div>${bodyHtml}</div>`;
  }

  DIVISIONS.forEach((d, i) => {
    const highlighted = false;
    const card = document.createElement("button");
    card.type = "button";
    card.className = `${highlighted ? "bg-gold/10 border border-gold/60" : "bg-white/5 border border-white/10 hover:border-gold/60"} text-left rounded-xl p-6 hover:-translate-y-1 transition-all`;
    card.innerHTML = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${highlighted ? "bg-gold text-black" : "bg-white/10 text-linen"}">Division ${i + 1}</span><div class="font-serif text-2xl font-bold mt-4 leading-tight text-white">${esc(d.tag)}</div><p class="text-xs mt-2 text-linen/60">${esc(d.name)}</p>`;
    card.addEventListener("click", () => {
      selectDivision(i);
      document.getElementById("divisions")?.scrollIntoView();
    });
    cards.appendChild(card);

    const tab = document.createElement("button");
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.className =
      "flex-1 min-w-[150px] py-3 px-4 rounded-lg text-sm font-semibold transition-all cursor-pointer";
    tab.innerHTML = `<span class="block text-[11px] uppercase tracking-wider opacity-70">Division ${i + 1}</span>${esc(d.tag)}`;
    tab.addEventListener("click", () => selectDivision(i));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx =
          (i + (e.key === "ArrowRight" ? 1 : DIVISIONS.length - 1)) %
          DIVISIONS.length;
        selectDivision(nextIdx, true);
      }
    });
    tabs.appendChild(tab);

    if (footDivisions) {
      const li = document.createElement("li");
      li.innerHTML = `<a class="hover:text-white" href="#divisions">${esc(d.tag)}</a>`;
      footDivisions.appendChild(li);
    }
  });

  selectDivision(0);
})();

(function initContactAndStats() {
  const contactGrid = document.getElementById("contact-grid");
  if (contactGrid) {
    CONTACT.forEach((c) => {
      const el = document.createElement("div");
      el.className =
        "bg-white rounded-xl p-6 border border-black/10 shadow-card";
      const val = c.href
        ? `<a href="${esc(c.href)}" class="hover:text-terracotta-600 transition-colors break-words">${esc(c.value)}</a>`
        : `<span class="break-words">${esc(c.value)}</span>`;
      el.innerHTML = `<div class="w-12 h-12 rounded-lg bg-sage-900 border border-gold/40 flex items-center justify-center mb-4"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#D4AF5A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c.icon}</svg></div><h3 class="text-xs font-bold uppercase tracking-wider text-terracotta-600 mb-1.5">${esc(c.label)}</h3><p class="font-serif text-xl font-bold text-sage-900 leading-snug">${val}</p>`;
      contactGrid.appendChild(el);
    });
  }

  const statsGrid = document.getElementById("stats-grid");
  if (statsGrid) {
    STATS.forEach(([num, label]) => {
      const item = document.createElement("div");
      item.innerHTML = `<dd class="font-serif text-5xl sm:text-6xl font-bold text-sage-900 leading-none">${esc(num)}</dd><dt class="text-xs font-bold uppercase tracking-wider text-terracotta-600 mt-3">${esc(label)}</dt>`;
      statsGrid.appendChild(item);
    });
  }

  const expertiseList = document.getElementById("expertise-list");
  if (expertiseList) {
    EXPERTISE.forEach((field) => {
      const li = document.createElement("li");
      li.className =
        "flex items-center gap-3 bg-linen rounded-lg p-4 border border-black/10 text-sm font-semibold text-sage-900";
      li.innerHTML = `<span class="w-2.5 h-5 rounded-full bg-gold shrink-0"></span>${esc(field)}`;
      expertiseList.appendChild(li);
    });
  }
})();

(function initMenu() {
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  const setMenu = (open) => {
    menu.classList.toggle("hidden", !open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    const path = btn.querySelector("path");
    if (path) {
      path.setAttribute(
        "d",
        open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16",
      );
    }
  };

  btn.addEventListener("click", () =>
    setMenu(menu.classList.contains("hidden")),
  );
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) setMenu(false);
  });
})();

(function initTeamCarousel() {
  const vp = document.getElementById("team-viewport");
  const track = document.getElementById("team-track");
  const dots = document.getElementById("team-dots");
  const prev = document.getElementById("team-prev");
  const next = document.getElementById("team-next");
  const count = document.getElementById("team-count");
  const total = TEAM.length;
  if (!vp || !track || !dots || !prev || !next || !count || !total) return;

  track.innerHTML = TEAM.map(
    (m, i) =>
      `<div class="team-slide shrink-0 px-2.5 py-3" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${total}"><article class="h-full bg-linen rounded-xl p-6 border border-black/10 shadow-card text-center"><div class="mx-auto w-32 h-32 rounded-full bg-sage-900 ring-4 ring-gold/70 ring-offset-4 ring-offset-linen overflow-hidden flex items-center justify-center mb-5">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" class="w-full h-full object-cover object-top" />` : `<span class="font-serif text-4xl font-bold text-gold">${esc(initials(m.name))}</span>`}</div><h3 class="font-serif text-2xl font-bold text-sage-900 leading-tight">${esc(m.name)}</h3><p class="text-xs font-bold uppercase tracking-wider text-terracotta-600 mt-1">${esc(m.role)}</p><p class="text-sm text-muted leading-relaxed mt-3">${esc(m.bio)}</p></article></div>`,
  ).join("");

  const slides = [...track.children];
  let perView = 3;
  let page = 0;
  let pages = 1;

  const getPerView = () =>
    Math.min(
      total,
      window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1,
    );

  function goToPage(targetPage, instant = false) {
    page = Math.max(0, Math.min(targetPage, pages - 1));
    const first = Math.max(0, Math.min(page * perView, total - perView));
    const last = Math.min(total, first + perView);

    track.style.transitionDuration = instant ? "0ms" : "";
    track.style.transform = `translateX(-${(first * 100) / perView}%)`;

    slides.forEach((slide, idx) => {
      slide.toggleAttribute("inert", idx < first || idx >= last);
    });

    prev.disabled = page === 0;
    next.disabled = page === pages - 1;

    [...dots.children].forEach((dot, idx) => {
      dot.className = `h-2.5 rounded-full transition-all ${idx === page ? "w-8 bg-gold" : "w-2.5 bg-black/20 hover:bg-black/40"}`;
      dot.setAttribute("aria-current", String(idx === page));
    });

    count.textContent = `${first + 1}–${last} / ${total}`;
  }

  function layout() {
    perView = getPerView();
    pages = Math.ceil(total / perView);
    slides.forEach((slide) => {
      slide.style.flexBasis = `${100 / perView}%`;
    });
    dots.innerHTML = Array.from(
      { length: pages },
      (_, i) =>
        `<button type="button" data-page="${i}" aria-label="Group ${i + 1} of ${pages}"></button>`,
    ).join("");
    goToPage(page, true);
  }

  prev.addEventListener("click", () => goToPage(page - 1));
  next.addEventListener("click", () => goToPage(page + 1));
  dots.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-page]");
    if (btn) goToPage(Number(btn.dataset.page));
  });
  vp.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToPage(page + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPage(page - 1);
    }
  });

  let startX = null;
  vp.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
  });
  vp.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) goToPage(page + (dx < 0 ? 1 : -1));
  });
  vp.addEventListener("pointercancel", () => {
    startX = null;
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layout, 120);
  });

  layout();
})();

(function initScrollAndReveal() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const bar = document.getElementById("progress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    if (bar) {
      const pct =
        scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      bar.style.width = `${pct}%`;
    }

    let currentId = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 140) currentId = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentId}`,
      );
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
