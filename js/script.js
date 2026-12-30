/* ===== EDIT THESE ===== */
const LINKS = { email: "donayreryanm@gmail.com", github: "https://github.com/WhiteKnight-cell", linkedin: "https://www.linkedin.com/in/ryan-bill-donayre-0ba58135a" };
const FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/yourFormId"

// Copy one block to add a project. Leave github/demo "" if unavailable.
const PROJECTS = [
  {
    title: "Academic Compliance Monitoring System (ACMS)",
    description: "Web-based system for PUP Quezon City that tracks academic requirement submissions from submission to approval, with calendar-aware deadlines, a live compliance dashboard and a tamper-evident audit trail.",
    tech: ["React", "Node.js", "PostgreSQL", "Microservices"],
    role: "Scrum Master and Project Manager. Led a four-member team that completed 60 user stories in eight one-week sprints, delivering six microservices.",
    image: "assets/projects/acms-dashboard.png", github: "https://github.com/AsusulaCedrick/capstone-scms.git"
  },
  {
    title: "AWANA Website",
    description: "A website containing the content of AWANA, a Christian church ministry.",
    tech: [],
    role: "Helped the church build the website.",
    image: "assets/projects/awana-homepage.png", github: "https://github.com/WhiteKnight-cell/AWANA-Website.git", 
  }
];
/* ====================== */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.body.classList.add("page-enter");
document.body.addEventListener("animationend", e => {
  if (e.target === $("main") && e.animationName === "content-enter") {
    document.body.classList.remove("page-enter");
  }
});
window.addEventListener("pageshow", e => {
  if (!e.persisted) return;
  document.body.classList.remove("page-leave", "page-enter");
  void document.body.offsetWidth;
  document.body.classList.add("page-enter");
});

let isNavigating = false;
document.addEventListener("click", e => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  const link = target.closest("a[href]");
  if (!(link instanceof HTMLAnchorElement) || e.defaultPrevented || e.button !== 0 ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.hasAttribute("download") ||
      (link.target && link.target.toLowerCase() !== "_self")) return;

  const destination = new URL(link.href, location.href);
  if (destination.origin !== location.origin ||
      (destination.pathname === location.pathname && destination.search === location.search) ||
      prefersReducedMotion.matches) return;

  e.preventDefault();
  if (isNavigating) return;
  isNavigating = true;
  document.body.classList.remove("page-enter");
  document.body.classList.add("page-leave");

  const navigate = () => location.assign(destination.href);
  const fallback = window.setTimeout(() => {
    document.body.removeEventListener("animationend", finishTransition);
    navigate();
  }, 500);
  function finishTransition(event) {
    if (event.target !== $("main") || event.animationName !== "content-leave") return;
    window.clearTimeout(fallback);
    document.body.removeEventListener("animationend", finishTransition);
    navigate();
  }
  document.body.addEventListener("animationend", finishTransition);
});

// Projects
const linkHTML = (url, label) => url
  ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<p>${label}: not added yet</p>`;

const projectList = $("#project-list");
if (projectList) {
  PROJECTS.forEach(p => {
    const card = document.createElement("article");
    card.className = "project";
    const media = p.image
      ? `<img class="thumb" src="${p.image}" alt="Screenshot of ${p.title}" loading="lazy">`
      : `<div class="thumb">Screenshot</div>`;
    const tags = `<ul class="tags">${p.tech.map(t => `<li>${t}</li>`).join("")}</ul>`;
    card.innerHTML = `${media}<h3>${p.title}</h3><p>${p.description}</p>${tags}<button class="btn">View details</button>`;
    card.querySelector("button").onclick = () => {
      $("#detail").innerHTML = `${media}<h3>${p.title}</h3><p>${p.description}</p><p><b>My role:</b> ${p.role}</p>${tags}${linkHTML(p.github, "GitHub repository")}`;
      $("#dialog").showModal();
    };
    projectList.append(card);
  });
}

// Certificate filters
const certificateList = $("#certificate-list");
if (certificateList) {
  const filters = $$(".certificate-filter");
  const cards = certificateList.querySelectorAll(".credential-card");
  const count = $("#certificate-count");
  filters.forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      let visible = 0;
      cards.forEach(card => {
        card.hidden = category !== "all" && card.dataset.category !== category;
        if (!card.hidden) visible++;
      });
      filters.forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
      count.textContent = `${visible} ${visible === 1 ? "credential" : "credentials"}`;
    });
  });
}

// Contact and social links (only filled-in ones become links)
$$("[data-link]").forEach(el => {
  const key = el.dataset.link, value = LINKS[key];
  if (!value) return;
  const a = document.createElement("a");
  a.href = key === "email" ? `mailto:${value}` : value;
  a.textContent = key === "email" ? value : el.textContent;
  el.replaceChildren(a);
});

// Mobile menu
const menu = $("#menu"), nav = $("#links");
const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) setMenu(false); };
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Dark / light mode
const themeBtn = $("#theme");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === "light" ? "Dark mode" : "Light mode";
  try { localStorage.setItem("theme", t); } catch {}
}
let saved;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || "dark");
themeBtn.onclick = () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");

// Active nav link and back-to-top
function onScroll() {
  const scrollableHeight = document.documentElement.scrollHeight - innerHeight;
  const progress = scrollableHeight > 0 ? (scrollY / scrollableHeight) * 100 : 0;
  document.body.style.setProperty("--scroll-progress", `${progress}%`);
  const current = document.body.dataset.page || "home";
  $$("#links a").forEach(a => {
    const target = a.getAttribute("href").replace(".html", "");
    a.classList.toggle("active", target === current);
  });
  $("#top").hidden = scrollY < 500;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll reveal
if ("IntersectionObserver" in window) {
  const revealItems = $$("section > *, .grid > article, .projects > article, .timeline > li, footer > *");
  revealItems.forEach(el => {
    const siblingIndex = Array.from(el.parentElement.children).indexOf(el);
    el.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 5) * 90}ms`);
    el.classList.add("reveal");
  });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach(el => io.observe(el));
}

// Contact form
const contactForm = $("#form");
if (contactForm) {
  contactForm.onsubmit = async e => {
    e.preventDefault();
    const form = e.target, status = $("#status");
    if (!FORM_ENDPOINT) {
      status.textContent = "Not sent. No form service is set up yet.";
      return;
    }
    status.textContent = "Sending…";
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = "Message sent.";
    } catch {
      status.textContent = "Not sent. Check your connection and try again.";
    }
  };
}
$("#year").textContent = "2027";
