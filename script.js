// ========================================================================
// Data
// ========================================================================
const skills = [
  "HTML",
  "JavaScript",
  "CSS",
  "Python",
  "Canva",
  "Capcut",
  "Ms Exel",
  "Data Entry Specialist",
];

const projects = [
  {
    name: "Jobtify",
    c1: "#134E4A",
    c2: "#0B1F1C",
    link: "C:\Users\attik\OneDrive\Desktop\Projects\Portfolio 2.0\Portfolio 3\Jobtify",
  },
  {
    name: "Canva",
    c1: "#3f2f80",
    c2: "#008371",
    link: "https://github.com/you/gamely",
  },
  {
    name: "Portfolio",
    c1: "#822a3c",
    c2: "#38287a",
    link: "https://github.com/you/gamely",
  },
  {
    name: "Ms Execl",
    c1: "#00a58f",
    c2: "#893700",
    link: "https://github.com/you/gamely",
  },
];
const roles = [
  "Web Developer",
  "Web Designiner",
  "Poster Designer",
  "Canva",
  "Data Entry Specialist",
  "Freelancer",
];

const experiences = [
  {
    role: "High School (10th)",
    meta: "V.L.B.H.S School Dhekwari Nagra Ballia (U.P)",
    desc: "2022-2023",
  },
  {
    role: "Intermediate (12th)",
    meta: "Janta Inter College Nagra Ballia (U.P)",
    desc: "2024-2025",
  },
  {
    role: "Industrial Training Institute",
    meta: "Shubhawati Devi ITC College Nagra Ballia (U.P)",
    desc: "2023-2025",
  },
  {
    role: "'O' Level",
    meta: "B.C.S.M Computer Education Nagra Ballia (U.P)",
    desc: "2024-2025",
  },
  {
    role: "B.Tech in CSE (Data Science and Ai)",
    meta: "Shree Ramswaroop Memorial University Barabanki Lucknow (U.P)",
    desc: "2026-2030",
  },
];

// ========================================================================
// Render dynamic sections
// ========================================================================
function renderSkills() {
  const track = document.getElementById("skillsTrack");
  if (!track) return;
  track.innerHTML = skills
    .map(
      (s, i) => `
    <div class="skill-item" style="transition-delay:${i * 60}ms">
      <div class="icon">${s.slice(0, 2).toUpperCase()}</div>
      <span>${s}</span>
    </div>`,
    )
    .join("");
}

function renderProjects() {
  const track = document.getElementById("projectTrack");
  if (!track) return;
  track.innerHTML = projects
    .map(
      (p) => `
    <div class="project-card">
      <div class="title">${p.name}</div>
      <div class="frame" style="--p1:${p.c1}; --p2:${p.c2}">
        <span class="big">${p.name.split(" ")[0]}</span>
      </div>
      <a href="C:\Users\attik\OneDrive\Desktop\Projects\Portfolio 2.0\Portfolio 3\Jobtify\Main.html" class="view-btn">View Project</a>
    </div>`,
    )
    .join("");
}

function renderTestimonials() {
  const grid = document.getElementById("testiGrid");
  if (!grid) return;
  grid.innerHTML = testimonials
    .map(
      (t, i) => `
    <div class="testi-card" style="transition-delay:${i * 80}ms">
      <div class="avatar-row">
        <div class="avatar-round"></div>
      </div>
      <p class="quote">"${t.quote}"</p>
      <div class="name">${t.name}</div>
      <div class="title">${t.title}</div>
    </div>`,
    )
    .join("");
}

// ========================================================================
// Typing effect for role text
// ========================================================================
function typeRoles() {
  const el = document.getElementById("roleText");
  if (!el) return;
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 70);
  }
  tick();
}

