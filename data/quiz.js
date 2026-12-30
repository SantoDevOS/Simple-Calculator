/**
 * ============================================================================
 * CUESTIONARIO: ¿CUÁNTO SABÉS DE NOSOTROS? (PANTALLA 3)
 * ============================================================================
 * Podés editar preguntas, opciones (entre 2 y 4), respuesta correcta (`correctIndex`,
 * empezando en 0) y los mensajes cariñosos de respuesta correcta o incorrecta.
 */

window.NUESTRO_UNIVERSO_DATA = window.NUESTRO_UNIVERSO_DATA || {};

window.NUESTRO_UNIVERSO_DATA.quiz = {
  questions: [
    {
      id: "q1",
      question: "¿Dónde fue nuestra primera cita?",
      options: [
        "El banco de la plaza",
        "La central de sabores",
        "En el grido",
        "En el 203 volviendo de San Isidro"
      ],
      correctIndex: 0,
      correctFeedback: "¡Exacto! Nunca me voy a olvidar de ese banco de la plaza ni de lo hermosa que estabas ese día.",
      wrongFeedback: "Casi, mi amor — igual cualquier lugar con vos se vuelve inolvidable, así que te perdono con un beso."
    },
    {
      id: "q2",
      question: "¿Cuál fue nuestro primer recuerdo realmente especial?",
      options: [
        "Cuando te tiré una garrapata en la cara",
        "Cuando nos sentamos en la terraza y lloramos juntos contándonos nuestras cosas",
        "Cuando casi te meas por tomar mucho mate"
      ],
      correctIndex: 1,
      correctFeedback: "¡Sí! Ese momento en la terraza quedó guardado para siempre en mi corazón como un tesoro.",
      wrongFeedback: "Jajaja esa también es inolvidable, pero ese momento en la terraza tiene un rincón único en mi corazón."
    },
    {
      id: "q3",
      question: "¿Qué comida podríamos compartir mil veces sin cansarnos?",
      options: [
        "Sushi",
        "Empanadas",
        "Panchito",
        "Media docena de sánguches de miga en la 25 xd"
      ],
      correctIndex: 2,
      correctFeedback: "¡Obvio! Ya me dieron ganas de compartir un panchito con vos otra vez esta semana.",
      wrongFeedback: "Bueno, esa también la aceptaría cualquier día si es con vos — pero sabés cuál es nuestra debilidad."
    },
    {
      id: "q4",
      question: "¿Cuál es una de nuestras bromas internas favoritas?",
      options: [
        "Que yo te diga pelotuda y vos me digas puto",
        "Tirarte garrapatas",
        "Que yo me agache hasta tu misma altura y te enojes"
      ],
      correctIndex: 0,
      correctFeedback: "¡Jajaja sí! Solo nosotros entendemos el cariño que hay detrás de eso.",
      wrongFeedback: "Te juro que me hiciste reír igual — tenemos demasiadas bromas internas geniales."
    },
    {
      id: "q5",
      question: "Última pregunta (la más fácil): ¿qué es lo que más amo de nuestro primer año y un mes?",
      options: [
        "Que siempre estuviste para mí y me acompañaste en todas.",
        "Que siempre estuviste para mí y me acompañaste en todas.",
        "Que siempre estuviste para mí y me acompañaste en todas.",
        "Que siempre estuviste para mí y me acompañaste en todas."
      ],
      // -1 significa que TODAS las opciones cuentan como correctas :)
      correctIndex: -1,
      correctFeedback: "No había otra respuesta posible: amo que siempre estuviste para mí y me acompañaste en todas.",
      wrongFeedback: "Siempre acertás cuando se trata de nosotros."
    }
  ],

  // Sorpresa que se desbloquea al completar el cuestionario
  reward: {
    badge: "Recuerdo desbloqueado",
    title: "Sabés tanto de nosotros porque somos un equipo",
    photoSrc: "assets/photos/recompensa-quiz.jpg",
    photoAlt: "Ilustración pixel art de nosotros dos tomados de la mano con un corazón entre ambos",
    message: "No importa el puntaje: lo que más amo es que cada respuesta me recuerda lo afortunado que soy de compartir mis días, mis risas y mis planes con vos. Gracias por prestarle atención a cada pequeño detalle de nuestra historia.",
    signature: "Un abrazo gigante de premio (canjeable hoy mismo)"
  }
};
