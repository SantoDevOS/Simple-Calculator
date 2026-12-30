/**
 * ============================================================================
 * PUNTO DE ENTRADA PRINCIPAL DE NUESTRO UNIVERSO
 * ============================================================================
 */

(function () {
  function initNavigationAndModals() {
    const cfg = window.NUESTRO_UNIVERSO_DATA.config;
    const effects = window.NuestroUniversoEffects;
    const stateApi = window.NuestroUniversoState;

    if (cfg.pageTitle) {
      document.title = cfg.pageTitle;
    }

    const navBrand = document.getElementById("nav-brand");
    if (navBrand && cfg.anniversaryLabel) {
      navBrand.textContent = cfg.anniversaryLabel;
    }

    // Navegación suave por puntos de capítulo
    const navDots = document.querySelectorAll(".nav-dot-btn");
    navDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const target = document.getElementById(dot.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Scroll spy para resaltar el capítulo activo
    const sections = ["historia", "cuestionario", "motivos", "cartas", "tiempo", "final"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              navDots.forEach((dot) => {
                dot.classList.toggle("is-active", dot.dataset.target === activeId);
              });
            }
          });
        },
        { threshold: 0.35 }
      );

      sections.forEach((sec) => spy.observe(sec));
    }

    // Marcar puntos completados en la constelación superior
    stateApi.subscribe(() => {
      const milestones = stateApi.getMilestones();
      milestones.forEach((m) => {
        const dot = document.querySelector(`.nav-dot-btn[data-target="${m.sectionId}"]`);
        if (dot) dot.classList.toggle("is-done", m.done);
      });
      const finalDot = document.querySelector('.nav-dot-btn[data-target="final"]');
      if (finalDot) {
        finalDot.classList.toggle("is-done", stateApi.getState().finaleUnlocked);
      }
    });

    // Cierre accesible de todos los modales (botón X, clic fuera y tecla Escape)
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        effects.closeModal(btn.dataset.closeModal);
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (ev) => {
        if (ev.target === backdrop) {
          effects.closeModal(backdrop.id);
        }
      });
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        effects.closeAllModals();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.NuestroUniversoEffects.initAmbientCanvas();
    window.NuestroUniversoAudio.init();
    window.NuestroUniversoWelcome.init();
    window.NuestroUniversoGallery.init();
    window.NuestroUniversoQuiz.init();
    window.NuestroUniversoReasons.init();
    window.NuestroUniversoLetters.init();
    window.NuestroUniversoCounter.init();
    window.NuestroUniversoFinale.init();
    window.NuestroUniversoSecrets.init();
    initNavigationAndModals();

    // Activar animaciones de entrada tras renderizar componentes dinámicos
    window.NuestroUniversoEffects.initScrollReveals();
  });
})();
