# Maisua · 1.º de ESO en Euskadi

Maisua reúne lecciones, laboratorios, herramientas de estudio, juegos, práctica espaciada y una ruta de proyectos en castellano y euskera. Funciona como aplicación web estática con React, TypeScript y Vite.

## Primer recorrido

1. Abre **Inicio**. En **Mi día** puedes retomar la última lección, preparar una sesión de preguntas o abrir el calendario. En una instalación nueva la agenda está vacía.
2. En **Materias**, elige una materia o busca un concepto con Ctrl K o ⌘ K. En la lección puedes tomar apuntes, guardar el tema, convertir una nota de hasta 220 caracteres en tarjeta y programar un repaso de 15 minutos. La tarea del inicio vuelve a la lección.
3. En **Proyectos**, elige trimestre e idioma. Entrega aquí significa escribir una propuesta y autoevaluarla con tres criterios. Puedes consultar un ejemplo, imprimir o descargar el trabajo. No se envía al centro.
4. En **Repaso**, comprueba tus respuestas en sesiones de 5, 10 o 15 preguntas. Las respuestas incorrectas vuelven a la cola. Los aciertos programan revisiones a 1, 3, 7, 14 y 30 días. Repetir antes de la fecha prevista no adelanta el intervalo.
5. En **Mi taller** organiza exámenes, tareas, tarjetas, mapas, pizarras y diseños. El reloj sigue contando al cambiar de pantalla. La agenda propone hasta tres sesiones en días distintos antes del examen, según el tiempo disponible.
6. En **Juegos** filtra por materia y elige práctica libre o desafío en Trivial y Verdadero o falso. Las preguntas falladas pasan a Repaso. El sonido empieza desactivado.
7. En **Mi cuaderno → Mi informe** revisa una materia o el conjunto del curso. Las visitas, las preguntas practicadas y el último intento por pregunta se cuentan por separado. El PDF se genera desde el diálogo de impresión.

## Inglés y francés con audio

En **Materias → English / Français → Práctica oral** hay cuatro frases por tema. La voz de referencia se puede escuchar a velocidad normal o lenta. El botón junto a la palabra resaltada permite aislar un sonido. Los resúmenes y párrafos de teoría también tienen un botón de lectura.

1. Escucha la frase hasta el final. Si necesitas ayuda, consulta su traducción y prueba la pista de pronunciación.
2. Pulsa **Grabar mi voz**, permite el uso del micrófono y repite solo la frase. Pulsa **Terminar** o deja que se detenga a los 15 segundos.
3. Reproduce tu voz y compara. Puedes borrar el intento o repetirlo. La grabación temporal desaparece al cambiar de frase o abandonar la lección. No se guarda en el cuaderno, en el navegador de forma persistente ni en la base de datos.
4. Si el centro habilita Azure, **Evaluar con Azure** envía ese intento al servidor de Maisua y a Microsoft. El resultado orienta sobre precisión, fluidez y palabras detectadas. Un error de reconocimiento o la ausencia de discurso no equivalen a un cero. La comparación con el intento anterior solo se mantiene en esta frase. El resultado no modifica las calificaciones.

### Configuración opcional de Azure Speech

La publicación estática sigue funcionando sin claves. La lectura en ese modo depende de las voces disponibles en el dispositivo y de su motor de síntesis. Los textos de lectura son del curso. No se utiliza reconocimiento de voz del navegador para puntuar. Para grabar hace falta HTTPS o localhost, acceso al micrófono y soporte de Web Audio y AudioWorklet.

Para habilitar la evaluación se necesita un recurso de Azure Speech con síntesis y evaluación de pronunciación en la región elegida. El servidor de Node 24 sirve tanto `dist/` como `/api/oral/`. La publicación exclusiva de `dist/` no ejecuta el servicio. Configura estas variables en el gestor de secretos del alojamiento. Para desarrollo local con `npm start` se admite `.env.speech`, excluido de Git.

```dotenv
MAISUA_SPEECH_ENABLED=1
MAISUA_ORIGIN=https://aula.example.org
AZURE_SPEECH_REGION=westeurope
AZURE_SPEECH_KEY=
MAISUA_SPEECH_DAILY_LIMIT=300
HOST=127.0.0.1
PORT=3000
```