// ========================================================================
// Starfield canvas animation
// ========================================================================
function initStarfield() {
  const canvas = document.getElementById("starCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
    const count = Math.floor((canvas.width * canvas.height) / 7000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      s: Math.random() * 0.4 + 0.1,
      o: Math.random() * 0.6 + 0.3,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    stars.forEach((star) => {
      star.y -= star.s;
      if (star.y < 0) star.y = canvas.height;
      ctx.globalAlpha = star.o;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

// ========================================================================
// Hero pin-reveal fade: as the About section scrolls up over the sticky
// hero, fade + scale down the hero content slightly (matches the layered
// "pin and cover" effect seen when scrolling past the hero).
// ========================================================================
function initHeroFade() {
  const hero = document.querySelector(".hero");
  const content = document.querySelector(".hero-content");
  if (!hero || !content) return;

  function onScroll() {
    const rect = hero.getBoundingClientRect();
    const progress = Math.min(Math.max(-rect.top / (rect.height || 1), 0), 1);
    content.style.opacity = String(1 - progress * 1.2);
    content.style.transform = `translateY(${progress * -40}px) scale(${1 - progress * 0.08})`;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ========================================================================
// Scroll reveal: fade-up elements as they enter the viewport
// ========================================================================
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".reveal, .skill-item, .testi-card",
  );
  if (!targets.length) return;

  // If the browser doesn't support IntersectionObserver, skip the
  // animation entirely and leave everything visible.
  if (!("IntersectionObserver" in window)) return;

  targets.forEach((el) => el.classList.add("reveal-armed"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  targets.forEach((el) => observer.observe(el));

  // Safety net: if something goes wrong and an element never gets
  // marked in-view (e.g. it's already above the fold on load), force
  // it visible after a short delay so content can't get stuck hidden.
  setTimeout(() => {
    targets.forEach((el) => el.classList.add("in-view"));
  }, 4000);
}

// ========================================================================
// Project cards: subtle tilt/scale as they scroll through the viewport
// (mirrors the rotated-image effect seen in the "My Work" section)
// ========================================================================
function initProjectTilt() {
  const cards = document.querySelectorAll(".project-card .frame");
  if (!cards.length) return;

  function update() {
    const viewportCenter = window.innerHeight / 2;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.top + rect.height / 2;
      const distance = (cardCenter - viewportCenter) / viewportCenter; // -1..1
      const rotate = distance * 8; // degrees
      const scale = 1 - Math.min(Math.abs(distance), 1) * 0.06;
      card.style.transform = `rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ========================================================================
// Experience timeline: draggable slider that swaps card content
// ========================================================================
function initExperienceSlider() {
  const slider = document.getElementById("expSlider");
  const fill = document.getElementById("expFill");
  const card = document.getElementById("expCard");
  const roleEl = document.getElementById("expRole");
  const metaEl = document.getElementById("expMeta");
  const descEl = document.getElementById("expDesc");
  if (!slider) return;

  function update() {
    const idx = Number(slider.value);
    const total = Number(slider.max);
    const pct = (idx / total) * 100;
    fill.style.width = `${pct}%`;

    card.style.opacity = "0";
    card.style.transform = "translateY(6px)";
    setTimeout(() => {
      const exp = experiences[idx];
      roleEl.textContent = exp.role;
      metaEl.textContent = exp.meta;
      descEl.textContent = exp.desc;
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 120);
  }

  slider.addEventListener("input", update);
  update();
}

// ========================================================================
// Preloader / Welcome screen
// ========================================================================
function initPreloader() {
  const pre = document.getElementById("preloader");
  const wordEl = document.getElementById("preloadWord");
  const fillEl = document.getElementById("preloadFill");
  const pctEl = document.getElementById("preloadPct");
  if (!pre) return;

  const greetings = [
    "Hello",
    "नमस्ते",
    "Olá",
    "Ciao",
    "Nǐ hǎo",
    "Bonjour",
    "Hola",
    "Hallo",
  ];

  const WORD_INTERVAL = 450; // har greeting kitni der (ms) dikhegi
  const totalDuration = greetings.length * WORD_INTERVAL;

  let gIndex = 0;
  if (wordEl) wordEl.innerHTML = `<span class="accent">${greetings[0]}</span>`;

  const wordTimer = setInterval(() => {
    gIndex++;
    if (gIndex >= greetings.length) {
      clearInterval(wordTimer);
      return;
    }
    if (wordEl)
      wordEl.innerHTML = `<span class="accent">${greetings[gIndex]}</span>`;
  }, WORD_INTERVAL);

  const startTime = performance.now();

  function tick(now) {
    const elapsed = now - startTime;
    const pct = Math.min((elapsed / totalDuration) * 100, 100);
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = `${Math.floor(pct)}%`;

    if (pct >= 100) {
      clearInterval(wordTimer);
      document.body.style.overflow = "";
      setTimeout(() => pre.classList.add("hide"), 250);
      setTimeout(() => pre.remove(), 900);
      return;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  document.body.style.overflow = "hidden";

  setTimeout(
    () => {
      clearInterval(wordTimer);
      document.body.style.overflow = "";
      pre.classList.add("hide");
      setTimeout(() => pre.remove(), 900);
    },
    Math.max(totalDuration + 2000, 6000),
  );
}

// ========================================================================
// Custom cursor (desktop / mouse only — skipped on touch devices)
// ========================================================================
function initCustomCursor() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const glow = document.getElementById("cursorGlow");
  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    if (glow) glow.classList.add("active");
  });

  window.addEventListener("mouseleave", () => {
    dot.classList.add("cursor-hidden");
    ring.classList.add("cursor-hidden");
    if (glow) glow.classList.remove("active");
  });
  window.addEventListener("mouseenter", () => {
    dot.classList.remove("cursor-hidden");
    ring.classList.remove("cursor-hidden");
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;

    if (glow) {
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      glow.style.setProperty("--gx", `${glowX}px`);
      glow.style.setProperty("--gy", `${glowY}px`);
    }

    requestAnimationFrame(animateRing);
  }
  requestAnimationFrame(animateRing);

  const hoverables =
    "a, button, input, select, textarea, .project-card, .skill-item, .testi-card";
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverables)) ring.classList.add("cursor-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverables)) ring.classList.remove("cursor-hover");
  });
}

// ========================================================================
// Interactive particles — float slowly, gently repelled by mouse movement
// ========================================================================
function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // ---- Tunable settings (edit these to adjust the effect) ----
  const PARTICLE_DENSITY = 14000; // higher = fewer particles
  const MAX_PARTICLES = 90;
  const REPEL_RADIUS = 130; // how close the mouse needs to be to affect particles
  const REPEL_STRENGTH = 1.6; // how hard particles get pushed away
  const RETURN_EASE = 0.02; // how quickly particles settle back to their drift speed
  const LINK_DISTANCE = 110; // draw a line between particles closer than this
  const PARTICLE_COLOR = "45,212,191"; // teal (matches theme accent)
  // --------------------------------------------------------------

  let particles = [];
  let mouseX = -9999;
  let mouseY = -9999;
  let mouseActive = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(
      Math.floor((canvas.width * canvas.height) / PARTICLE_DENSITY),
      MAX_PARTICLES,
    );
    particles = Array.from({ length: count }, () => {
      const baseVX = (Math.random() - 0.5) * 0.3;
      const baseVY = (Math.random() - 0.5) * 0.3;
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: baseVX,
        vy: baseVY,
        baseVX,
        baseVY,
        r: Math.random() * 1.8 + 1,
      };
    });
  }

  function onMove(x, y) {
    mouseX = x;
    mouseY = y;
    mouseActive = true;
  }

  window.addEventListener("mousemove", (e) => onMove(e.clientX, e.clientY));
  window.addEventListener("mouseleave", () => (mouseActive = false));
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true },
  );

  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      if (mouseActive) {
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const distSq = dx * dx + dy * dy;
        if (distSq < REPEL_RADIUS * REPEL_RADIUS) {
          const dist = Math.sqrt(distSq) || 0.001;
          const force = (REPEL_RADIUS - dist) / REPEL_RADIUS;
          p.vx += (dx / dist) * force * REPEL_STRENGTH;
          p.vy += (dy / dist) * force * REPEL_STRENGTH;
        }
      }

      p.vx += (p.baseVX - p.vx) * RETURN_EASE;
      p.vy += (p.baseVY - p.vy) * RETURN_EASE;

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -20) p.x = canvas.width + 20;
      if (p.x > canvas.width + 20) p.x = -20;
      if (p.y < -20) p.y = canvas.height + 20;
      if (p.y > canvas.height + 20) p.y = -20;
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DISTANCE) {
          ctx.strokeStyle = `rgba(${PARTICLE_COLOR}, ${0.15 * (1 - dist / LINK_DISTANCE)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    particles.forEach((p) => {
      ctx.fillStyle = `rgba(${PARTICLE_COLOR}, 0.55)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(step);
  }

  window.addEventListener("resize", resize);
  resize();
  step();
}

// ========================================================================
// Mobile menu
// ========================================================================
function initMenu() {
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeMenuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!menuBtn || !menu) return;

  menuBtn.addEventListener("click", () => menu.classList.add("open"));
  closeBtn.addEventListener("click", () => menu.classList.remove("open"));
  menu
    .querySelectorAll("a")
    .forEach((a) =>
      a.addEventListener("click", () => menu.classList.remove("open")),
    );
}

// ========================================================================
// Music widget (visual toggle only — no real audio file bundled)
// ========================================================================
function initMusicWidget() {
  const btn = document.getElementById("musicBtn");
  if (!btn) return;
  let playing = false;
  btn.addEventListener("click", () => {
    playing = !playing;
    btn.textContent = playing ? "❚❚" : "▶";
  });
}

// ========================================================================
// Contact form -> Python backend
// ========================================================================
function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  // Works fully offline (no server needed): saves the message in the
  // browser's own storage and opens the visitor's email app as a backup.
  // If you later run the optional Python backend (python/app.py), this
  // will automatically switch to sending messages there instead.
  const backendAvailable = window.location.protocol !== "file:";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    status.textContent = "Sending...";
    status.style.color = "#9CA9AE";

    if (backendAvailable) {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (res.ok) {
          status.textContent = data.message || "Message sent successfully!";
          status.style.color = "#2DD4BF";
          form.reset();
          return;
        }
        status.textContent =
          data.error || "Kuch galat ho gaya, dobara try karo.";
        status.style.color = "#F87171";
        return;
      } catch (err) {
        // fall through to offline handling below
      }
    }

    // ---- Offline fallback (no server running) ----
    try {
      const saved = JSON.parse(
        localStorage.getItem("portfolio_messages") || "[]",
      );
      saved.push({ ...payload, received_at: new Date().toISOString() });
      localStorage.setItem("portfolio_messages", JSON.stringify(saved));
    } catch (err) {
      /* localStorage may be unavailable; ignore */
    }

    status.textContent =
      "Message mil gaya! Reply ke liye email bhi khul raha hai...";
    status.style.color = "#2DD4BF";

    const subject = encodeURIComponent(
      `New enquiry: ${payload.service || "General"}`,
    );
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nService: ${payload.service}\n\nIdea:\n${payload.idea}`,
    );
    window.location.href = `mailto:you@example.com?subject=${subject}&body=${body}`;

    form.reset();
  });
}

// ========================================================================
// Init
// ========================================================================
function safeRun(fn, label) {
  try {
    fn();
  } catch (err) {
    console.error(`[portfolio] ${label} failed:`, err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  safeRun(initPreloader, "initPreloader");
  safeRun(initCustomCursor, "initCustomCursor");
  safeRun(initParticles, "initParticles");
  safeRun(renderSkills, "renderSkills");
  safeRun(renderProjects, "renderProjects");
  safeRun(renderTestimonials, "renderTestimonials");
  safeRun(typeRoles, "typeRoles");
  safeRun(initStarfield, "initStarfield");
  safeRun(initHeroFade, "initHeroFade");
  safeRun(initScrollReveal, "initScrollReveal");
  safeRun(initProjectTilt, "initProjectTilt");
  safeRun(initExperienceSlider, "initExperienceSlider");
  safeRun(initMenu, "initMenu");
  safeRun(initMusicWidget, "initMusicWidget");
  safeRun(initContactForm, "initContactForm");
});
