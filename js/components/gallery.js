/**
 * ============================================================================
 * PANTALLA 2: NUESTRA HISTORIA (GALERÍA POLAROID 3D — FOTOS Y VIDEOS + LIGHTBOX)
 * ============================================================================
 */

(function () {
  let currentLightboxIndex = 0;

  function initGallery() {
    const photos = window.NUESTRO_UNIVERSO_DATA.photos;
    const stateApi = window.NuestroUniversoState;
    const effects = window.NuestroUniversoEffects;

    const grid = document.getElementById("polaroid-grid");
    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxVideo = document.getElementById("lightbox-video");
    const lightboxDate = document.getElementById("lightbox-date");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxNote = document.getElementById("lightbox-note");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (!grid || !Array.isArray(photos)) return;

    function stopLightboxVideo() {
      if (!lightboxVideo) return;
      lightboxVideo.pause();
      lightboxVideo.removeAttribute("src");
      lightboxVideo.load();
    }

    function renderLightbox(index) {
      const safeIndex = (index + photos.length) % photos.length;
      currentLightboxIndex = safeIndex;
      const item = photos[safeIndex];
      const isVideo = item.type === "video";

      if (isVideo && lightboxVideo && lightboxImg) {
        lightboxImg.hidden = true;
        lightboxImg.style.display = "none";
        lightboxVideo.hidden = false;
        lightboxVideo.style.display = "block";
        lightboxVideo.src = item.src;
        lightboxVideo.load();
        lightboxVideo.currentTime = 0;
        lightboxVideo.play().catch(() => {});
      } else if (lightboxImg) {
        stopLightboxVideo();
        if (lightboxVideo) {
          lightboxVideo.hidden = true;
          lightboxVideo.style.display = "none";
        }
        lightboxImg.hidden = false;
        lightboxImg.style.display = "block";
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
      }

      if (lightboxDate) lightboxDate.textContent = item.date;
      if (lightboxTitle) lightboxTitle.textContent = item.title;
      if (lightboxCaption) lightboxCaption.textContent = item.caption;
      if (lightboxNote) lightboxNote.textContent = `“${item.backNote}”`;
      if (lightboxCounter) lightboxCounter.textContent = `${safeIndex + 1} / ${photos.length}`;

      stateApi.markPhotoExplored(item.id);
    }

    function openLightboxAt(index) {
      renderLightbox(index);
      effects.openModal("lightbox-modal");
    }

    // Pausar video únicamente cuando el lightbox se cierra de verdad (hidden === true)
    if (lightboxModal) {
      const observer = new MutationObserver(() => {
        if (lightboxModal.hidden) {
          stopLightboxVideo();
        }
      });
      observer.observe(lightboxModal, { attributes: true, attributeFilter: ["hidden"] });
    }

    const fragment = document.createDocumentFragment();

    photos.forEach((photo, index) => {
      const isVideo = photo.type === "video";
      const slot = document.createElement("article");
      slot.className = "polaroid-slot reveal";
      slot.style.setProperty("--polaroid-rot", `${photo.rotation}deg`);
      slot.style.setProperty("--reveal-delay", `${(index % 3) * 85}ms`);

      const card = document.createElement("div");
      card.className = "polaroid-card";

      const mediaStyle = [
        `object-position: ${photo.objectPosition || (isVideo ? "50% 50%" : "50% 30%")}`,
        photo.previewScale ? `--media-scale: ${photo.previewScale}` : "",
        photo.previewOrigin ? `transform-origin: ${photo.previewOrigin}` : ""
      ]
        .filter(Boolean)
        .join("; ");

      const mediaMarkup = isVideo
        ? `<video src="${photo.src}" muted loop playsinline autoplay preload="metadata" style="${mediaStyle}"></video>`
        : `<img src="${photo.src}" alt="${photo.title}" style="${mediaStyle}" loading="lazy" />`;

      // Frente de la Polaroid
      const front = document.createElement("div");
      front.className = "polaroid-face polaroid-face--front";
      front.innerHTML = `
        <span class="polaroid-tape" aria-hidden="true"></span>
        <div class="polaroid-photo-wrap" role="button" tabindex="0" aria-label="Ver ampliado: ${photo.title}">
          ${mediaMarkup}
          <span class="polaroid-zoom-pill">Ampliar ↗</span>
        </div>
        <div class="polaroid-meta">
          <div>
            <p class="polaroid-date">${photo.date}</p>
            <h3 class="polaroid-title">${photo.title}</h3>
            <p class="polaroid-caption">${photo.caption}</p>
          </div>
          <div class="polaroid-actions">
            <button type="button" class="polaroid-link-btn js-flip-photo" aria-label="Girar recuerdo para leer nota trasera">
              <span>Leer dorso</span>
              <span aria-hidden="true">↻</span>
            </button>
            <button type="button" class="polaroid-link-btn js-open-lightbox">
              <span>Ver grande</span>
              <span aria-hidden="true">✦</span>
            </button>
          </div>
        </div>
      `;

      // Dorso de la Polaroid con nota manuscrita
      const back = document.createElement("div");
      back.className = "polaroid-face polaroid-face--back";
      back.innerHTML = `
        <div>
          <p class="polaroid-back-badge">Nota al dorso · ${photo.date}</p>
        </div>
        <p class="polaroid-back-note">“${photo.backNote}”</p>
        <div class="polaroid-back-footer">
          <button type="button" class="btn btn--ghost-light js-unflip-photo">Volver al recuerdo ↺</button>
        </div>
      `;

      card.append(front, back);
      slot.appendChild(card);

      // Interacciones de la tarjeta
      const photoWrap = front.querySelector(".polaroid-photo-wrap");
      const openBtn = front.querySelector(".js-open-lightbox");
      const flipBtn = front.querySelector(".js-flip-photo");
      const unflipBtn = back.querySelector(".js-unflip-photo");

      photoWrap.addEventListener("click", () => openLightboxAt(index));
      photoWrap.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openLightboxAt(index);
        }
      });

      openBtn.addEventListener("click", () => openLightboxAt(index));

      flipBtn.addEventListener("click", () => {
        card.classList.add("is-flipped");
        stateApi.markPhotoExplored(photo.id);
      });

      unflipBtn.addEventListener("click", () => {
        card.classList.remove("is-flipped");
      });

      // Inclinación 3D sutil en escritorio al mover el mouse
      if (window.matchMedia("(pointer: fine)").matches && !effects.prefersReducedMotion()) {
        slot.addEventListener("pointermove", (ev) => {
          if (card.classList.contains("is-flipped")) return;
          const rect = slot.getBoundingClientRect();
          const xRatio = (ev.clientX - rect.left) / rect.width - 0.5;
          const yRatio = (ev.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `rotateY(${(xRatio * 10).toFixed(2)}deg) rotateX(${(-yRatio * 9).toFixed(2)}deg)`;
        });

        slot.addEventListener("pointerleave", () => {
          if (!card.classList.contains("is-flipped")) {
            card.style.transform = "";
          }
        });
      }

      fragment.appendChild(slot);
    });

    grid.appendChild(fragment);

    if (prevBtn) {
      prevBtn.addEventListener("click", () => renderLightbox(currentLightboxIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => renderLightbox(currentLightboxIndex + 1));
    }

    // Navegación por teclado dentro del lightbox
    document.addEventListener("keydown", (ev) => {
      const modal = document.getElementById("lightbox-modal");
      if (!modal || modal.hidden) return;
      if (ev.key === "ArrowLeft") renderLightbox(currentLightboxIndex - 1);
      if (ev.key === "ArrowRight") renderLightbox(currentLightboxIndex + 1);
    });
  }

  window.NuestroUniversoGallery = {
    init: initGallery
  };
})();