Usa el origen público exacto, sin barra final, y la región real del recurso. La clave solo debe estar en el servidor. No utilices variables `VITE_` para secretos. Tras `npm ci` y `npm run build`, arranca con `npm start`. El proxy HTTPS debe preservar Host y Origin, admitir cuerpos de 480 044 bytes y permitir el micrófono en el mismo origen. Con Vite en desarrollo o vista previa se leen las variables del proceso. `GET /api/oral/status` indica si la configuración está presente para ese host. No comprueba las credenciales ni consume el servicio.

El servidor acepta únicamente identificadores del temario. Almacena en memoria los audios de los modelos, nunca los intentos para reutilizarlos. Convierte la evaluación en un resultado reducido y no registra el audio ni la respuesta completa. La síntesis y la evaluación pueden generar costes. El límite de llamadas por día UTC y el límite de 60 llamadas por minuto son por proceso y se reinician al arrancar. En producción protege el acceso con autenticación del centro, límites externos y alertas de gasto. La comprobación de origen no sustituye la autenticación. Evita registrar cuerpos de peticiones en el proxy. Antes de usar voces reales del alumnado, revisa con el centro las condiciones de tratamiento de datos y la información a las familias. Mantén disponible la práctica sin envío.

La prueba de aceptación con un recurso activo debe realizarse con una persona adulta. Comprueba en ambos idiomas una lectura correcta, otra con una omisión y una en silencio. Verifica que solo se produce un POST por envío explícito. Las pruebas automáticas usan señales sintéticas y respuestas simuladas, sin credenciales de Azure.

