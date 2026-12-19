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

En **Materias → English o Français → Práctica oral**, selecciona ES o EU. Esta preferencia se comparte con los proyectos. El idioma de la voz depende de la asignatura. Hay 65 lecturas en ocho temas. Las 33 frases cortas se editan en `src/oral/course.ts` y los 32 retos en `src/oral/challenges.ts`. En total hay 33 lecturas de inglés británico y 32 de francés.

- **Reto de lectura** ofrece cuatro lecturas por tema. Puedes grabarte antes de escuchar el modelo. Las preguntas de comprensión funcionan sin micrófono, incluyen una pista del texto y cuentan los aciertos al primer intento por separado. Las respuestas duran hasta reiniciar la ronda o salir del tema.
- **Comprobar la corrección** permite probar la omisión de la última palabra en inglés o francés. Se lee el texto en negrita y se deja sin decir la palabra indicada. Una grabación voluntaria usa una llamada normal a la función, sin reintentos ni crédito de progreso. Si has omitido el final y aparece como pronunciado, escucha tu toma y repite en un lugar tranquilo. Detectar la omisión en una frase no valida la calibración del modelo para otros sonidos o hablantes.
- Un 100 se refiere a la lectura concreta. Si esa nota viene acompañada de una incidencia o un desglose que no la reproduce, Maisua muestra un aviso y mantiene visible la estimación original.
- **Repite y corrige**. Escucha el modelo, graba solo la frase y pulsa **Terminar**. Hay un segundo adicional para captar la última palabra, dentro de los 30 segundos totales. Al terminar o agotarse el tiempo se envía un único intento a la función configurada. Cancelar antes del envío descarta la toma. Cancelar una petición en curso deja de esperar la respuesta, pero el servicio puede haberla recibido.
- Al recibir la nota, **Escuchar mi voz** reproduce el mismo WAV enviado. Puedes alternarlo con **Escuchar modelo** y borrar la grabación sin perder la nota. La toma se mantiene solo en memoria hasta borrarla, volver a grabar, cambiar de frase o modo o salir de la lección. Reproducirla no solicita otra corrección.
- **Práctica libre**. Escucha tu grabación en memoria, compárala con el modelo y bórrala cuando quieras. Se descarta al volver a grabar, cambiar de frase o modo o salir de la lección. No se envía.
- La lectura de frases, palabras, resúmenes y párrafos utiliza las voces disponibles del navegador. La velocidad se puede reducir. Si no hay voz compatible, se puede practicar leyendo el texto.
- La evaluación es orientativa. Mostramos la nota de Azure sin modificarla. El desglose de pesos aparece cuando se puede reproducir la nota a una décima con la [fórmula de lectura sin prosodia](https://learn.microsoft.com/azure/ai-services/speech-service/how-to-pronunciation-assessment). El valor más bajo entre precisión, fluidez y completitud pesa un 60 % y los demás un 20 % cada uno. Pulsa una palabra para volver a escucharla. Verde indica 80 o más sin errores, ámbar desde 60 hasta menos de 80 o una incidencia con nota alta y rojo menos de 60 o una omisión. Las omisiones, inserciones y pronunciaciones a revisar llevan etiquetas. La comparación con el intento anterior se limita a la misma frase durante la sesión. No se guarda audio, texto reconocido ni puntuaciones en el progreso.

### Privacidad antes de grabar

La práctica libre se abre por defecto incluso si la corrección está configurada. La evaluación en línea requiere seleccionar **Repite y corrige** y activar la casilla del aviso antes de iniciar el micrófono. Esta elección solo dura mientras se permanece en ese modo y tema; no se guarda en el navegador. Escuchar el modelo no envía la voz del alumno. Se puede cancelar antes del envío o volver a practicar localmente.

El aviso de la grabación no sustituye a la política de privacidad de Maisua ni a las autorizaciones para uso con menores. Antes de publicar la evaluación en línea, verificar la región configurada para Azure Speech (documentada abajo como France Central), el tratamiento de metadatos de Supabase, el contacto y la información aplicable a la cuenta/centro. Las pruebas de esta interfaz usan audio sintético y evaluaciones simuladas, sin llamadas a Azure.

### Activar la corrección

1. Copia `.env.example` a `.env.local` y completa solo `VITE_SUPABASE_PUBLISHABLE_KEY` con la clave pública del proyecto. Conserva `VITE_SUPABASE_URL`. Reinicia Vite. Si falta alguna variable, la corrección en línea no estará disponible.
2. En producción, Vite lee las dos variables públicas de `.env.production` al compilar. El despliegue de Vercel está conectado a `main`. Si defines los mismos nombres en el panel de Vercel, esos valores tienen prioridad y requieren un nuevo despliegue. El archivo está versionado y sus valores son públicos. Solo debe contener la URL del proyecto y la clave publishable de Supabase. Nunca añadas credenciales privadas. La clave de Azure permanece en Supabase.
3. Usa localhost o HTTPS y permite el micrófono. Comprueba en inglés «The weather is nice today.» y en francés «Bonjour, comment ça va ?». Verifica que hay una sola petición al parar, que se muestra el texto reconocido y que los errores permiten volver a practicar. Las pruebas automáticas interceptan las evaluaciones. Para comprobar los resultados simulados en Playwright, compila con ambas variables configuradas.

El navegador usa MediaRecorder y AudioContext para generar WAV PCM de 16 bits, mono, 16 kHz, hasta 960 044 bytes. Si MediaRecorder no está disponible, se usa AudioWorklet para recoger PCM con los mismos límites. Se envían `audio`, `referenceText` y `language` por multipart a `/functions/v1/maisua-voz-piloto` en Supabase. La función existente se ocupa de Azure. El cliente no hace reintentos ni evaluaciones anticipadas. El piloto comparte un único servicio, por lo que varios alumnos simultáneos pueden tener que esperar. En caso de silencio o de un error 422, acércate al micrófono y repite. También se trata como silencio un HTTP 200 sin palabras reconocidas, solo con omisiones y las cuatro notas a cero. Ante un 429, espera unos segundos. Se puede seguir practicando sin enviar audio.

### Laboratorio de sonidos y voces neuronales

- En **Voz de la frase**, elige el dispositivo o Azure (Sonia en inglés británico y Denise en francés). Se utiliza la voz del dispositivo por defecto. El selector afecta al modelo de la frase y a su comparación con la toma. Las palabras sueltas y los textos largos siguen usando la voz del navegador.
- El laboratorio aparece si la corrección incluye puntuaciones por fonema. Permite elegir una palabra, escucharla y localizar el sonido con menor puntuación. Los sonidos se numeran en orden de pronunciación, ya que el servicio no identifica los fonemas por nombre en estas dos variantes. El desglose complementa la nota original. No se pide prosodia.
- La función de `supabase/functions/maisua-voz-piloto` admite el POST anterior y añade `phonemes?: number[]` en cada palabra. El GET con `?model=<id>` solo sintetiza frases de `models.json`. Usa un identificador derivado del idioma y del texto. No acepta texto ni SSML del cliente. Al cambiar una lectura regenera el catálogo con `node --import tsx scripts/voice-catalogue.ts` y despliega la función junto con el catálogo.
- La síntesis se solicita al pulsar el botón de escucha. Se reutilizan los MP3 del modelo en el navegador y en memoria por instancia de la función. La velocidad se cambia localmente. Los fallos de síntesis permiten continuar con la voz del navegador. La caché nunca recibe la voz del alumno. No hay peticiones de evaluación al reproducir.
- El proyecto usa Speech F0 en France Central. La exclusión de solicitudes simultáneas en la función es por instancia, no global. Azure aplica su límite al recurso. Las dos cabeceras públicas de Supabase identifican al cliente del proyecto, no autentican alumnos. El plan y los límites del proveedor deben mantenerse al publicar.
- El piloto conserva la configuración de región y orígenes permitidos de Supabase y un límite de 20 solicitudes por minuto e IP en cada instancia. Las solicitudes de voz y corrección comparten ese límite.
- Para reproducir la versión de un solo archivo del panel de Supabase, ejecuta `node --import tsx scripts/voice-dashboard.ts` y copia la salida completa en el editor de `index.ts` de la función. El script reúne el catálogo, el controlador y el arranque sin leer credenciales. Para desplegar con la CLI se usan los tres archivos originales.
- Vercel y Supabase se despliegan por separado. Antes de reemplazar la función del piloto, compara el código desplegado y verifica el **nombre** de su variable de entorno de Speech con el de `index.ts`. Mantén su valor exclusivamente en Supabase. Comprueba en ambos idiomas un GET que devuelva MP3 y un POST con puntuaciones por sonido. El cliente admite respuestas anteriores sin fonemas.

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
