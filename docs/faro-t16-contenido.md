# T16 · Contenido integrable de «Hoy → Matemáticas → Faro»

`src/data/faroRouteContent.ts` contiene las mismas actividades en castellano y euskera. Sin estado global, red ni nueva dependencia. Los textos en euskera y su dificultad necesitan cotejo docente antes de eventual publicación.

| Paso estable | Entrada y uso | Cómo leer el resultado |
| --- | --- | --- |
| `experiment` | `FARO_SCALES` × longitudes enteras de 1–5 cm. La misma `faroExperimentRow(scale, mapCm)` alimenta diagrama, tabla y alternativa textual. Si se pide una predicción, se contrasta con esa fila. | Ejemplo con ayuda, no puntuación. La ampliación visual no debe ser la única forma de manejar el experimento. |
| `game` | Tres casos de conversión, cambio de escala y duración. Mostrar opciones por ID. Con la selección confirmada, `evaluateFaroChoice` devuelve una indicación y la explicación concreta. | Práctica: repetir para aprender, no para elevar una nota, puntos o rachas. |
| `check` | Caso nuevo sin plantilla visible. Solicitar campo de número, unidad y justificación. `evaluateFaroMeasure` separa medida+unidad y razonamiento. | Capturar primer intento solo al enviar sin ayuda; si abre la pista, mostrar «Práctica con ayuda». No reescribir el primer intento después de ver la explicación ni inferir la justificación a partir de un número correcto. |
| `project` | Proyecto existente `costa` (Rumbo al faro/Itsasargirantz); usa la escala para planificar ida y vuelta y una parada. Abrir el Taller al crear el producto. | Aplicación guiada: tiene ejemplo resuelto y autoevaluación. Guardar borrador no acredita dominio ni entrega al centro. |
| `review` | Nuevo enunciado con barra de escala; no repite los datos ni la representación de la comprobación inicial. | Clasificar como repaso, nunca como primer intento retroactivo. Simular el reloj prueba navegación y persistencia, no retención. |

Para 320 px: controles de escala y longitud disponibles con teclado, resultados de tabla y texto equivalentes, campos etiquetados con unidades visibles, devolución leíble en texto y foco visible. `evaluateFaroMeasure` admite coma y punto en el número, rechaza campos incompletos y solo debe llamarse después de responder. Los datos de respuesta, soluciones y devolución no deben mostrarse antes de confirmar la respuesta. No añadir trazas ni micrófono.

**Currículo:** [BOPV, Decreto 77/2023, Anexo III corregido, Matemáticas 1.º–2.º, p. 178](https://www.euskadi.eus/bopv2/datos/2023/07/2303691a.pdf#page=178), A.5 escalas y razonamiento proporcional y B.1 unidades. [P. 173](https://www.euskadi.eus/bopv2/datos/2023/07/2303691a.pdf#page=173), 1.4 solución razonada; 1.2 solo si se elabora una representación propia, no por ver una tabla o elegir una justificación. Son referencias de ciclo, no programación del centro ni una nota oficial.
