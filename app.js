/* =========================================================================
   RecPerson AI — app.js
   Nu trebuie să modifici acest fișier ca să adaugi proiecte sau servicii —
   asta se face în data.js. Acest fișier doar "desenează" datele pe pagină.
   ========================================================================= */

(function renderProjects() {
  const grid = document.getElementById("projectGrid");
  if (!grid || typeof PROJECTS === "undefined") return;

  grid.innerHTML = PROJECTS.map((p) => {
    const media = p.image
      ? `<img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />`
      : `<span class="initial">${escapeHtml(p.name.charAt(0))}</span>`;

    const tech = (p.tech || [])
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    const link = p.link
      ? `<a class="project-link" href="${p.link}" target="_blank" rel="noopener">Vezi aplicația →</a>`
      : `<span class="project-link disabled">În curând</span>`;

    return `
      <article class="project-card">
        <div class="project-media">${media}</div>
        <div class="project-body">
          <h3>${escapeHtml(p.name)}</h3>
          <p class="tagline">${escapeHtml(p.tagline || "")}</p>
          <p class="problem-label">Ce problemă rezolvă</p>
          <p class="problem">${escapeHtml(p.problem || "")}</p>
          <div class="tech-row">${tech}</div>
          ${link}
        </div>
      </article>
    `;
  }).join("");
})();

(function renderServices() {
  const list = document.getElementById("serviceList");
  if (!list || typeof SERVICES === "undefined") return;

  list.innerHTML = SERVICES.map((s, i) => `
    <div class="service-row">
      <span class="idx">${String(i + 1).padStart(2, "0")}</span>
      <div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.description)}</p>
      </div>
    </div>
  `).join("");
})();

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/* ---------- contact form (fără backend — pregătit pentru viitor) ---------- */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    const data = new FormData(form);
    const subject = encodeURIComponent("Mesaj nou de pe RecPerson AI");
    const body = encodeURIComponent(
      `Nume: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:contact@recperson.ai?subject=${subject}&body=${body}`;
    status.textContent = "Se deschide aplicația de email...";
  });
}

/* ---------- ambient network background (semnătura vizuală) ---------- */
(function bgNetwork() {
  const canvas = document.getElementById("bgNetwork");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, points;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = Math.min(window.innerHeight, 700);
    const count = Math.max(14, Math.floor((w * h) / 42000));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(232, 196, 104, 0.45)";
    for (const p of points) {
      if (!reduceMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(42, 51, 72, 0.7)";
    ctx.lineWidth = 1;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }
    }
    if (!reduceMotion) requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  tick();
})();

/* ---------- PWA: instalare pe telefon ---------- */
let deferredPrompt;
const installBanner = document.getElementById("installBanner");
const installBtn = document.getElementById("installBtn");
const installClose = document.getElementById("installClose");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBanner) installBanner.classList.add("show");
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBanner.classList.remove("show");
  });
}

if (installClose) {
  installClose.addEventListener("click", () => {
    installBanner.classList.remove("show");
  });
}

/* ---------- Service worker (funcționare offline + instalare) ---------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      /* dacă site-ul rulează local fără https, service worker-ul poate eșua — e ok */
    });
  });
}
