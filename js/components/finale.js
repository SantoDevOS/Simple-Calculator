/**
 * ============================================================================
 * PANTALLA 7: EL FINAL (SISTEMA DE DESBLOQUEO + DEDICATORIA + REINICIO)
 * ============================================================================
 */

(function () {
  function initFinale() {
    const cfg = window.NUESTRO_UNIVERSO_DATA.config;
    const finale = cfg.finale;
    const stateApi = window.NuestroUniversoState;
    const effects = window.NuestroUniversoEffects;

    const finaleSection = document.getElementById("final");
    const collageHost = document.getElementById("finale-collage-bg");
    const eyebrowEl = document.getElementById("finale-eyebrow");
    const titleEl = document.getElementById("finale-title");
    const lockedBox = document.getElementById("finale-locked");
    const unlockedBox = document.getElementById("finale-unlocked");

    let collageMounted = false;

    function buildCollageTile(item) {
      const tile = document.createElement("div");
      tile.className = `collage-tile collage-tile--${item.shape || "wide"}`;

      if (item.type === "video") {
        const video = document.createElement("video");
        video.src = item.src;
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.autoplay = true;
        video.playsInline = true;
        video.setAttribute("muted", "");
        video.setAttribute("loop", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("autoplay", "");
        video.preload = "metadata";
        video.style.objectPosition = item.position || "50% 50%";
        tile.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.style.objectPosition = item.position || "50% 50%";
        tile.appendChild(img);
      }

      return tile;
    }

    function mountCollageBackground() {
      if (collageMounted || !collageHost) return;
      const rows = window.NUESTRO_UNIVERSO_DATA.collageRows;
      if (!Array.isArray(rows) || !rows.length) return;

      collageMounted = true;
      const viewport = document.createElement("div");
      viewport.className = "finale-collage-viewport";

      rows.forEach((rowCfg) => {
        const rowEl = document.createElement("div");
        rowEl.className = "finale-collage-row";

        const track = document.createElement("div");
        track.className = "finale-collage-track";
        track.style.setProperty("--marquee-dur", `${rowCfg.durationSec || 66}s`);

        // Duplicamos los elementos una vez para lograr un deslizamiento infinito sin cortes
        const doubled = [...rowCfg.items, ...rowCfg.items];
        doubled.forEach((item) => {
          track.appendChild(buildCollageTile(item));
        });

        rowEl.appendChild(track);
        viewport.appendChild(rowEl);
      });

      const veil = document.createElement("div");
      veil.className = "finale-collage-veil";
      viewport.appendChild(veil);

      collageHost.appendChild(viewport);
      if (finaleSection) finaleSection.classList.add("is-collage-active");

      window.requestAnimationFrame(() => {
        collageHost.classList.add("is-active");
        collageHost.querySelectorAll("video").forEach((v) => {
          v.muted = true;
          v.play().catch(() => {});
        });
      });
    }

    const photoImg = document.getElementById("finale-photo-img");
    const photoCaption = document.getElementById("finale-photo-caption");
    const photoDate = document.getElementById("finale-photo-date");
    const dedicationEl = document.getElementById("finale-dedication");
    const closingQuoteEl = document.getElementById("finale-closing-quote");
    const signatureEl = document.getElementById("finale-signature");

    const bigHeartBtn = document.getElementById("finale-big-heart-btn");
    const surpriseBtn = document.getElementById("finale-surprise-btn");
    const surpriseReveal = document.getElementById("finale-surprise-reveal");
    const surpriseTitle = document.getElementById("finale-surprise-title");
    const surpriseBody = document.getElementById("finale-surprise-body");
    const replayBtn = document.getElementById("replay-journey-btn");
    const replayLabel = document.getElementById("replay-journey-label");

    if (eyebrowEl) eyebrowEl.textContent = finale.eyebrow;
    if (titleEl) titleEl.textContent = finale.title;

    if (photoImg) {
      photoImg.src = finale.photo.src;
      photoImg.alt = finale.photo.alt;
    }
    if (photoCaption) photoCaption.textContent = finale.photo.caption;
    if (photoDate) photoDate.textContent = finale.photo.dateLabel;

    if (dedicationEl) {
      dedicationEl.innerHTML = "";
      finale.dedicationParagraphs.forEach((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        dedicationEl.appendChild(p);
      });
    }

    if (closingQuoteEl) closingQuoteEl.textContent = `“${finale.closingPhrase}”`;
    if (signatureEl) signatureEl.textContent = cfg.senderSignature;
    if (surpriseTitle) surpriseTitle.textContent = finale.finalSurpriseTitle;
    if (surpriseBody) surpriseBody.textContent = finale.finalSurpriseBody;
    if (replayLabel) replayLabel.textContent = finale.replayLabel;

    function renderLockState() {
      const state = stateApi.getState();
      if (state.finaleUnlocked) {
        if (lockedBox) lockedBox.hidden = true;
        if (unlockedBox) unlockedBox.classList.add("is-open");
        mountCollageBackground();
        return;
      }

      if (!lockedBox) return;
      lockedBox.hidden = false;
      const milestones = stateApi.getMilestones();
      const remaining = milestones.filter((m) => !m.done).length;

      lockedBox.innerHTML = `
        <div class="finale-lock-crest" aria-hidden="true">✦</div>
        <h3 style="font-family: var(--font-serif); font-size: clamp(1.6rem, 3.5vw, 2.15rem); margin: 0 0 0.65rem; color: var(--ivory);">
          El capítulo final te espera al completar el recorrido
        </h3>
        <p style="margin: 0 auto; max-width: 520px; color: var(--text-on-dark-muted);">
          Te ${remaining === 1 ? "falta solo 1 paso" : `faltan ${remaining} pasos`} para desbloquear la dedicatoria final y nuestra foto especial.
        </p>
        <ul class="milestone-list">
          ${milestones
            .map(
              (m) => `
            <li class="milestone-item ${m.done ? "is-complete" : ""}">
              <span class="milestone-info">
                <span class="milestone-check" aria-hidden="true">${m.done ? "✓" : "♡"}</span>
                <span>${m.label}</span>
              </span>
              ${
                m.done
                  ? `<span style="font-size: 0.78rem; color: var(--gold-300); letter-spacing: 0.08em;">${m.progress}</span>`
                  : `<button type="button" class="milestone-go-btn" data-scroll-to="${m.sectionId}">Ir (${m.progress}) →</button>`
              }
            </li>
          `
            )
            .join("")}
        </ul>
      `;

      lockedBox.querySelectorAll("[data-scroll-to]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = document.getElementById(btn.dataset.scrollTo);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }

    // Reaccionar a cada cambio del progreso
    stateApi.subscribe((state, meta) => {
      renderLockState();
      if (meta && meta.justUnlockedFinale && !state.finaleCelebrated) {
        stateApi.markFinaleCelebrated();
        effects.launchHeartRain(44);
        effects.showToast("¡Desbloqueaste El Final! Deslizá hasta el último capítulo ♥", 4800);
      }
    });

    // Gran corazón interactivo al final
    if (bigHeartBtn) {
      bigHeartBtn.addEventListener("click", (ev) => {
        const phrases = window.NUESTRO_UNIVERSO_DATA.secrets.heartBurstPhrases;
        const phrase = phrases[Math.floor(Math.random() * phrases.length)];
        const rect = bigHeartBtn.getBoundingClientRect();
        effects.spawnHeartBurst(
          ev.clientX || rect.left + rect.width / 2,
          ev.clientY || rect.top + rect.height / 2,
          phrase
        );
        effects.launchHeartRain(18);
      });
    }

    // Mensaje sorpresa al llegar al final
    if (surpriseBtn && surpriseReveal) {
      surpriseBtn.addEventListener("click", () => {
        const willOpen = !surpriseReveal.classList.contains("is-open");
        surpriseReveal.classList.toggle("is-open", willOpen);
        surpriseBtn.setAttribute("aria-expanded", String(willOpen));
        if (willOpen) {
          effects.launchHeartRain(20);
        }
      });
    }

    // Volver a vivir nuestro viaje
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        const veil = document.getElementById("transition-veil");
        if (veil) veil.classList.add("is-active");
        window.setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          window.setTimeout(() => {
            if (veil) veil.classList.remove("is-active");
            effects.showToast("Cada vez que quieras volver, este universo es tuyo ♥", 3600);
          }, 420);
        }, 320);
      });
    }

    renderLockState();
  }

  window.NuestroUniversoFinale = {
    init: initFinale
  };
})();
