/**
 * ============================================================================
 * PANTALLA 6: EL TIEMPO QUE LLEVAMOS JUNTOS (CONTADOR EN TIEMPO REAL)
 * ============================================================================
 */

(function () {
  function initCounter() {
    const cfg = window.NUESTRO_UNIVERSO_DATA.config;

    const eyebrowEl = document.getElementById("counter-eyebrow");
    const titleEl = document.getElementById("counter-title");
    const quoteEl = document.getElementById("counter-quote");
    const footnoteEl = document.getElementById("counter-footnote");

    const daysEl = document.getElementById("counter-days");
    const hoursEl = document.getElementById("counter-hours");
    const minutesEl = document.getElementById("counter-minutes");
    const secondsEl = document.getElementById("counter-seconds");

    if (eyebrowEl) eyebrowEl.textContent = cfg.counter.eyebrow;
    if (titleEl) titleEl.textContent = cfg.counter.title;
    if (quoteEl) quoteEl.textContent = `“${cfg.counter.quote}”`;
    if (footnoteEl) footnoteEl.textContent = cfg.counter.footnote;

    const startTime = new Date(cfg.relationshipStartDate).getTime();
    if (Number.isNaN(startTime)) return;

    const prevValues = { days: null, hours: null, minutes: null, seconds: null };

    function setAnimatedValue(el, key, valueText) {
      if (!el || prevValues[key] === valueText) return;
      prevValues[key] = valueText;
      el.textContent = valueText;
      el.classList.remove("is-ticking");
      // Force reflow so the subtle tick animation replays smoothly
      void el.offsetWidth;
      el.classList.add("is-ticking");
    }

    function pad(n) {
      return String(n).padStart(2, "0");
    }

    function updateCounter() {
      const now = Date.now();
      const diffMs = Math.max(0, now - startTime);
      const totalSeconds = Math.floor(diffMs / 1000);

      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setAnimatedValue(daysEl, "days", String(days));
      setAnimatedValue(hoursEl, "hours", pad(hours));
      setAnimatedValue(minutesEl, "minutes", pad(minutes));
      setAnimatedValue(secondsEl, "seconds", pad(seconds));
    }

    updateCounter();
    window.setInterval(updateCounter, 1000);
  }

  window.NuestroUniversoCounter = {
    init: initCounter
  };
})();
