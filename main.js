(() => {
  "use strict";

  const reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = reduceMQ.matches;

  /* Runs a frame loop only while an element is on screen, the tab is visible
     and reduced motion is off. */
  function visibleLoop(el, frame) {
    let onScreen = false, raf = 0, last = 0;
    const tick = (t) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000);
      last = t;
      frame(dt);
      raf = requestAnimationFrame(tick);
    };
    const update = () => {
      const run = onScreen && !document.hidden && !reduced;
      if (run && !raf) { last = 0; raf = requestAnimationFrame(tick); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    new IntersectionObserver((e) => { onScreen = e[0].isIntersecting; update(); }).observe(el);
    document.addEventListener("visibilitychange", update);
    reduceMQ.addEventListener("change", (e) => { reduced = e.matches; update(); });
    return update;
  }

  /* ---------- Hero sphere ---------- */
  function sphere() {
    const canvas = document.getElementById("sphere");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const names = ["gateway", "identity", "declarations", "tariff", "duty engine", "ledger",
                   "payments", "notify", "audit", "search", "reports"];
    const N = names.length, golden = Math.PI * (3 - Math.sqrt(5));
    const nodes = names.map((name, i) => {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = golden * i;
      return { name, x: Math.cos(th) * r, y, z: Math.sin(th) * r, glow: 0, p: null };
    });
    const id = Object.fromEntries(names.map((n, i) => [n, i]));
    const edges = [
      ["gateway", "identity"], ["gateway", "declarations"], ["gateway", "search"], ["gateway", "reports"],
      ["identity", "audit"], ["declarations", "tariff"], ["tariff", "duty engine"], ["declarations", "duty engine"],
      ["duty engine", "ledger"], ["ledger", "payments"], ["payments", "notify"], ["ledger", "audit"],
      ["declarations", "notify"], ["search", "reports"], ["reports", "ledger"], ["audit", "notify"],
    ].map(([a, b]) => [id[a], id[b]]);
    const adj = nodes.map((_, i) => edges.flatMap(([a, b]) => (a === i ? [b] : b === i ? [a] : [])));

    // Dust: random points in a shell around the sphere.
    const dust = Array.from({ length: 140 }, () => {
      const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const r = 1.2 + Math.random() * 0.9;
      return { x: s * Math.cos(t) * r, y: u * r, z: s * Math.sin(t) * r, a: 0.15 + Math.random() * 0.35 };
    });
    // Orbit ring in a tilted plane.
    const ring = Array.from({ length: 96 }, (_, i) => {
      const t = (i / 96) * Math.PI * 2, r = 1.38;
      const x = Math.cos(t) * r, z = Math.sin(t) * r;
      return { x, y: z * 0.32, z: z * 0.95 };
    });

    let rotY = 0.6, rotX = -0.32, velY = 0.25, W = 0, H = 0, dpr = 1;
    const pulses = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = rect.width; H = rect.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      draw();
    }

    function project(p) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
      const x1 = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy;
      const y2 = p.y * cx - z1 * sx, z2 = p.y * sx + z1 * cx;
      const R = Math.min(W, H) * 0.33, f = 3.2, s = f / (f - z2);
      return { x: W / 2 + x1 * R * s, y: H / 2 - y2 * R * s, z: z2, s };
    }

    function spawn(from) {
      const opts = adj[from];
      const to = opts[(Math.random() * opts.length) | 0];
      pulses.push({ a: from, b: to, t: 0, speed: 0.7 + Math.random() * 0.5, hops: 0 });
    }

    function step(dt) {
      rotY += velY * dt;
      velY += (0.25 - velY) * Math.min(1, dt * 1.5);
      for (const n of nodes) n.glow = Math.max(0, n.glow - dt * 1.4);
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed * dt;
        if (p.t >= 1) {
          nodes[p.b].glow = 1;
          pulses.splice(i, 1);
          if (p.hops < 5) {
            const opts = adj[p.b].filter((n) => n !== p.a);
            const to = opts[(Math.random() * opts.length) | 0];
            pulses.push({ a: p.b, b: to, t: 0, speed: p.speed, hops: p.hops + 1 });
          }
        }
      }
      if (pulses.length < 4 && Math.random() < dt * 1.6) { nodes[id.gateway].glow = 1; spawn(id.gateway); }
      draw();
    }

    function draw() {
      if (!W) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const P = nodes.map(project);
      const depth = (z) => 0.35 + 0.65 * ((z + 1) / 2);

      // dust
      for (const d of dust) {
        const q = project(d);
        ctx.fillStyle = `rgba(255,255,255,${d.a * depth(Math.max(-1, Math.min(1, q.z / 2)))})`;
        ctx.fillRect(q.x, q.y, 1.4 * q.s, 1.4 * q.s);
      }
      // orbit ring
      ctx.lineWidth = 1;
      for (let i = 0; i < ring.length; i += 2) {
        const a = project(ring[i]), b = project(ring[(i + 1) % ring.length]);
        ctx.strokeStyle = `rgba(255,255,255,${0.1 + 0.25 * depth(a.z / 1.4)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      // edges
      for (const [a, b] of edges) {
        const pa = P[a], pb = P[b];
        ctx.strokeStyle = `rgba(255,255,255,${0.12 + 0.3 * depth((pa.z + pb.z) / 2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
      }
      // pulses
      for (const p of pulses) {
        const pa = P[p.a], pb = P[p.b];
        const x = pa.x + (pb.x - pa.x) * p.t, y = pa.y + (pb.y - pa.y) * p.t;
        const tx = pa.x + (pb.x - pa.x) * Math.max(0, p.t - 0.18), ty = pa.y + (pb.y - pa.y) * Math.max(0, p.t - 0.18);
        const g = ctx.createLinearGradient(tx, ty, x, y);
        g.addColorStop(0, "rgba(255,90,54,0)"); g.addColorStop(1, "rgba(255,90,54,.95)");
        ctx.strokeStyle = g; ctx.lineWidth = 2.6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = "#ff5a36";
        ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill();
      }
      // nodes, back to front
      const order = P.map((p, i) => i).sort((a, b) => P[a].z - P[b].z);
      const fs = Math.max(11, Math.min(14, W / 38));
      ctx.font = `600 ${fs}px Archivo, system-ui, sans-serif`;
      ctx.textBaseline = "middle";
      for (const i of order) {
        const p = P[i], n = nodes[i], dpt = depth(p.z), r = (5 + 3 * dpt) * p.s;
        if (n.glow > 0) {
          const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
          gr.addColorStop(0, `rgba(255,90,54,${0.55 * n.glow})`); gr.addColorStop(1, "rgba(255,90,54,0)");
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, r * 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = n.glow > 0.05 ? mix(n.glow) : `rgba(255,255,255,${0.45 + 0.55 * dpt})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${0.2 + 0.8 * dpt * dpt})`;
        ctx.fillText(n.name, p.x + r + 6, p.y);
      }
    }
    const mix = (g) => `rgb(255,${Math.round(255 - 165 * g)},${Math.round(255 - 201 * g)})`;

    // Drag to rotate.
    let dragging = false, lx = 0, ly = 0, lt = 0;
    canvas.addEventListener("pointerdown", (e) => {
      dragging = true; lx = e.clientX; ly = e.clientY; lt = performance.now();
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly, now = performance.now();
      rotY += dx * 0.008;
      rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.006));
      velY = (dx * 0.008) / Math.max(0.016, (now - lt) / 1000);
      velY = Math.max(-4, Math.min(4, velY));
      lx = e.clientX; ly = e.clientY; lt = now;
      if (reduced) draw();
    });
    const end = () => { dragging = false; };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);

    new ResizeObserver(resize).observe(canvas);
    if (document.fonts) document.fonts.ready.then(draw);
    visibleLoop(canvas, step);
  }

  /* ---------- Rules engine highlight ---------- */
  function rules() {
    const list = document.getElementById("rules");
    if (!list) return;
    const items = [...list.children];
    let i = 0, acc = 0;
    visibleLoop(list, (dt) => {
      acc += dt;
      if (acc < 2) return;
      acc = 0;
      items[i].classList.remove("on");
      i = (i + 1) % items.length;
      items[i].classList.add("on");
    });
  }

  /* ---------- Intently search mock ---------- */
  function searchMock() {
    const q = document.getElementById("smq"), u = document.getElementById("smu"), r = document.getElementById("smr");
    if (!q) return;
    const demos = [
      { q: "red kurta for eid under 3000", lang: "en",
        u: "kurta · <b>red</b> · festive, for Eid · <b>under Rs 3,000</b>",
        res: [["Crimson lawn kurta", "Rs 2,450", "#b3122e"], ["Maroon embroidered kurta", "Rs 2,890", "#7a1527"], ["Rust red cotton kurta", "Rs 1,990", "#c0392b"]] },
      { q: "kala joota size 9", lang: "en",
        u: "Roman Urdu · shoes · <b>black</b> · <b>size 9</b>",
        res: [["Black leather oxford", "Rs 6,200", "#141414"], ["Black Peshawari chappal", "Rs 3,400", "#2a221d"], ["Black canvas sneaker", "Rs 2,750", "#262a33"]] },
      { q: "سفید جوتے شادی کے لیے", lang: "ur",
        u: "Urdu · shoes · <b>white</b> · for a wedding",
        res: [["Ivory embroidered khussa", "Rs 4,800", "#f1e7d0"], ["White formal loafers", "Rs 5,600", "#f7f7f3"], ["Off-white wedding sandals", "Rs 3,900", "#e9dfc8"]] },
    ];

    function show(d) {
      u.innerHTML = "Understood as: " + d.u;
      r.innerHTML = d.res.map(([n, p, c], i) =>
        `<li style="--i:${i}"><span class="sw" style="background:${c}"></span><span class="rn">${n}</span><span class="rp">${p}</span></li>`).join("");
    }
    function setQuery(d, text) {
      q.textContent = text;
      if (d.lang === "ur") { q.setAttribute("lang", "ur"); q.setAttribute("dir", "rtl"); }
      else { q.setAttribute("lang", "en"); q.setAttribute("dir", "ltr"); }
    }

    // Static state for reduced motion or before the first frame.
    setQuery(demos[0], demos[0].q); show(demos[0]);

    // Typing state machine: type -> hold with results -> clear -> next.
    let di = 0, phase = "hold", t = 2.5, chars = [...demos[0].q], n = chars.length;
    visibleLoop(q, (dt) => {
      t -= dt;
      const d = demos[di];
      if (phase === "type") {
        if (t > 0) return;
        n++; setQuery(d, chars.slice(0, n).join(""));
        t = 0.055 + Math.random() * 0.05;
        if (n >= chars.length) { phase = "think"; t = 0.45; }
      } else if (phase === "think") {
        if (t > 0) return;
        show(d); phase = "hold"; t = 3.6;
      } else if (phase === "hold") {
        if (t > 0) return;
        phase = "clear"; t = 0;
        u.textContent = ""; r.innerHTML = "";
      } else if (phase === "clear") {
        di = (di + 1) % demos.length;
        chars = [...demos[di].q]; n = 0;
        setQuery(demos[di], ""); phase = "type"; t = 0.4;
      }
    });
  }

  /* ---------- 40-day grid ---------- */
  function days() {
    const el = document.getElementById("days");
    if (!el) return;
    el.innerHTML = Array.from({ length: 40 }, (_, i) => `<li title="Day ${i + 1}"></li>`).join("");
  }

  /* ---------- Card tilt ---------- */
  function tilt() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    for (const el of document.querySelectorAll(".tilt")) {
      el.addEventListener("pointermove", (e) => {
        if (reduced) return;
        const b = el.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width - 0.5, py = (e.clientY - b.top) / b.height - 0.5;
        el.classList.add("is-tilting");
        el.style.setProperty("--ry", (px * 6).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-py * 6).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    }
  }

  sphere(); rules(); searchMock(); days(); tilt();
})();
