/**
 * ============================================================================
 * ESTADO CENTRALIZADO DEL VIAJE Y SISTEMA DE DESBLOQUEO
 * ============================================================================
 */

(function () {
  const listeners = new Set();

  const state = {
    started: false,
    exploredPhotos: new Set(),
    quizCompleted: false,
    quizScore: 0,
    flippedReasons: new Set(),
    openedLetters: new Set(),
    finaleUnlocked: false,
    finaleCelebrated: false,
    heartClickCount: 0,
    multiClickSecretUnlocked: false,
    hiddenStarDiscovered: false
  };

  function getRules() {
    const cfg = window.NUESTRO_UNIVERSO_DATA.config.unlockRules;
    const totalPhotos = window.NUESTRO_UNIVERSO_DATA.photos.length;
    const totalReasons = window.NUESTRO_UNIVERSO_DATA.reasons.length;
    const totalLetters = window.NUESTRO_UNIVERSO_DATA.letters.length;

    return {
      minPhotos: Math.min(cfg.minPhotosExplored, totalPhotos),
      requireQuiz: Boolean(cfg.requireQuizCompleted),
      minReasons: Math.min(cfg.minReasonsFlipped, totalReasons),
      minLetters: Math.min(cfg.minLettersOpened, totalLetters)
    };
  }

  function getMilestones() {
    const rules = getRules();
    return [
      {
        id: "photos",
        sectionId: "historia",
        label: `Explorar al menos ${rules.minPhotos} recuerdos de Nuestra Historia`,
        progress: `${Math.min(state.exploredPhotos.size, rules.minPhotos)}/${rules.minPhotos}`,
        done: state.exploredPhotos.size >= rules.minPhotos
      },
      {
        id: "quiz",
        sectionId: "cuestionario",
        label: "Completar el juego ¿Cuánto sabés de nosotros?",
        progress: state.quizCompleted ? "Listo" : "Pendiente",
        done: !rules.requireQuiz || state.quizCompleted
      },
      {
        id: "reasons",
        sectionId: "motivos",
        label: `Descubrir al menos ${rules.minReasons} cosas que amo de vos`,
        progress: `${Math.min(state.flippedReasons.size, rules.minReasons)}/${rules.minReasons}`,
        done: state.flippedReasons.size >= rules.minReasons
      },
      {
        id: "letters",
        sectionId: "cartas",
        label:
          rules.minLetters === 1
            ? "Abrir el sobre de Carta para vos"
            : `Abrir al menos ${rules.minLetters} sobres de Cartas para vos`,
        progress: `${Math.min(state.openedLetters.size, rules.minLetters)}/${rules.minLetters}`,
        done: state.openedLetters.size >= rules.minLetters
      }
    ];
  }

  function evaluateUnlock() {
    if (state.finaleUnlocked) return false;
    const milestones = getMilestones();
    const allComplete = milestones.every((m) => m.done);
    if (allComplete) {
      state.finaleUnlocked = true;
      return true;
    }
    return false;
  }

  function emit(changeType) {
    const justUnlockedFinale = evaluateUnlock();
    listeners.forEach((fn) => fn(state, { changeType, justUnlockedFinale }));
  }

  window.NuestroUniversoState = {
    getState() {
      return state;
    },
    getMilestones,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    startJourney() {
      state.started = true;
      emit("start");
    },
    markPhotoExplored(photoId) {
      if (!state.exploredPhotos.has(photoId)) {
        state.exploredPhotos.add(photoId);
        emit("photo");
      }
    },
    markQuizCompleted(score) {
      state.quizCompleted = true;
      state.quizScore = score;
      emit("quiz");
    },
    toggleReason(reasonId) {
      if (!state.flippedReasons.has(reasonId)) {
        state.flippedReasons.add(reasonId);
        emit("reason");
      }
    },
    markLetterOpened(letterId) {
      if (!state.openedLetters.has(letterId)) {
        state.openedLetters.add(letterId);
        emit("letter");
      }
    },
    markFinaleCelebrated() {
      state.finaleCelebrated = true;
    },
    incrementHeartClicks() {
      state.heartClickCount += 1;
      return state.heartClickCount;
    },
    markMultiClickSecret() {
      state.multiClickSecretUnlocked = true;
      emit("secret");
    },
    markHiddenStar() {
      state.hiddenStarDiscovered = true;
      emit("secret");
    }
  };
})();
