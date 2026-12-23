/* ==========================================================================
   Renders every page from the content in data.js.
   Each HTML page sets <body data-page="..."> to pick which renderer runs.
   ========================================================================== */

const PLACEHOLDER = "images/placeholder.svg";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const stripTags = (s = "") => String(s).replace(/<[^>]*>/g, "");

const img = (src, alt = "", { lazy = true } = {}) =>
  `<img src="${esc(src || PLACEHOLDER)}" alt="${esc(stripTags(alt))}"${lazy ? ' loading="lazy"' : ""} onerror="this.onerror=null;this.src='${PLACEHOLDER}'">`;

const param = (key) => new URLSearchParams(location.search).get(key);

/* ---------- Shared chrome ---------- */

function renderHeader(page) {
  const el = document.getElementById("site-header");
  if (!el) return;
  const active = (p) => (p === page ? ' aria-current="page"' : "");
  el.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="index.html">${esc(SITE.name)}</a>
      <nav class="nav" aria-label="Main">
        <a href="index.html#projects"${active("home")}${active("project")}>Projects</a>
        <a href="travel.html"${active("travel")}${active("trip")}>Travel</a>
        ${SITE.resume ? `<a href="${esc(SITE.resume)}" target="_blank" rel="noopener">Resume</a>` : ""}
      </nav>
    </div>`;
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const links = [
    SITE.email && `<a href="mailto:${esc(SITE.email)}">Email</a>`,
    ...SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`),
  ].filter(Boolean);
  el.innerHTML = `
    <div class="footer-inner">
      <span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span>
      <span class="footer-links">${links.join("")}</span>
    </div>`;
}

function card({ href, image, meta, title, text }) {
  return `
    <a class="card" href="${href}">
      <div class="card-media">${img(image, title)}</div>
      <div class="card-body">
        <p class="meta">${meta}</p>
        <h3 class="card-title">${title}</h3>
        <p class="card-text">${text}</p>
      </div>
    </a>`;
}

function notFound(root, kind, backHref) {
  root.innerHTML = `
    <div class="not-found">
      <h1>${kind} not found</h1>
      <p><a class="text-link" href="${backHref}">← Go back</a></p>
    </div>`;
}

function pager(list, index, hrefFor) {
  const prev = list[(index - 1 + list.length) % list.length];
  const next = list[(index + 1) % list.length];
  if (list.length < 2) return "";
  return `
    <nav class="pager" aria-label="More">
      <a href="${hrefFor(prev)}">← ${prev.title}</a>
      <a href="${hrefFor(next)}">${next.title} →</a>
    </nav>`;
}

/* ---------- Home ---------- */

