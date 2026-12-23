/* ══════════════════════════════════════════════════════════════════
   TRABAJOS DE LA PÁGINA PRINCIPAL
   Para agregar o cambiar un video, edita SOLO este archivo.

   youtube : ID del video (lo que va después de "shorts/" o "v=").
   archivo : opcional, video dentro de la página (ej. 'assets/vanta.mp4').
             Solo se usa si "youtube" está vacío. Máximo 25 MB por archivo.
             Sin youtube ni archivo, la tarjeta dice "Próximamente".
   portada : opcional, ruta de una imagen vertical (ej. 'assets/vanta.jpg').
             Vacío = usa la miniatura de YouTube.
   previo  : opcional, video corto sin sonido que se mueve en la portada.
   tipo    : 'concepto' (Proyecto de concepto), 'propio' (Proyecto propio)
             'edicion' (Edición de práctica, con material de otra persona)
             o 'cliente' (solo con clientes reales).
   credito : opcional, de quién es el material.
   titulo, objetivo (qué se buscaba) y hecho (qué se hizo) van en es y en.
   "hecho" vacío no se muestra: llénalo cuando el video esté terminado.
══════════════════════════════════════════════════════════════════ */
window.KR_VIDEOS = [
  {
    youtube: '', archivo: 'assets/vanta.mp4', portada: 'assets/vanta.jpg', previo: 'assets/vanta-previo.mp4', tipo: 'concepto',
    titulo:   { es: 'VANTA', en: 'VANTA' },
    objetivo: { es: 'Anuncio vertical para presentar un mouse gaming.',
                en: 'A vertical ad to introduce a gaming mouse.' },
    hecho:    { es: 'Mouse modelado en 3D, animación, música y efectos, todo hecho con código.',
                en: '3D mouse model, animation, music and sound effects, all made with code.' }
  },
  {
    youtube: '', archivo: 'assets/plus4.mp4', portada: 'assets/plus4.jpg', previo: 'assets/plus4-previo.mp4', tipo: 'concepto',
    titulo:   { es: '+4', en: '+4' },
    objetivo: { es: 'Mostrar en 15 segundos para qué sirve una app inventada para armar equipo.',
                en: 'Show in 15 seconds what a made-up squad finder app does.' },
    hecho:    { es: 'Personajes 3D, pantallas de la app, animación, música y efectos, todo hecho con código.',
                en: '3D characters, app screens, animation, music and sound effects, all made with code.' }
  },
  {
    youtube: '', archivo: 'assets/endgame.mp4', portada: 'assets/endgame.jpg', previo: 'assets/endgame-previo.mp4', tipo: 'edicion',
    titulo:   { es: 'Clip de Fortnite', en: 'Fortnite clip' },
    objetivo: { es: 'Convertir un clip de Clix en un edit vertical con motion graphics.',
                en: 'Turn a Clix clip into a vertical edit with motion graphics.' },
    hecho:    { es: 'Formato vertical con cámara y juego, cortes al ritmo, color, subtítulos, motion graphics y música original.',
                en: 'Vertical layout with facecam and gameplay, cuts on the beat, color, captions, motion graphics and original music.' },
    credito:  { es: 'Gameplay de Clix, usado con su permiso.',
                en: 'Gameplay by Clix, used with permission.' }
  },
  {
    youtube: '', archivo: 'assets/clix2v2.mp4', portada: 'assets/clix2v2.jpg', previo: 'assets/clix2v2-previo.mp4', tipo: 'edicion',
    titulo:   { es: '2v2 por la victoria', en: '2v2 for the win' },
    objetivo: { es: 'Convertir un momento largo de stream en un vertical de 25 segundos.',
                en: 'Turn a long stream moment into a 25-second vertical.' },
    hecho:    { es: 'Cámara arriba y juego abajo, corte de pausas, zooms, color, subtítulos palabra por palabra y efectos de sonido en DaVinci Resolve.',
                en: 'Facecam on top and gameplay below, pauses cut, zooms, color, word-by-word captions and sound effects in DaVinci Resolve.' },
    credito:  { es: 'Clip del stream de Clix, con XSET Fran y Nina.',
                en: "Clip from Clix's stream, with XSET Fran and Nina." }
  },
  {
    youtube: '', archivo: 'assets/rule72.mp4', portada: 'assets/rule72.jpg', previo: 'assets/rule72-previo.mp4', tipo: 'propio',
    titulo:   { es: 'La regla del 72', en: 'The Rule of 72' },
    objetivo: { es: 'Explicar un tema de finanzas en menos de 30 segundos, en inglés.',
                en: 'Explain a finance topic in under 30 seconds.' },
    hecho:    { es: 'Guion, personaje, animación 2D, subtítulos y música. Voz hecha con IA.',
                en: 'Script, character, 2D animation, captions and music. AI voice.' }
  },
  {
    youtube: '', archivo: 'assets/sinking.mp4', portada: 'assets/sinking.jpg', previo: 'assets/sinking-previo.mp4', tipo: 'propio',
    titulo:   { es: 'La ciudad que se hunde', en: 'The sinking city' },
    objetivo: { es: 'Contar en menos de un minuto por qué se hunde la Ciudad de México, en inglés.',
                en: 'Show in under a minute why Mexico City is sinking.' },
    hecho:    { es: 'Investigación con fuentes, guion, mapas animados, subtítulos y música. Voz hecha con IA.',
                en: 'Sourced research, script, animated maps, captions and music. AI voice.' }
  }
];
