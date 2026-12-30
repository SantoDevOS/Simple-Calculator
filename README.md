# Nuestro Universo — 1 Año y 1 Mes

Una experiencia web estática, romántica e interactiva creada para celebrar su primer año y un mes juntos. Funciona directamente en cualquier navegador moderno (escritorio y celular), sin backend ni base de datos.

## Estructura del proyecto

```text
nuestro-universo/
├── index.html               # Estructura principal de las 7 pantallas y modales
├── assets/
│   ├── photos/              # Carpeta exclusiva para tus fotografías (incluye placeholders)
│   └── audio/               # Carpeta opcional para agregar una canción (.mp3)
├── data/                    # TODOS los textos, fechas, fotos y preguntas editables
│   ├── config.js            # Fecha de inicio, textos de bienvenida, música y dedicatoria final
│   ├── photos.js            # Galería Polaroid (fotos, fechas, descripciones y notas al dorso)
│   ├── quiz.js              # Preguntas, respuestas y sorpresa desbloqueable
│   ├── reasons.js           # Tarjetas 3D "Pequeñas cosas que amo de vos"
│   ├── letters.js           # Los 3 sobres y el texto de cada carta
│   └── secrets.js           # Frases del corazón interactivo y mensajes secretos
├── styles/
│   ├── tokens.css           # Paleta bordó/rosa/crema/dorado y tipografías
│   ├── base.css             # Layout base, barra flotante, modales y accesibilidad
│   ├── animations.css       # @keyframes, 3D, lluvia de corazones y reveals
│   └── sections.css         # Estilos de las 7 pantallas y responsive móvil
└── js/
    ├── state.js             # Progreso del viaje y desbloqueo de El Final
    ├── effects.js           # Canvas de partículas, lluvia de corazones y typewriter
    ├── audio.js             # Música opcional bajo demanda (melodía integrada o MP3 propio)
    ├── app.js               # Inicialización y navegación
    └── components/          # Un archivo modular por cada pantalla y sorpresas
```

## Cómo personalizar todo en 5 minutos

### 1. Tus fotografías ya están integradas
Tus 12 fotografías ya fueron ubicadas y encuadradas dentro de `assets/photos/`:
- `recuerdo-01.jpg` a `recuerdo-09.jpg`: Galería Polaroid de **Nuestra Historia** (editables en `data/photos.js`).
- `sorpresa-quiz.jpg`: Foto de sus manos formando un corazón, desbloqueada al completar **¿Cuánto sabés de nosotros?** (`data/quiz.js`).
- `sorpresa-secreta.jpg`: Foto oculta dentro del **Mensaje Secreto** al pulsar 5 veces el botón **Latido** (`data/secrets.js`).
- `foto-final.jpg`: Fotografía protagonista de **El Final** (`data/config.js`).

Si querés cambiar o agregar alguna foto más adelante, solo guardala en `assets/photos/` y actualizá su ruta en el archivo correspondiente dentro de `data/`.

### 2. Configurar la fecha exacta de inicio
Abrí `data/config.js` y modificá `relationshipStartDate` usando el formato `AAAA-MM-DDTHH:MM:SS`, por ejemplo:
```js
relationshipStartDate: "2025-11-29T20:00:00",
```
El contador en tiempo real de la Pantalla 6 (días, horas, minutos y segundos) se actualizará automáticamente.

### 3. Editar preguntas, motivos, cartas y dedicatoria final
- **Cuestionario:** `data/quiz.js` (podés cambiar textos, opciones y `correctIndex`; poné `-1` si querés que todas las opciones cuenten como válidas).
- **Pequeñas cosas que amo de vos:** `data/reasons.js`.
- **Los 3 sobres:** `data/letters.js`.
- **Dedicatoria final y sorpresa del final:** `data/config.js`.
- **Mensajes secretos:** `data/secrets.js`.

### 4. Música opcional (sin autoplay)
El botón **Música** solo se activa cuando ella lo presiona. Ya trae una melodía ambiental romántica integrada, pero si querés poner su canción favorita:
1. Guardá el archivo en `assets/audio/nuestra-cancion.mp3`.
2. En `data/config.js`, cambiá `audio.customSrc` a `"assets/audio/nuestra-cancion.mp3"`.

## Sorpresas ocultas incluidas
- **Dorso de cada Polaroid:** cada foto tiene una nota manuscrita escondida al girarla.
- **Lluvia de corazones:** se dispara al completar el cuestionario, al revelar todas las tarjetas de motivos y al desbloquear El Final.
- **Corazón interactivo ("Latido"):** cada clic suelta una frase romántica; al pulsarlo **5 veces** se abre un mensaje secreto oculto.
- **Estrella 13 escondida:** una pequeña estrella dorada discreta en la esquina inferior derecha guarda una nota secreta sobre sus 13 meses juntos.
- **Último detalle en El Final:** botón especial con una promesa escondida debajo de la dedicatoria.

## Cómo abrirlo o publicarlo para su celular
- **En tu computadora:** hacé doble clic en `index.html`.
- **Para mandárselo por link al celular (gratis):** arrastrá toda la carpeta `nuestro-universo` a [Netlify Drop](https://app.netlify.com/drop) o subila a GitHub Pages / Vercel.