function renderHome() {
  const bioLinks = document.getElementById("bio-links");
  if (bioLinks) {
    bioLinks.innerHTML = [
      SITE.resume && `<a href="${esc(SITE.resume)}" target="_blank" rel="noopener">Resume</a>`,
      SITE.email && `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`,
      ...SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`),
    ].filter(Boolean).join("");
  }
  const headshot = document.getElementById("headshot");
  if (headshot) headshot.innerHTML = img(SITE.headshot, SITE.name, { lazy: false });
  document.querySelectorAll("[data-site-name]").forEach((n) => (n.textContent = SITE.name));
  document.querySelectorAll("[data-site-role]").forEach((n) => (n.textContent = SITE.role));

  document.getElementById("project-grid").innerHTML = PROJECTS.map((p) =>
    card({
      href: `project.html?id=${encodeURIComponent(p.id)}`,
      image: p.cover,
      meta: esc(p.affiliation),
      title: p.title,
      text: p.summary,
    })
  ).join("");
}

/* ---------- Project detail (fits one screen) ---------- */

// A step shows one photo (image) or several (images), each opening on its own.
function stepMedia(s) {
  const figure = (src, alt, caption, fit, full) =>
    `<figure class="step-media${fit === "contain" ? " contain" : ""}" data-zoom${full ? ` data-full="${esc(full)}"` : ""} data-caption="${esc(stripTags(caption))}">${img(src, alt, { lazy: false })}</figure>`;
  if (!s.images) return figure(s.image, s.title, `${s.title} — ${s.text}`, s.fit, s.full);
  if (s.images.length === 1) {
    const [m] = s.images;
    return figure(m.src, m.caption || s.title, m.caption || s.title, m.fit, m.full);
  }
  return `<div class="step-media-group${s.images.length === 3 ? " three" : ""}">${s.images
    .map((m) => figure(m.src, m.caption || s.title, m.caption || s.title, m.fit, m.full))
    .join("")}</div>`;
}

function renderProject() {
  const root = document.getElementById("project");
  const index = PROJECTS.findIndex((p) => p.id === param("id"));
  if (index < 0) return notFound(root, "Project", "index.html#projects");
  const p = PROJECTS[index];
  document.title = `${stripTags(p.title)} — ${SITE.name}`;

  // 2–4 steps sit in one row; more wrap evenly into two rows.
  const n = p.steps.length;
  const cols = n <= 4 ? n : Math.ceil(n / 2);

  const tags = (p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("");
  const links = (p.links || [])
    .map((l) => `<a class="text-link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
    .join("");

  root.innerHTML = `
    <div class="project-top">
      <a class="back" href="index.html#projects">← All projects</a>
      ${pager(PROJECTS, index, (x) => `project.html?id=${encodeURIComponent(x.id)}`)}
    </div>
    <header class="project-head">
      <div>
        <p class="meta">${esc(p.affiliation)}${p.date ? ` · ${esc(p.date)}` : ""}</p>
        <h1>${p.title}</h1>
      </div>
      <div class="project-intro">
        <p>${p.overview || p.summary}</p>
        ${tags ? `<ul class="tags">${tags}</ul>` : ""}
        ${links ? `<div class="project-links">${links}</div>` : ""}
      </div>
    </header>
    <ol class="steps${p.portrait || p.steps.some((s) => s.images?.length > 1) ? " tall" : ""}${p.portrait ? " portrait" : ""}" style="--cols:${cols};--rows:${Math.ceil(n / cols)}">
      ${p.steps
        .map(
          (s, i) => `
        <li class="step${i >= cols ? " next-row" : ""}">
          <div class="step-frame">${stepMedia(s)}</div>
          <h2 class="step-title">${s.title}</h2>
          <p class="step-text">${s.text}</p>
        </li>`
        )
        .join("")}
    </ol>`;
}

/* ---------- Travel index ---------- */

function renderTravel() {
  document.getElementById("travel-grid").innerHTML = TRAVELS.map((t) =>
    card({
      href: `trip.html?id=${encodeURIComponent(t.id)}`,
      image: t.cover,
      meta: [t.location, t.date].filter(Boolean).map(esc).join(" · "),
      title: t.title,
      text: t.summary,
    })
  ).join("");
}

/* ---------- Trip detail (scrolling blog post) ---------- */

function renderBlock(b) {
  switch (b.type) {
    case "heading":
      return `<h2>${b.text}</h2>`;
    case "quote":
      return `<blockquote>${b.text}</blockquote>`;
    case "image":
      return `
        <figure class="post-figure${b.wide ? " wide" : ""}" data-zoom data-caption="${esc(stripTags(b.caption || ""))}">
          ${img(b.src, b.caption)}
          ${b.caption ? `<figcaption>${b.caption}</figcaption>` : ""}
        </figure>`;
    case "gallery":
      return `
        <div class="post-gallery wide cols-${Math.min(b.images.length, 3)}">
          ${b.images
            .map(
              (g) => `
            <figure data-zoom data-caption="${esc(stripTags(g.caption || ""))}">
              ${img(g.src, g.caption)}
              ${g.caption ? `<figcaption>${g.caption}</figcaption>` : ""}
            </figure>`
            )
            .join("")}
        </div>`;
    case "text":
    default:
      return `<p>${b.text}</p>`;
  }
}

function renderTrip() {
  const root = document.getElementById("trip");
  const index = TRAVELS.findIndex((t) => t.id === param("id"));
  if (index < 0) return notFound(root, "Trip", "travel.html");
  const t = TRAVELS[index];
  document.title = `${stripTags(t.title)} — ${SITE.name}`;

  root.innerHTML = `
    <a class="back" href="travel.html">← All travels</a>
    <header class="post-head">
      <p class="meta">${[t.location, t.date].filter(Boolean).map(esc).join(" · ")}</p>
      <h1>${t.title}</h1>
      <p class="lede">${t.summary}</p>
    </header>
    <figure class="post-hero" data-zoom data-caption="${esc(stripTags(t.title))}">${img(t.cover, t.title, { lazy: false })}</figure>
    <div class="post-body">${t.content.map(renderBlock).join("")}</div>
    ${pager(TRAVELS, index, (x) => `trip.html?id=${encodeURIComponent(x.id)}`)}`;
}

/* ---------- Lightbox: click any photo on a detail page to enlarge ---------- */

function initLightbox() {
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML = `<button class="lightbox-close" aria-label="Close">×</button><img alt=""><p class="lightbox-caption"></p>`;
  document.body.appendChild(box);
  const boxImg = box.querySelector("img");
  const caption = box.querySelector(".lightbox-caption");

  const close = () => box.classList.remove("open");
  document.addEventListener("click", (e) => {
    const fig = e.target.closest("[data-zoom]");
    if (fig && !box.contains(fig)) {
      const src = fig.querySelector("img");
      boxImg.src = fig.dataset.full || src.currentSrc || src.src;
      boxImg.alt = src.alt;
      caption.textContent = fig.dataset.caption || "";
      box.classList.add("open");
    } else if (box.classList.contains("open") && box.contains(e.target)) {
      close();
    }
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
}

/* ---------- Boot ---------- */

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  renderHeader(page);
  renderFooter();
  ({ home: renderHome, project: renderProject, travel: renderTravel, trip: renderTrip })[page]?.();
  if (page === "project" || page === "trip") initLightbox();
});
