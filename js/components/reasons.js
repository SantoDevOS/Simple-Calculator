/**
 * ============================================================================
 * PANTALLA 4: PEQUEÑAS COSAS QUE AMO DE VOS (TARJETAS 3D FLIP)
 * ============================================================================
 */

(function () {
  function initReasons() {
    const reasons = window.NUESTRO_UNIVERSO_DATA.reasons;
    const stateApi = window.NuestroUniversoState;
    const effects = window.NuestroUniversoEffects;
    const grid = document.getElementById("reasons-grid");
    const progressEl = document.getElementById("reasons-progress");

    if (!grid || !Array.isArray(reasons)) return;

    let celebratedAll = false;

    function updateProgress() {
      const count = stateApi.getState().flippedReasons.size;
      if (!progressEl) return;
      if (count === 0) {
        progressEl.textContent = `0 de ${reasons.length} motivos descubiertos — tocá una tarjeta para revelarlo`;
      } else if (count < reasons.length) {
        progressEl.textContent = `${count} de ${reasons.length} motivos descubiertos`;
      } else {
        progressEl.textContent = `¡Descubriste los ${reasons.length} motivos! (Y todavía me quedan muchísimos más)`;
        if (!celebratedAll) {
          celebratedAll = true;
          effects.launchHeartRain(22);
        }
      }
    }

    const fragment = document.createDocumentFragment();

    reasons.forEach((reason, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "reason-card reveal";
      card.style.setProperty("--reveal-delay", `${index * 70}ms`);
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("aria-label", `Tarjeta ${reason.number}: ${reason.frontLabel}. Tocar para descubrir motivo.`);

      card.innerHTML = `
        <span class="reason-face reason-face--front">
          <span class="reason-number">${reason.number}</span>
          <span class="reason-front-center">
            <span class="reason-front-ornament" aria-hidden="true">♡</span>
            <span class="reason-front-label">${reason.frontLabel}</span>
          </span>
          <span class="reason-tap-hint">Tocar para revelar</span>
        </span>
        <span class="reason-face reason-face--back">
          <span>
            <span class="reason-back-title" style="display:block;">${reason.title}</span>
            <span class="reason-back-detail" style="display:block;">${reason.detail}</span>
          </span>
          <span class="reason-back-heart" aria-hidden="true">♥</span>
        </span>
      `;

      card.addEventListener("click", () => {
        const isFlipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(isFlipped));
        if (isFlipped) {
          stateApi.toggleReason(reason.id);
          updateProgress();
        }
      });

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
    updateProgress();
  }

  window.NuestroUniversoReasons = {
    init: initReasons
  };
})();
