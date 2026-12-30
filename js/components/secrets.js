/**
 * ============================================================================
 * DETALLES ESPECIALES Y SORPRESAS OCULTAS
 * ============================================================================
 * 1. Corazón interactivo en la barra superior: cada clic lanza una frase y
 *    destellos; al pulsarlo N veces (5 por defecto) revela un mensaje secreto.
 * 2. Estrella dorada sutil escondida en la esquina inferior derecha: al
 *    encontrarla y tocarla abre la nota secreta "Estrella 13".
 */

(function () {
  function initSecrets() {
    const secretsData = window.NUESTRO_UNIVERSO_DATA.secrets;
    const stateApi = window.NuestroUniversoState;
    const effects = window.NuestroUniversoEffects;

    const heartBtn = document.getElementById("heart-widget-btn");
    const hiddenStarBtn = document.getElementById("hidden-star-btn");

    const modalEyebrow = document.getElementById("secret-modal-eyebrow");
    const modalTitle = document.getElementById("secret-modal-title");
    const modalPhotoWrap = document.getElementById("secret-modal-photo-wrap");
    const modalImg = document.getElementById("secret-modal-img");
    const modalBody = document.getElementById("secret-modal-body");
    const modalFootnote = document.getElementById("secret-modal-footnote");

    function openSecretModal(payload) {
      if (modalEyebrow) modalEyebrow.textContent = payload.eyebrow;
      if (modalTitle) modalTitle.textContent = payload.title;
      if (modalPhotoWrap && modalImg) {
        if (payload.photoSrc) {
          modalImg.src = payload.photoSrc;
          modalImg.alt = payload.photoAlt || payload.title;
          modalPhotoWrap.hidden = false;
        } else {
          modalPhotoWrap.hidden = true;
        }
      }
      if (modalBody) modalBody.textContent = payload.body;
      if (modalFootnote) modalFootnote.textContent = payload.footnote;
      effects.openModal("secret-modal");
    }

    if (heartBtn) {
      heartBtn.addEventListener("click", (ev) => {
        const clicks = stateApi.incrementHeartClicks();
        heartBtn.classList.remove("is-beating");
        void heartBtn.offsetWidth;
        heartBtn.classList.add("is-beating");

        const phrases = secretsData.heartBurstPhrases;
        const phrase = phrases[(clicks - 1) % phrases.length];
        const rect = heartBtn.getBoundingClientRect();
        effects.spawnHeartBurst(
          ev.clientX || rect.left + rect.width / 2,
          (ev.clientY || rect.bottom) + 28,
          phrase
        );

        if (clicks === secretsData.multiClickTarget) {
          stateApi.markMultiClickSecret();
          effects.launchHeartRain(26);
          window.setTimeout(() => {
            openSecretModal(secretsData.multiClickSecret);
          }, 420);
        }
      });
    }

    if (hiddenStarBtn) {
      hiddenStarBtn.addEventListener("click", () => {
        stateApi.markHiddenStar();
        effects.launchHeartRain(24);
        openSecretModal(secretsData.hiddenStarSecret);
      });
    }
  }

  window.NuestroUniversoSecrets = {
    init: initSecrets
  };
})();
