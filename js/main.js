// ===== Settings =====
// The email address that receives enquiries from the contact form.
const CONTACT_EMAIL = "emailshaheryar@gmail.com";
// false: the form posts to its action URL (Formspree), which emails the message to CONTACT_EMAIL.
// true: the form opens the visitor's own email app instead, with the message filled in.
const USE_MAILTO = false;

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
const sendBtn = form.querySelector(".send");
const sendText = sendBtn.querySelector(".send-text");
const sendIcon = sendBtn.querySelector(".send-icon");
const fields = [...form.querySelectorAll(".field")];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function check(control) {
  const v = control.value.trim();
  switch (control.name) {
    case "name": return v ? "" : "Please tell me your name.";
    case "email":
      if (!v) return "I'll need an email address to reply to.";
      return EMAIL_RE.test(v) ? "" : "That email doesn't look quite right.";
    case "service": return v ? "" : "Pick the closest option, or \u201cNot sure yet\u201d.";
    case "message": return v ? "" : "A line or two about the project helps me reply properly.";
    default: return "";
  }
}

function show(field, control, msg) {
  field.classList.toggle("invalid", !!msg);
  field.classList.toggle("valid", !msg && control.value.trim() !== "");
  control.setAttribute("aria-invalid", msg ? "true" : "false");
  if (msg) field.querySelector(".field-msg").textContent = msg;
  if (!form.querySelector(".field.invalid") && statusEl.dataset.kind === "error") {
    statusEl.textContent = "";
    statusEl.dataset.kind = "";
  }
}

fields.forEach((field) => {
  const control = field.querySelector("input, select, textarea");
  const sync = () => field.classList.toggle("filled", control.value.trim() !== "");
  sync();
  control.addEventListener("input", () => {
    sync();
    if (field.dataset.touched) show(field, control, check(control));
  });
  control.addEventListener("change", () => {
    sync();
    field.dataset.touched = "1";
    show(field, control, check(control));
  });
  control.addEventListener("blur", () => {
    if (control.value.trim() || field.dataset.touched) {
      field.dataset.touched = "1";
      show(field, control, check(control));
    }
  });
  // Browser autofill does not always fire input events
  setTimeout(sync, 600);
});

function setButton(state, text) {
  sendBtn.classList.remove("is-sending", "is-sent");
  if (state) sendBtn.classList.add(state);
  sendText.textContent = text;
  sendIcon.innerHTML = state === "is-sent" ? "&#10003;" : "&rarr;";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  let firstBad = null;
  fields.forEach((field) => {
    const control = field.querySelector("input, select, textarea");
    field.dataset.touched = "1";
    const msg = check(control);
    show(field, control, msg);
    if (msg) {
      firstBad = firstBad || control;
      field.classList.remove("shake");
      void field.offsetWidth;
      field.classList.add("shake");
    }
  });
  if (firstBad) {
    firstBad.focus();
    statusEl.textContent = "Almost there. Just fix the highlighted field.";
    statusEl.dataset.kind = "error";
    return;
  }

  const data = new FormData(form);
  const firstName = String(data.get("name")).trim().split(/\s+/)[0];
  setButton("is-sending", USE_MAILTO ? "Opening email\u2026" : "Sending\u2026");
  statusEl.textContent = "";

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
    setTimeout(() => {
      setButton("is-sent", `Thanks, ${firstName}`);
      statusEl.textContent = "Your email app should be open with the message ready. Just press send there.";
    }, 700);
    setTimeout(() => setButton(null, "Send"), 7000);
    return;
  }

  // Bots fill the hidden trap field; people never see it. Pretend it worked and send nothing.
  if (String(data.get("_gotcha") || "").trim()) {
    setButton("is-sent", "Thanks");
    return;
  }
  data.delete("_gotcha");
  data.set("_subject", `New enquiry: ${data.get("service")} from ${data.get("name")}`);
  data.set("_replyto", String(data.get("email")));

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.ok === false || json.errors) {
      throw new Error((json.errors && json.errors.map((x) => x.message).join(", ")) || res.statusText);
    }
    form.reset();
    fields.forEach((f) => f.classList.remove("filled", "valid"));
    setButton("is-sent", `Thanks, ${firstName}`);
    statusEl.textContent = "Your message was sent. I'll get back to you soon.";
    setTimeout(() => setButton(null, "Send"), 7000);
  } catch {
    setButton(null, "Send");
    statusEl.innerHTML = "";
    statusEl.append(
      "That didn't go through. Please try again, or email me at ",
      Object.assign(document.createElement("a"), { href: `mailto:${CONTACT_EMAIL}`, textContent: CONTACT_EMAIL }),
      "."
    );
  }
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
