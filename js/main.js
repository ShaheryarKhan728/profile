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
  toggle.textContent = open ? "Close" : "Menu";
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    toggle.textContent = "Menu";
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
