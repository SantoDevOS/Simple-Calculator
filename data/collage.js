/**
 * ============================================================================
 * COLLAGE FINAL DESLIZANTE (PANTALLA 7 — SOLO AL DESBLOQUEAR EL FINAL)
 * ============================================================================
 * Organiza las 20 fotos y videos descargados de Google Drive (`fotos-universo`)
 * en 3 filas horizontales que se deslizan de derecha a izquierda en bucle.
 */

window.NUESTRO_UNIVERSO_DATA = window.NUESTRO_UNIVERSO_DATA || {};

window.NUESTRO_UNIVERSO_DATA.collageRows = [
  // Fila 1 (7 recuerdos: 5 fotos + 2 videos)
  {
    durationSec: 64,
    items: [
      { type: "image", src: "assets/collage/collage-01.png", shape: "wide", position: "50% 50%" },
      { type: "video", src: "assets/collage/collage-05.webm", shape: "wide", position: "50% 50%" },
      { type: "image", src: "assets/collage/collage-14.jpg", shape: "portrait", position: "50% 25%" },
      { type: "image", src: "assets/collage/collage-10.png", shape: "wide", position: "50% 50%" },
      { type: "video", src: "assets/collage/collage-06.webm", shape: "wide", position: "50% 50%" },
      { type: "image", src: "assets/collage/collage-15.jpg", shape: "wide", position: "50% 35%" },
      { type: "image", src: "assets/collage/collage-02.jpg", shape: "square", position: "50% 50%" }
    ]
  },
  // Fila 2 (7 recuerdos: 5 fotos + 2 videos)
  {
    durationSec: 74,
    items: [
      { type: "image", src: "assets/collage/collage-16.jpg", shape: "wide", position: "50% 35%" },
      { type: "video", src: "assets/collage/collage-04.mp4", shape: "wide", position: "50% 50%" },
      { type: "image", src: "assets/collage/collage-12.png", shape: "wide", position: "50% 50%" },
      { type: "image", src: "assets/collage/collage-17.jpg", shape: "portrait", position: "50% 25%" },
      { type: "video", src: "assets/collage/collage-07.webm", shape: "wide", position: "50% 50%" },
      { type: "image", src: "assets/collage/collage-03.jpg", shape: "square", position: "50% 35%" },
      { type: "image", src: "assets/collage/collage-18.jpg", shape: "portrait", position: "50% 25%" }
    ]
  },
  // Fila 3 (6 recuerdos: 4 fotos + 2 videos)
  {
    durationSec: 68,
    items: [
      { type: "image", src: "assets/collage/collage-13.png", shape: "wide", position: "50% 50%" },
      { type: "video", src: "assets/collage/collage-08.webm", shape: "wide", position: "50% 50%" },
      { type: "image", src: "assets/collage/collage-19.jpg", shape: "wide", position: "50% 40%" },
      { type: "image", src: "assets/collage/collage-11.png", shape: "wide", position: "50% 50%" },
      { type: "video", src: "assets/collage/collage-09.webm", shape: "wide", position: "50% 50%" },
      { type: "image", src: "assets/collage/collage-20.jpg", shape: "portrait", position: "50% 25%" }
    ]
  }
];
