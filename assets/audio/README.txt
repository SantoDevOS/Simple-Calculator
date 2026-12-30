Carpeta de audio opcional
=========================

Si querés usar una canción personalizada (en formato .mp3, .ogg o .m4a):
1. Guardá tu archivo acá, por ejemplo: nuestra-cancion.mp3
2. Abrí `data/config.js` y configurá:
   audio: {
     enabled: true,
     customSrc: "assets/audio/nuestra-cancion.mp3",
     trackTitle: "Nuestra canción"
   }

Nota: Si `customSrc` queda vacío (""), el botón de música reproducirá igualmente
una melodía ambiental romántica suave generada en tiempo real (sin archivos externos).
La música NUNCA se reproduce sola: siempre empieza recién cuando ella presiona el botón.
