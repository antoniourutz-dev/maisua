# Maisua · Entrada y navegación · Tarea 15

## Inventario de la base f9fedf5

- Inicio: la bienvenida y el proyecto ilustrado ocupan el comienzo. «Mi día» reúne el tema reciente, el repaso y la agenda; en móvil aparece después del proyecto. Cuatro tarjetas de materias están más abajo.
- Materias: 13 entradas oficiales, más el proyecto introductorio de Bienestar como acceso adicional. Los filtros por tipo no coinciden con las áreas del selector que se usa desde una materia. «En curso» se calcula por temas abiertos, no por progreso.
- Dentro de una materia: el selector abre las 13 entradas por áreas. En móvil el botón muestra sobre todo el nombre de la materia; el panel se puede cerrar con Escape, pero no devuelve el foco al control.

## Propuesta puesta a prueba

- La primera pantalla muestra un tema y dos decisiones claras: empezar o retomar, y ver las 13 materias. La última lección válida se reabre directamente. La primera visita propone una lección según agenda o la sugerencia general existente; no se infiere que el alumnado haya terminado una tarea.
- Repaso y agenda quedan a un toque. El proyecto ilustrado se mantiene inmediatamente después, con su carrusel y sus acciones. No se añade ni sustituye ninguna imagen.
- Catálogo y selector usan las mismas cuatro áreas. «Vistas recientemente» dice exactamente qué mide. El selector modal señala la materia actual, gestiona foco y Escape y permite pasar directamente a otra.
- No se añaden datos, cuenta, telemetría ni dependencias. Se conservan las claves de guardado y las rutas de proyectos, repaso, agenda y juegos. No se han tocado los PR #5, #7, #8 y #9.

## Cotejo sugerido

1. Móvil 390 px, visita nueva: comprobar que las dos acciones principales están a la vista sin scroll. Abrir Ciencias y tecnología y confirmar sus cuatro materias.
2. Volver con el segundo tema de Euskara guardado: retomar ese tema, abrir el selector, cerrarlo con Escape y comprobar el foco. Cambiar a Matemáticas, volver a Inicio y verificar que sigue habiendo un tema reciente.
3. Escritorio: comprobar el orden de entrada y que el proyecto destacado sigue pudiendo cambiarse con sus flechas.
4. Perfil nuevo con una tarea de Natur enlazada a `nat-t4`: «Según tu agenda» abre Ecosistemas, no Células. Si no tiene enlace, o si es un enlace antiguo que ya no existe, Inicio ofrece una sugerencia de la materia y la presenta como tal.
