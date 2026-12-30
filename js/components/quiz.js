/**
 * ============================================================================
 * PANTALLA 3: ¿CUÁNTO SABÉS DE NOSOTROS? (CUESTIONARIO + SORPRESA)
 * ============================================================================
 */

(function () {
  function initQuiz() {
    const quizData = window.NUESTRO_UNIVERSO_DATA.quiz;
    const stateApi = window.NuestroUniversoState;
    const effects = window.NuestroUniversoEffects;
    const container = document.getElementById("quiz-container");

    if (!container || !quizData || !Array.isArray(quizData.questions)) return;

    const questions = quizData.questions;
    const letters = ["A", "B", "C", "D"];
    let currentIndex = 0;
    let score = 0;
    let answeredCurrent = false;

    function renderQuestion() {
      const q = questions[currentIndex];
      answeredCurrent = false;
      const percent = Math.round((currentIndex / questions.length) * 100);

      container.innerHTML = `
        <div class="quiz-progress-row">
          <span>Pregunta ${currentIndex + 1} de ${questions.length}</span>
          <span>${percent}% recorrido</span>
        </div>
        <div class="quiz-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="${currentIndex}">
          <div class="quiz-progress-fill" style="width: ${percent}%"></div>
        </div>
        <h3 class="quiz-question">${q.question}</h3>
        <div class="quiz-options" id="quiz-options"></div>
        <div class="quiz-feedback" id="quiz-feedback"></div>
      `;

      const optionsWrap = container.querySelector("#quiz-options");
      const feedbackEl = container.querySelector("#quiz-feedback");

      q.options.forEach((optionText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option-btn";
        btn.innerHTML = `
          <span class="quiz-option-letter" aria-hidden="true">${letters[idx] || idx + 1}</span>
          <span>${optionText}</span>
        `;

        btn.addEventListener("click", () => {
          if (answeredCurrent) return;
          answeredCurrent = true;

          const isCorrect = q.correctIndex === -1 || idx === q.correctIndex;
          const allButtons = optionsWrap.querySelectorAll(".quiz-option-btn");

          allButtons.forEach((otherBtn, otherIdx) => {
            otherBtn.disabled = true;
            if (!isCorrect && otherIdx === q.correctIndex) {
              otherBtn.classList.add("is-hint-correct");
            }
          });

          if (isCorrect) {
            score += 1;
            btn.classList.add("is-correct");
            const rect = btn.getBoundingClientRect();
            effects.spawnHeartBurst(rect.left + rect.width / 2, rect.top, null);
          } else {
            btn.classList.add("is-wrong");
          }

          const isLast = currentIndex === questions.length - 1;
          feedbackEl.className = `quiz-feedback is-visible ${
            isCorrect ? "quiz-feedback--correct" : "quiz-feedback--wrong"
          }`;
          feedbackEl.innerHTML = `
            <p style="margin: 0; line-height: 1.65;">${isCorrect ? q.correctFeedback : q.wrongFeedback}</p>
            <div class="quiz-feedback-footer">
              <button type="button" class="btn btn--primary" id="quiz-next-btn">
                <span>${isLast ? "Desbloquear mi sorpresa" : "Siguiente pregunta"}</span>
                <span aria-hidden="true">${isLast ? "✦" : "→"}</span>
              </button>
            </div>
          `;

          // Actualizar barra de progreso suavemente
          const nextPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
          const fill = container.querySelector(".quiz-progress-fill");
          if (fill) fill.style.width = `${nextPercent}%`;

          const nextBtn = feedbackEl.querySelector("#quiz-next-btn");
          if (nextBtn) {
            nextBtn.addEventListener("click", () => {
              if (isLast) {
                renderReward();
              } else {
                currentIndex += 1;
                renderQuestion();
              }
            });
          }
        });

        optionsWrap.appendChild(btn);
      });
    }

    function renderReward() {
      const reward = quizData.reward;
      stateApi.markQuizCompleted(score);
      effects.launchHeartRain(36);
      effects.showToast("¡Sorpresa desbloqueada! Lluvia de corazones para vos ♥", 3800);

      container.innerHTML = `
        <div class="quiz-reward">
          <div class="quiz-progress-track" aria-hidden="true">
            <div class="quiz-progress-fill" style="width: 100%"></div>
          </div>
          <span class="quiz-reward-badge">${reward.badge} · ${score}/${questions.length}</span>
          <h3 class="quiz-question" style="margin-bottom: 0.75rem;">${reward.title}</h3>
          <div class="quiz-reward-photo">
            <img src="${reward.photoSrc}" alt="${reward.photoAlt}" />
          </div>
          <p style="color: var(--text-on-dark-muted); max-width: 560px; margin: 0 auto; line-height: 1.8;">
            ${reward.message}
          </p>
          <p class="quiz-reward-signature">${reward.signature}</p>
          <button type="button" class="btn btn--ghost-dark" id="quiz-replay-btn">
            <span>Jugar de nuevo</span>
            <span aria-hidden="true">↺</span>
          </button>
        </div>
      `;

      const replayBtn = container.querySelector("#quiz-replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", () => {
          currentIndex = 0;
          score = 0;
          renderQuestion();
        });
      }
    }

    renderQuestion();
  }

  window.NuestroUniversoQuiz = {
    init: initQuiz
  };
})();
