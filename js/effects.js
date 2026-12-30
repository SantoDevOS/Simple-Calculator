/**
 * ============================================================================
 * EFECTOS VISUALES: CANVAS AMBIENTAL, LLUVIA DE CORAZONES, TYPEWRITER,
 * INTERSECTION OBSERVER Y TOASTS
 * ============================================================================
 */

(function () {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let toastTimer = null;

  function showToast(message, duration = 3400) {
    const el = document.getElementById("whisper-toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-shown");
    }, duration);
  }

  // Lienzo sutil de polvo estelar dorado y corazones translúcidos
  function initAmbientCanvas() {
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 28 : 52;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.9 + 0.6,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(Math.random() * 0.25 + 0.08),
        alpha: Math.random() * 0.55 + 0.18,
        twinkleSpeed: Math.random() * 0.02 + 0.008,
        phase: Math.random() * Math.PI * 2,
        kind: i % 3 === 0 ? "heart" : "star",
        color: i % 3 === 0 ? "214, 34, 66" : "229, 201, 139"
      }));
    }

    function drawMiniHeart(x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size, size);
      ctx.fillStyle = `rgba(218, 32, 66, ${Math.min(0.88, alpha * 1.15)})`;
      ctx.beginPath();
      ctx.moveTo(0, 0.35);
      ctx.bezierCurveTo(-0.5, -0.35, -1.25, 0.35, 0, 1.25);
      ctx.bezierCurveTo(1.25, 0.35, 0.5, -0.35, 0, 0.35);
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        if (p.kind === "heart") {
          drawMiniHeart(p.x, p.y, p.r * 2.2, a);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${a})`;
          ctx.fill();
        }
      }
      window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.requestAnimationFrame(tick);
  }

  // Lluvia romántica de corazones y destellos
  function launchHeartRain(count = 32) {
    if (prefersReducedMotion()) return;
    const layer = document.getElementById("celebration-layer");
    if (!layer) return;

    const glyphs = ["♥", "♡", "✦", "✧"];
    const colors = ["#f2d0d7", "#e5c98b", "#c48491", "#fffdf9"];

    for (let i = 0; i < count; i += 1) {
      const span = document.createElement("span");
      span.className = "celebration-heart";
      span.textContent = glyphs[i % glyphs.length];
      span.style.left = `${Math.random() * 96 + 2}%`;
      span.style.fontSize = `${Math.random() * 14 + 13}px`;
      span.style.color = colors[i % colors.length];
      span.style.setProperty("--fall-duration", `${(Math.random() * 2.4 + 3.0).toFixed(2)}s`);
      span.style.setProperty("--drift-x", `${Math.round((Math.random() - 0.5) * 110)}px`);
      span.style.setProperty("--spin", `${Math.round((Math.random() - 0.5) * 260)}deg`);
      span.style.animationDelay = `${(Math.random() * 1.1).toFixed(2)}s`;
      layer.appendChild(span);

      window.setTimeout(() => {
        span.remove();
      }, 6600);
    }
  }

  // Explosión local de corazones + frase romántica al pulsar un elemento
  function spawnHeartBurst(x, y, phrase) {
    if (prefersReducedMotion()) {
      if (phrase) showToast(phrase, 2400);
      return;
    }

    const safeX = Math.max(85, Math.min(window.innerWidth - 85, x));
    const safeY = Math.max(80, Math.min(window.innerHeight - 60, y));

    if (phrase) {
      const label = document.createElement("span");
      label.className = "burst-phrase";
      label.textContent = phrase;
      label.style.left = `${safeX}px`;
      label.style.top = `${safeY - 12}px`;
      label.style.setProperty("--burst-x", `${Math.round((Math.random() - 0.5) * 32)}px`);
      document.body.appendChild(label);
      window.setTimeout(() => label.remove(), 2200);
    }

    const sparks = ["♥", "✦", "♡", "✧", "♥"];
    sparks.forEach((glyph, idx) => {
      const el = document.createElement("span");
      el.className = "burst-spark";
      el.textContent = glyph;
      el.style.left = `${safeX + (idx - 2) * 14}px`;
      el.style.top = `${safeY}px`;
      el.style.color = idx % 2 === 0 ? "#f2d0d7" : "#e5c98b";
      el.style.setProperty("--burst-x", `${Math.round((idx - 2) * 26 + (Math.random() - 0.5) * 18)}px`);
      document.body.appendChild(el);
      window.setTimeout(() => el.remove(), 1600);
    });
  }

  // Efecto máquina de escribir elegante
  function runTypewriter(element, text, speedMs = 42) {
    if (!element) return;
    if (prefersReducedMotion()) {
      element.textContent = text;
      return;
    }

    element.textContent = "";
    const textNode = document.createTextNode("");
    const caret = document.createElement("span");
    caret.className = "typewriter-caret";
    caret.setAttribute("aria-hidden", "true");
    element.append(textNode, caret);

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      textNode.textContent = text.slice(0, index);
      if (index >= text.length) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          caret.style.opacity = "0";
          caret.style.animation = "none";
        }, 1600);
      }
    }, speedMs);
  }

  // Observador de animaciones al hacer scroll
  function initScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  // Modal helpers accesibles
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
    });
    document.body.classList.add("modal-open");
    const closeBtn = modal.querySelector(".modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    window.setTimeout(() => {
      modal.hidden = true;
      const anyOpen = document.querySelector(".modal-backdrop.is-open");
      if (!anyOpen) {
        document.body.classList.remove("modal-open");
      }
    }, 320);
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop.is-open").forEach((m) => closeModal(m.id));
  }

  window.NuestroUniversoEffects = {
    prefersReducedMotion,
    showToast,
    initAmbientCanvas,
    launchHeartRain,
    spawnHeartBurst,
    runTypewriter,
    initScrollReveals,
    openModal,
    closeModal,
    closeAllModals
  };
})();
