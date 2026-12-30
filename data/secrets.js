/**
 * ============================================================================
 * DETALLES SECRETOS Y SORPRESAS INTERACTIVAS
 * ============================================================================
 * Mensajes ocultos que ella descubrirá al explorar e interactuar con la página.
 */

window.NUESTRO_UNIVERSO_DATA = window.NUESTRO_UNIVERSO_DATA || {};

window.NUESTRO_UNIVERSO_DATA.secrets = {
  // Mensajes cortos que brotan al pulsar el corazón interactivo
  heartBurstPhrases: [
    "Te amo muchísimo",
    "Mi lugar favorito sos vos",
    "1 año y 1 mes de pura magia",
    "Gracias por existir",
    "Tu sonrisa es mi debilidad",
    "Volvería a elegirte mil veces",
    "Sos mi mejor coincidencia"
  ],

  // Sorpresa #1: aparece después de tocar el corazón interactivo 5 veces
  multiClickTarget: 5,
  multiClickSecret: {
    eyebrow: "Mensaje secreto descubierto",
    title: "Encontraste un latido escondido",
    photoSrc: "assets/photos/sorpresa-secreta.webp",
    photoAlt: "Ilustración nuestra sentados en el banco de la plaza tomados de la mano",
    body: "Si tocaste este corazón tantas veces es porque sos tan curiosa como yo sabía que ibas a ser. Aprovecho este rincón secreto para dejarte esta ilustración nuestra en el banco de la plaza y decirte que me hacés profundamente feliz.",
    footnote: "Vale por un abrazo largo y sin apuro la próxima vez que nos veamos."
  },

  // Sorpresa #2: estrella dorada sutil escondida en el cielo de la página
  hiddenStarSecret: {
    eyebrow: "Detalle oculto · Estrella 13",
    title: "Trece meses de elegirnos",
    body: "Esta pequeña estrella dorada está escondida acá por una razón: representa nuestros 13 meses juntos — un año entero y un mes más de risas, abrazos, aprendizajes y amor del bueno. Gracias por mirar más allá de lo evidente y descubrir incluso los detalles más chiquitos.",
    footnote: "P.D.: Te amo más de lo que entra en esta pantalla."
  }
};
