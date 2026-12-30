/**
 * ============================================================================
 * CONTROLADOR DE MÚSICA DE FONDO (AUTOPLAY + FALLBACK EN PRIMERA INTERACCIÓN)
 * ============================================================================
 * - Intenta reproducir automáticamente `config.audio.customSrc` al cargar.
 * - Si el navegador bloquea el autoplay antes del primer clic/toque, inicia
 *   suavemente en la primera interacción de la usuaria (salvo que pause).
 * - Conserva el botón de música en la barra superior derecha para pausar/reanudar.
 */

(function () {
  let isPlaying = false;
  let userPaused = false;
  let customAudio = null;

  function initAudioController() {
    const cfg = window.NUESTRO_UNIVERSO_DATA.config.audio;
    const navBtn = document.getElementById("music-toggle-btn");
    const navLabel = document.getElementById("music-toggle-label");

    if (!navBtn) return;
    if (!cfg || !cfg.enabled || !cfg.customSrc) {
      navBtn.hidden = true;
      return;
    }

    customAudio = new Audio(cfg.customSrc);
    customAudio.loop = true;
    customAudio.volume = 0.5;
    customAudio.preload = "auto";

    function updateUi() {
      navBtn.classList.toggle("is-playing", isPlaying);
      navBtn.setAttribute("aria-pressed", String(isPlaying));
      navBtn.setAttribute(
        "aria-label",
        isPlaying ? "Pausar música de fondo" : "Reproducir música de fondo"
      );
      if (navLabel) {
        navLabel.textContent = isPlaying ? "Sonando" : "Música";
      }
    }

    function removeUnlockListeners() {
      document.removeEventListener("pointerdown", handleFirstInteraction, true);
      document.removeEventListener("keydown", handleFirstInteraction, true);
    }

    function tryStartPlayback() {
      if (!customAudio || isPlaying || userPaused) return;
      customAudio
        .play()
        .then(() => {
          isPlaying = true;
          updateUi();
          removeUnlockListeners();
        })
        .catch(() => {
          // El navegador requiere una primera interacción del usuario
          isPlaying = false;
          updateUi();
        });
    }

    function handleFirstInteraction(ev) {
      if (userPaused || isPlaying) {
        removeUnlockListeners();
        return;
      }
      // Si tocó directamente el botón de música, dejamos que su handler maneje el toggle
      if (ev.target && ev.target.closest && ev.target.closest("#music-toggle-btn")) {
        return;
      }
      tryStartPlayback();
    }

    navBtn.addEventListener("click", () => {
      if (isPlaying) {
        userPaused = true;
        isPlaying = false;
        customAudio.pause();
        removeUnlockListeners();
        updateUi();
      } else {
        userPaused = false;
        tryStartPlayback();
      }
    });

    // Intento inmediato de reproducción automática + respaldo en la primera interacción
    updateUi();
    tryStartPlayback();
    document.addEventListener("pointerdown", handleFirstInteraction, true);
    document.addEventListener("keydown", handleFirstInteraction, true);
  }

  window.NuestroUniversoAudio = {
    init: initAudioController
  };
})();
