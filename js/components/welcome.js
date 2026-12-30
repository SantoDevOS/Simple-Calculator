/**
 * ============================================================================
 * PANTALLA 1: BIENVENIDA Y TRANSICIÓN ANIMADA AL VIAJE
 * ============================================================================
 */

(function () {
  function initWelcome() {
    const cfg = window.NUESTRO_UNIVERSO_DATA.config;
    const effects = window.NuestroUniversoEffects;
    const stateApi = window.NuestroUniversoState;

    const eyebrowEl = document.getElementById("welcome-eyebrow");
    const headlineEl = document.getElementById("welcome-headline");
    const subtitleEl = document.getElementById("welcome-subtitle");
    const ctaBtn = document.getElementById("start-journey-btn");
    const ctaLabel = document.getElementById("start-journey-label");
    const floatingLayer = document.getElementById("welcome-floating-hearts");

    if (eyebrowEl) eyebrowEl.textContent = cfg.welcome.eyebrow;
    if (headlineEl) headlineEl.textContent = cfg.welcome.headline;
    if (ctaLabel) ctaLabel.textContent = cfg.welcome.ctaLabel;

    // Efecto de escritura suave para el subtítulo
    window.setTimeout(() => {
      effects.runTypewriter(subtitleEl, cfg.welcome.subtitle, 38);
    }, 450);

    // Pequeños corazones flotantes en el fondo de bienvenida (visibles desde el primer instante)
    if (floatingLayer && !effects.prefersReducedMotion()) {
      const heartCount = window.innerWidth < 640 ? 18 : 28;
      for (let i = 0; i < heartCount; i += 1) {
        const glyph = document.createElement("span");
        glyph.className = "welcome-heart-glyph";
        glyph.textContent = i % 3 === 0 ? "♡" : "♥";
        glyph.style.left = `${Math.random() * 94 + 3}%`;
        glyph.style.fontSize = `${Math.random() * 13 + 13}px`;
        const dur = Math.random() * 8 + 9;
        glyph.style.setProperty("--dur", `${dur.toFixed(1)}s`);
        glyph.style.setProperty("--delay", `-${(Math.random() * dur).toFixed(1)}s`);
        glyph.style.setProperty("--drift-x", `${Math.round((Math.random() - 0.5) * 90)}px`);
        glyph.style.setProperty("--spin", `${Math.round((Math.random() - 0.5) * 45)}deg`);
        floatingLayer.appendChild(glyph);
      }
    }

    if (ctaBtn) {
      ctaBtn.addEventListener("click", () => {
        const veil = document.getElementById("transition-veil");
        const main = document.getElementById("journey-main");
        const nav = document.getElementById("floating-nav");
        const hiddenStar = document.getElementById("hidden-star-btn");
        const firstSection = document.getElementById("historia");

        if (veil) veil.classList.add("is-active");

        window.setTimeout(() => {
          document.body.classList.remove("journey-locked");
          if (main) main.classList.add("is-started");
          if (nav) nav.classList.add("is-visible");
          if (hiddenStar) hiddenStar.classList.add("is-visible");
          stateApi.startJourney();

          if (firstSection) {
            firstSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }

          window.setTimeout(() => {
            if (veil) veil.classList.remove("is-active");
          }, 360);
        }, 380);
      });
    }
  }

  window.NuestroUniversoWelcome = {
    init: initWelcome
  };
})();
