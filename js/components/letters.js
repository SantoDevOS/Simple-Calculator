/**
 * ============================================================================
 * PANTALLA 5: CARTAS PARA VOS (SOBRES CON APERTURA 3D Y PAPEL DESPLEGABLE)
 * ============================================================================
 */

(function () {
  function initLetters() {
    const letters = window.NUESTRO_UNIVERSO_DATA.letters;
    const stateApi = window.NuestroUniversoState;
    const effects = window.NuestroUniversoEffects;

    const grid = document.getElementById("envelopes-grid");
    const kickerEl = document.getElementById("letter-modal-kicker");
    const headingEl = document.getElementById("letter-modal-heading");
    const salutationEl = document.getElementById("letter-modal-salutation");
    const bodyEl = document.getElementById("letter-modal-body");
    const closingEl = document.getElementById("letter-modal-closing");
    const signatureEl = document.getElementById("letter-modal-signature");

    if (!grid || !Array.isArray(letters)) return;

    function openLetterModal(letter) {
      if (kickerEl) kickerEl.textContent = `${letter.subtitle} · ${letter.dateNote}`;
      if (headingEl) headingEl.textContent = letter.envelopeTitle;
      if (salutationEl) salutationEl.textContent = letter.salutation;

      if (bodyEl) {
        bodyEl.innerHTML = "";
        letter.paragraphs.forEach((paragraph) => {
          const p = document.createElement("p");
          p.textContent = paragraph;
          bodyEl.appendChild(p);
        });
      }

      if (closingEl) {
        closingEl.textContent = letter.closing || "";
        closingEl.hidden = !letter.closing;
      }
      if (signatureEl) signatureEl.textContent = letter.signature;

      stateApi.markLetterOpened(letter.id);
      effects.openModal("letter-modal");
    }

    const fragment = document.createDocumentFragment();

    letters.forEach((letter, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "envelope-card reveal";
      btn.style.setProperty("--reveal-delay", `${idx * 110}ms`);
      btn.setAttribute("aria-label", `Abrir carta: ${letter.envelopeTitle}`);

      btn.innerHTML = `
        <div class="envelope-body" aria-hidden="true">
          <div class="envelope-letter-peek">
            <span>${letter.salutation}</span>
          </div>
          <div class="envelope-pocket"></div>
          <div class="envelope-flap"></div>
          <div class="wax-seal">${letter.sealSymbol}</div>
        </div>
        <div class="envelope-meta">
          <h3 class="envelope-title">${letter.envelopeTitle}</h3>
          <span class="envelope-status js-envelope-status">Tocar para abrir el sobre</span>
        </div>
      `;

      const statusEl = btn.querySelector(".js-envelope-status");

      btn.addEventListener("click", () => {
        btn.classList.add("is-opening");
        const delay = effects.prefersReducedMotion() ? 20 : 420;
        window.setTimeout(() => {
          btn.classList.remove("is-opening");
          btn.classList.add("is-read");
          if (statusEl) statusEl.textContent = "Sobre abierto · Volver a leer";
          openLetterModal(letter);
        }, delay);
      });

      fragment.appendChild(btn);
    });

    grid.appendChild(fragment);
  }

  window.NuestroUniversoLetters = {
    init: initLetters
  };
})();
