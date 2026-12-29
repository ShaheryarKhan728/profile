// ===== Settings =====
// PLACEHOLDER: put the email address that should receive enquiries here.
const CONTACT_EMAIL = "your-email@example.com";
// true: the form opens the visitor's email app with the message filled in (no backend needed).
// false: the form posts to its action URL (e.g. Formspree). See the note in index.html.
const USE_MAILTO = true;

// ===== Mobile menu =====
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  })
);

// ===== Project filters =====
const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");

function applyFilter(category) {
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === category;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  projects.forEach((card) => {
    card.hidden = category !== "all" && card.dataset.category !== category;
  });
}

filterButtons.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));

// "View ... projects" links on the service cards jump to Work with that filter on.
document.querySelectorAll("[data-filter-link]").forEach((link) =>
  link.addEventListener("click", () => applyFilter(link.dataset.filterLink))
);

// Placeholder links (href="#") do nothing until real URLs are added.
document.querySelectorAll("a.is-placeholder").forEach((link) =>
  link.addEventListener("click", (e) => {
    if (link.getAttribute("href") === "#") e.preventDefault();
  })
);

// ===== Contact form =====
const form = document.getElementById("contact-form");
const statusEl = form.querySelector(".form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);

  if (USE_MAILTO) {
    const subject = `New project enquiry: ${data.get("service")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Service: ${data.get("service")}`,
      `Budget: ${data.get("budget") || "Not specified"}`,
      "",
      data.get("message"),
    ].join("\n");
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    statusEl.textContent = "Your email app should open with your message ready to send.";
    return;
  }

  statusEl.textContent = "Sending…";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(res.statusText);
    form.reset();
    statusEl.textContent = "Thanks! Your message was sent. I'll get back to you soon.";
  } catch {
    statusEl.textContent = `Something went wrong. Please email me at ${CONTACT_EMAIL}.`;
  }
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
