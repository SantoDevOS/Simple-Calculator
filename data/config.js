/**
 * ============================================================================
 * CONFIGURACIÓN GENERAL DE NUESTRO UNIVERSO
 * ============================================================================
 * Editá los valores de este archivo para personalizar fechas, nombres,
 * textos principales, música y dedicatoria final sin tocar la lógica del sitio.
 */

window.NUESTRO_UNIVERSO_DATA = window.NUESTRO_UNIVERSO_DATA || {};

window.NUESTRO_UNIVERSO_DATA.config = {
  // Título que aparece en la pestaña del navegador
  pageTitle: "Un Año y Un Mes · Nuestro Universo",

  // Fecha y hora exacta del inicio de su relación (formato ISO: AAAA-MM-DDTHH:MM:SS)
  // Ejemplo por defecto: 1 año y 1 mes atrás desde hoy. ¡Cambiala por su fecha real!
  relationshipStartDate: "2025-11-29T20:00:00",

  // Nombres o apodos (aparecen en firmas y pequeños detalles)
  partnerName: "mi amor",
  senderSignature: "Con todo mi amor, siempre tuyo",

  // Etiqueta del aniversario
  anniversaryLabel: "1 año · 1 mes",

  // Pantalla 1: Bienvenida
  welcome: {
    eyebrow: "Un pequeño universo hecho solo para vos",
    headline: "Tengo algo preparado para vos...",
    subtitle: "Un pequeño viaje por algunos de nuestros recuerdos.",
    ctaLabel: "Comenzar nuestro viaje"
  },

  // Pantalla 6: Contador de tiempo juntos
  counter: {
    eyebrow: "Capítulo V · Cada segundo cuenta",
    title: "El tiempo que llevamos juntos",
    quote: "El tiempo pasa, los días cambian, pero hay algo que sigue siendo mi lugar favorito: estar con vos.",
    footnote: "Y lo mejor de todo es saber que esto recién empieza."
  },

  // Pantalla 7: El Final (se desbloquea al recorrer las secciones anteriores)
  finale: {
    eyebrow: "Capítulo Final · Para siempre en mi historia",
    title: "Elegirte, todos los días",
    photo: {
      src: "assets/photos/foto-final.jpg?v=3",
      alt: "Nosotros dos dándonos un beso",
      caption: "Nuestro lugar favorito en el mundo",
      dateLabel: "1 año y 1 mes juntos"
    },
    dedicationParagraphs: [
      "A veces me permito la indulgencia de mirar hacia atrás y contemplar el camino recorrido. Me resulta casi inexplicable la rapidez con la que ha transcurrido este primer año y un mes; aunque, más extraordinario aún, es advertir cuánto ha llegado a significar tu presencia en mi vida en tan poco tiempo.",
      "Porque no ha sido simplemente el transcurrir de los días ni la acumulación de fechas en un calendario. Han sido las conversaciones que desafiaron al sueño, las risas que nos hicieron olvidar cualquier preocupación, los silencios que jamás necesitaron explicación y esa serenidad tan propia de ti, capaz de convertir hasta el más ordinario de los días en algo digno de ser recordado.",
      "Quisiera agradecerte por tu paciencia, por tu ternura y por permanecer a mi lado tanto en las pequeñas trivialidades de la vida como en sus mayores tempestades. Me has enseñado, quizá sin proponértelo, que el amor no siempre necesita de grandes hazañas para manifestarse; que a menudo encuentra su expresión más sincera en los gestos más modestos, en la compañía desinteresada y en la voluntad de elegirse mutuamente una y otra vez.",
      "Y si algo he de pedirle al tiempo, es que nos conceda la dicha de seguir descubriéndonos. Que todavía nos aguarden incontables aventuras, lugares por conocer, sueños por perseguir y noches que se nos hagan demasiado cortas. Que, pese a los años y las adversidades, nunca perdamos aquella complicidad que nos trajo hasta aquí. Y que, cuando volvamos la mirada hacia este presente, podamos sonreír al descubrir todo aquello que fuimos capaces de construir juntos.",
      "Ojalá esta pequeña página sea más que un recuerdo digital; ojalá sea un testimonio de lo mucho que significas para mí, una modesta constancia de mi admiración, de mi cariño y de la fortuna que encuentro en tu compañía.",
      "Porque, entre tantas incertidumbres que supone existir, hay una certeza que no me cuesta reconocer: si he de recorrer este mundo, no se me ocurre mejor compañía que la tuya."
    ],
    closingPhrase: "Feliz año y un mes, mi amor. Gracias por formar parte de mi vida. Si pudiera volver a empezar nuestra historia, volvería a elegirte.",
    replayLabel: "Volver a vivir nuestro viaje",
    // Mensaje sorpresa adicional que aparece al descubrir el botón oculto al final
    finalSurpriseTitle: "Una última promesa escondida",
    finalSurpriseBody: "No importa cuántos meses ni cuántos años pasen: prometo seguir mirándote con la misma admiración de siempre, celebrando tus logros y abrazándote fuerte cada vez que el mundo vaya demasiado rápido."
  },

  // Configuración de música opcional (NUNCA se reproduce sola; solo al pulsar el botón)
  audio: {
    enabled: true,
    customSrc: "assets/audio/nuestra-cancion.mp3",
    trackTitle: "Nuestra canción"
  },

  // Requisitos suaves para desbloquear la Pantalla Final (podés ajustarlos si querés)
  unlockRules: {
    minPhotosExplored: 2,
    requireQuizCompleted: true,
    minReasonsFlipped: 3,
    minLettersOpened: 1
  }
};