[Idiomas admitidos](https://learn.microsoft.com/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment) · [Evaluación de pronunciación](https://learn.microsoft.com/azure/ai-services/speech-service/rest-speech-to-text-short) · [Síntesis de voz](https://learn.microsoft.com/azure/ai-services/speech-service/rest-text-to-speech)

## De una pregunta a una exposición

Una secuencia sugerida para una clase es abrir el laboratorio de Tecnología, predecir la intensidad antes de cambiar la resistencia y comprobar la respuesta en el circuito. El alumno puede guardar una tarjeta, dibujar el montaje en la pizarra y crear una presentación con los resultados.

- En **Mi taller → Diseños** elige la materia y empieza en blanco o desde una de las 13 plantillas. Puedes crear presentaciones 16:9, carteles A4, publicaciones cuadradas, historias verticales e infografías. Desde **Página** puedes cambiar el formato del documento completo. Revisa la colocación tras cambiar las proporciones.
- Toca un elemento para moverlo. Las esquinas conservan la proporción. Los lados modifican el encuadre. Toca dos veces para escribir o pulsa **Editar** para trabajar con medidas exactas. Usa dos dedos para ampliar el lienzo. En móviles, desliza las barras de herramientas para acceder a las demás opciones.
- **Capas** permite ordenar, ocultar y bloquear objetos. Activa **Selección múltiple** para agruparlos o alinear varios a la vez. En ordenador también puedes usar Mayús y clic, Ctrl o ⌘ junto con G para agrupar, D para duplicar y Z para deshacer. El historial de edición abarca los 50 últimos cambios de la sesión.
- **Elementos** incluye formas y gráficos con datos editables. Cada fila del gráfico lleva una etiqueta y una cantidad separadas por punto y coma. **Imágenes** contiene ilustraciones de las materias y admite imágenes PNG, JPEG o WebP de hasta 12 MB. **Dibujo** permite editar cada trazo.
- En **Mis cosas** puedes añadir material de tus apuntes, proyectos, esquemas, tarjetas, pizarras y otros diseños. Se añade una copia independiente. Abre un esquema y pulsa **Crear presentación** para convertirlo en un diagrama y páginas de detalle. En la pizarra, **Editar como diseño** conserva como fondo el papel y los trazos hasta el último uso de la goma. Los trazos posteriores se pueden mover por separado.
- **Notas** señala páginas vacías, texto denso y fotos sin descripción. Desde allí también puedes programar un ensayo. **Ensayar** muestra el tiempo, las notas y el siguiente título. **Presentar** oculta las notas. Usa las flechas, los botones o un gesto horizontal para avanzar. Escape cierra la vista.
- **Descargar** ofrece una imagen PNG o JPG de la página actual, un PDF de todas las páginas sin notas y una presentación PowerPoint con notas. El PDF conserva el aspecto como imagen. El PowerPoint permite editar el texto y las formas básicas. Las fotos, los trazos, los gráficos y las formas complejas se insertan como objetos de imagen independientes. Las transiciones solo se reproducen dentro de Maisua.
- La **copia .maisua** conserva las capas y las notas para continuar en otro navegador. En **Diseños → Abrir archivo .maisua** se crea una copia independiente. Se admiten también las presentaciones .maisua anteriores. El editor no importa archivos PPTX.
- Para la tutoría, pide una idea central, una evidencia concreta y una fuente identificable. Tras la exposición, conviene anotar una pregunta del público y una mejora para el siguiente ensayo.

## Auditoría y alcance educativo

La primera versión reunía siete unidades de Lengua y doce espacios adicionales con 49 temas. Mostraba una cifra de cobertura total y denominaba oficiales a evaluaciones internas. El buscador perdía el tema seleccionado, la agenda incluía eventos ficticios y los errores de otras materias quedaban fuera del repaso. Esta versión conserva los materiales y las claves de progreso existentes, introduce un registro común y elimina la agenda de demostración en perfiles nuevos. Los eventos previos se conservan para evitar borrar trabajo del alumno.

La referencia de organización es el [artículo 13 del Decreto 77/2023](https://www.euskadi.eus/bopv2/datos/2023/06/2302729a.pdf#page=13). Consulta también [Desarrollo curricular del Gobierno Vasco](https://www.euskadi.eus/desarrollo-curricular/web01-s2oga/es/). Los 13 espacios son una organización de recursos. Ciencias de la Naturaleza se ofrece en dos itinerarios complementarios. Música y Plástica dependen de la distribución del centro. Francés ejemplifica la segunda lengua extranjera y Tecnología corresponde a la optativa de iniciación. Bienestar físico y emocional cuenta con actividades introductorias, sin un curso independiente.

| Espacio | Temas | Preguntas de repaso | Trabajo aplicado de ejemplo |
| --- | ---: | ---: | --- |
| Lengua Castellana y Literatura | 7 | 103 | Editar y justificar una crónica escolar |
| Euskara eta Literatura | 4 | 41 | Continuar un relato y reconocer los participantes de la acción |
| Matemáticas | 5 | 52 | Calcular una ruta en un mapa a escala |
| Natur Zientziak | 4 | 41 | Comparar censos y proponer controles |
| Science | 4 | 41 | Diseñar una separación de mezclas |
| Inglés | 4 | 41 | Redactar una postal con pasado y futuro |
| Geografía e Historia | 4 | 39 | Interpretar un panel de arte rupestre |
| Valores Cívicos y Éticos | 4 | 39 | Contrastar fuentes antes de difundir un aviso |
| Educación Física | 4 | 39 | Adaptar reglas para favorecer la participación |
| Plástica | 4 | 39 | Planificar un cortometraje |
| Música | 4 | 39 | Componer un diálogo rítmico |
| Iniciación a la Tecnología y la Digitalización | 4 | 39 | Programar una trayectoria y comprobarla |
| Francés | 4 | 41 | Acordar un encuentro |
| **Total** | **56** | **594** | **24 proyectos interdisciplinares** |

El banco incluye 293 preguntas de lecciones, prácticas y pruebas, 86 de verdadero o falso, 196 de vocabulario basadas en los glosarios y 19 actividades de laboratorio. No son 594 objetivos independientes. El reto de cada tema y los juegos reutilizan identificadores del mismo banco para no duplicar el historial.

La distribución en tres trimestres es orientativa. Cada tema enlaza con al menos un proyecto. La ruta permite practicar conocimientos, pero el número de enlaces no mide la adquisición de competencias. La interfaz general está en castellano. Las lecciones mantienen su idioma de partida. Los proyectos ofrecen instrucciones, pistas, ejemplos y autoevaluación en ambos idiomas.

### Antes de usarlo como programa completo de un centro

- Contrastar cada saber y criterio de evaluación aplicable con la programación del centro y las correcciones publicadas. Registrar para cada criterio una actividad, su evidencia observable, el nivel esperado y las adaptaciones pertinentes. La revisión docente y lingüística sigue pendiente.
- Ampliar especialmente el trabajo oral y auditivo en lenguas, las investigaciones de laboratorio, la evaluación de producciones abiertas, la práctica motriz supervisada y la oferta optativa propia del centro. Las preguntas cerradas y la autoevaluación tienen alcance limitado.
- Acordar el modelo lingüístico y la accesibilidad con el centro. Probar con alumnado y profesorado, teclado, lectores de pantalla y dispositivos de baja potencia.

## Datos y límites técnicos

El progreso, el borrador del simulacro de Lengua, las notas, la agenda, las tarjetas y los esquemas se guardan en localStorage. Los diseños, el borrador de pizarra y sus copias nuevas usan IndexedDB. El reloj usa sessionStorage. Las pizarras antiguas se mantienen en el almacenamiento original y se abren como fondo sobre el que se puede dibujar. Las nuevas conservan los trazos. Los datos se limitan al navegador, perfil y origen actuales. En un equipo compartido usa perfiles separados. Evita información personal en los textos. Eliminar los datos del sitio o cambiar de dispositivo puede hacer inaccesible el trabajo. Descarga los apuntes, los proyectos y los diseños antes de borrarlos. No se envían imágenes ni documentos a un servicio de conversión. El archivo de texto no es una copia restaurable de la agenda ni de las pizarras.

La aplicación carece de cuentas, sincronización entre dispositivos, envío de tareas y evaluación docente centralizada. El reinicio de progreso pide confirmación y conserva cuaderno, proyectos y taller. Si el almacenamiento falla, se muestra un aviso. Las fuentes y las ilustraciones se sirven localmente.

## Desarrollo y comprobación

Probado con Node.js 24 y npm 11. No se necesita una clave de IA.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

Para las pruebas de interfaz ejecuta `npx playwright install chromium` y `npm run test:ui`. Para probar los tres motores instala también Firefox y WebKit con Playwright y usa `MAISUA_TEST_ALL=1 npm run test:ui`. La suite comprueba seis tamaños de ventana entre 320 × 568 y 3840 × 2160, edición con ratón, uso táctil, cambio de orientación y reapertura de una copia local.

Sirve `dist/` en la raíz del dominio. Hay recursos con rutas absolutas desde la raíz. El proceso de compilación comprime los JPEG en la salida y conserva los originales. Las pantallas grandes se cargan bajo demanda.

- `src/data/courses.ts` reúne las fuentes de las materias y unidades.
- `src/data/projects.ts` contiene los proyectos y la secuencia sugerida.
- `src/utils/learning.ts` construye el banco de preguntas y calcula los intervalos.
- `src/utils/learning.test.ts` comprueba referencias, idiomas, opciones, distribución por materia y vencimientos.
- `src/components/Learning.tsx` integra apuntes, agenda, tarjetas y repaso.

- `src/data/labMissions.ts` contiene las predicciones y explicaciones para los laboratorios.
- `src/utils/workshop.test.ts` comprueba la agenda, los retos, la selección de juegos y las copias portátiles.
- `src/utils/presentations.ts` mantiene la compatibilidad con el formato portátil anterior. `src/design/model.ts` y `src/design/templates.ts` definen el documento, sus capas y las plantillas.
- `src/design/Artwork.tsx` comparte el dibujo SVG entre el lienzo, las miniaturas, la presentación y la exportación. Las bibliotecas de PDF y PowerPoint se cargan al descargar.
- `src/design/design.test.ts` comprueba geometría, conversión, validación de archivos y conservación del trabajo escolar.

Como prueba de aceptación, recorre los pasos iniciales a 390 y 1380 píxeles. Recarga después de crear una nota, una tarea, un proyecto y una sesión de repaso. Comprueba que se recuperan los datos, que la búsqueda abre el tema exacto y que el botón Atrás vuelve a la lección anterior.
