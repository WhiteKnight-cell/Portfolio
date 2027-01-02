/* ===== EDIT THESE ===== */
const LINKS = { email: "donayreryanm@gmail.com", github: "https://github.com/WhiteKnight-cell", linkedin: "https://www.linkedin.com/in/ryan-bill-donayre-0ba58135a" };
const FORM_ENDPOINT = ""; // Optional Formspree endpoint; email fallback works without one.

// Copy one block to add a project. Leave github/demo "" if unavailable.
const PROJECTS = [
  {
    title: "Academic Compliance Monitoring System (ACMS)",
    description: "Web-based system for PUP Quezon City that tracks academic requirement submissions from submission to approval, with calendar-aware deadlines, a live compliance dashboard and a tamper-evident audit trail.",
    tech: ["React", "Node.js", "PostgreSQL", "Microservices"],
    role: "Scrum Master and Project Manager. Led a four-member team that completed 60 user stories in eight one-week sprints, delivering six microservices.",
    image: "assets/projects/acms-dashboard.png",
    github: "https://github.com/AsusulaCedrick/capstone-scms.git",
    demo: ""
  },
  {
    title: "AWANA Website",
    description: "A website containing the content of AWANA, a Christian church ministry.",
    tech: [],
    role: "Helped the church build the website.",
    image: "assets/projects/awana-homepage.png",
    github: "https://github.com/WhiteKnight-cell/AWANA-Website.git",
    demo: ""
  }
];
/* ====================== */

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.body.classList.add("page-enter");
document.body.addEventListener("animationend", event => {
  if (event.target === $("main") && event.animationName === "content-enter") {
    document.body.classList.remove("page-enter");
  }
});
window.addEventListener("pageshow", event => {
  if (!event.persisted) return;
  document.body.classList.remove("page-leave", "page-enter");
  void document.body.offsetWidth;
  document.body.classList.add("page-enter");
});

let isNavigating = false;
document.addEventListener("click", event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest("a[href]");
  if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute("download") ||
      (link.target && link.target.toLowerCase() !== "_self")) return;

  const destination = new URL(link.href, location.href);
  if (destination.origin !== location.origin ||
      (destination.pathname === location.pathname && destination.search === location.search) ||
      prefersReducedMotion.matches) return;

  event.preventDefault();
  if (isNavigating) return;
  isNavigating = true;
  document.body.classList.remove("page-enter");
  document.body.classList.add("page-leave");

  const navigate = () => location.assign(destination.href);
  const fallback = window.setTimeout(() => {
    document.body.removeEventListener("animationend", finishTransition);
    navigate();
  }, 500);
  function finishTransition(animationEvent) {
    if (animationEvent.target !== $("main") || animationEvent.animationName !== "content-leave") return;
    window.clearTimeout(fallback);
    document.body.removeEventListener("animationend", finishTransition);
    navigate();
  }
  document.body.addEventListener("animationend", finishTransition);
});

function addTextElement(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function createProjectImage(project) {
  if (!project.image) {
    const placeholder = document.createElement("div");
    placeholder.className = "thumb project-placeholder";
    placeholder.textContent = "Project image";
    return placeholder;
  }
  const image = document.createElement("img");
  image.className = "thumb";
  image.src = project.image;
  image.alt = `Screenshot of ${project.title}`;
  image.loading = "lazy";
  return image;
}

function createProjectLink(url, label, outlined = false) {
  const link = document.createElement("a");
  link.className = outlined ? "btn ghost" : "btn";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  return link;
}

function populateProjectLinks(container, project) {
  if (project.github) container.append(createProjectLink(project.github, "GitHub repository"));
  if (project.demo) container.append(createProjectLink(project.demo, "Live demo", true));
}

// Projects
const projectList = $("#project-list");
const dialog = $("#dialog");
if (projectList) {
  PROJECTS.forEach(project => {
    const card = document.createElement("article");
    card.className = "project";
    card.append(createProjectImage(project));
    addTextElement(card, "h3", project.title);
    addTextElement(card, "p", project.description);

    if (project.tech.length) {
      const tags = document.createElement("ul");
      tags.className = "tags";
      project.tech.forEach(technology => addTextElement(tags, "li", technology));
      card.append(tags);
    }

    const links = document.createElement("div");
    links.className = "project-links";
    populateProjectLinks(links, project);
    card.append(links);

    const details = document.createElement("details");
    details.className = "project-details";
    addTextElement(details, "summary", "My role");
    addTextElement(details, "p", project.role);
    card.append(details);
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
$$("[data-link]").forEach(element => {
  const key = element.dataset.link;
  const value = LINKS[key];
  if (!value) return;
  const link = document.createElement("a");
  link.href = key === "email" ? `mailto:${value}` : value;
  link.textContent = key === "email" ? value : element.textContent;
  if (key !== "email") {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  element.replaceChildren(link);
});

// Mobile navigation
const menu = $("#menu");
const nav = $("#links");
const setMenu = open => {
  if (!menu || !nav) return;
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
};
if (menu && nav) {
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) setMenu(false);
  });
}

// Dark / light mode
const themeButton = $("#theme");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "light" ? "Dark mode" : "Light mode";
  themeButton.setAttribute("aria-pressed", String(theme === "light"));
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.warn("Theme preference could not be saved.", error);
  }
}
let savedTheme;
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  console.warn("Theme preference could not be loaded.", error);
}
setTheme(savedTheme === "light" ? "light" : "dark");
if (themeButton) {
  themeButton.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });
}

// Active navigation link and back-to-top
function onScroll() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  document.body.style.setProperty("--scroll-progress", `${progress}%`);
  const currentPage = document.body.dataset.page || "home";
  $$("#links a").forEach(link => {
    const target = link.getAttribute("href").replace(".html", "");
    const isCurrent = target === currentPage;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const backToTop = $("#top");
  if (backToTop) backToTop.hidden = window.scrollY < 500;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll reveal
if ("IntersectionObserver" in window) {
  const revealItems = $$("section > *, .grid > article, .projects > article, .timeline > li, footer > *");
  revealItems.forEach(element => {
    const siblingIndex = Array.from(element.parentElement.children).indexOf(element);
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 5) * 70}ms`);
    element.classList.add("reveal");
  });
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  }), { rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach(element => observer.observe(element));
}

// Contact form
const contactForm = $("#form");
if (contactForm) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const status = $("#status");
    if (!FORM_ENDPOINT) {
      const fields = new FormData(form);
      const subject = encodeURIComponent(fields.get("subject"));
      const body = encodeURIComponent(
        `From: ${fields.get("name")} (${fields.get("email")})\n\n${fields.get("message")}`
      );
      status.textContent = "Opening your email app to send this message.";
      window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
      return;
    }

    status.textContent = "Sending your message…";
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error(`The form service returned ${response.status}.`);
      form.reset();
      status.textContent = "Message sent. Thank you for reaching out.";
    } catch (error) {
      console.error("Contact form submission failed.", error);
      status.textContent = `Message not sent. Please try again or email ${LINKS.email} directly.`;
    }
  });
}

const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());
