# Maisua · 1.º de ESO en Euskadi

Maisua reúne lecciones, laboratorios, herramientas de estudio, juegos, práctica espaciada y una ruta de proyectos en castellano y euskera. Funciona como aplicación web estática con React, TypeScript y Vite.

## Primer recorrido

1. Abre **Inicio**. En **Mi día** puedes retomar la última lección, preparar una sesión de preguntas o abrir el calendario. En una instalación nueva la agenda está vacía.
2. En **Materias**, elige una materia o busca un concepto con Ctrl K o ⌘ K. En la lección puedes tomar apuntes, guardar el tema, convertir una nota de hasta 220 caracteres en tarjeta y programar un repaso de 15 minutos. La tarea del inicio vuelve a la lección.
3. En **Proyectos**, elige trimestre e idioma. Entrega aquí significa escribir una propuesta y autoevaluarla con tres criterios. Puedes consultar un ejemplo, imprimir o descargar el trabajo. No se envía al centro.
4. En **Repaso**, comprueba tus respuestas en sesiones de 5, 10 o 15 preguntas. Las respuestas incorrectas vuelven a la cola. Los aciertos programan revisiones a 1, 3, 7, 14 y 30 días. Repetir antes de la fecha prevista no adelanta el intervalo.
5. En **Mi taller** organiza exámenes, tareas, tarjetas, mapas y pizarras. El cuaderno de la cabecera permite buscar apuntes y descargar textos y proyectos juntos.

## Auditoría y alcance educativo

La primera versión reunía siete unidades de Lengua y doce espacios adicionales con 49 temas. Mostraba una cifra de cobertura total y denominaba oficiales a evaluaciones internas. El buscador perdía el tema seleccionado, la agenda incluía eventos ficticios y los errores de otras materias quedaban fuera del repaso. Esta versión conserva los materiales y las claves de progreso existentes, introduce un registro común y elimina la agenda de demostración en perfiles nuevos. Los eventos previos se conservan para evitar borrar trabajo del alumno.

La referencia de organización es el [artículo 13 del Decreto 77/2023](https://www.euskadi.eus/bopv2/datos/2023/06/2302729a.pdf#page=13). Consulta también [Desarrollo curricular del Gobierno Vasco](https://www.euskadi.eus/desarrollo-curricular/web01-s2oga/es/). Los 13 espacios son una organización de recursos. Ciencias de la Naturaleza se ofrece en dos itinerarios complementarios. Música y Plástica dependen de la distribución del centro. Francés ejemplifica la segunda lengua extranjera y Tecnología corresponde a la optativa de iniciación. Bienestar físico y emocional cuenta con actividades introductorias, sin un curso independiente.

| Espacio | Temas | Preguntas de repaso | Trabajo aplicado de ejemplo |
| --- | ---: | ---: | --- |
| Lengua Castellana y Literatura | 7 | 84 | Editar y justificar una crónica escolar |
| Euskara eta Literatura | 4 | 18 | Continuar un relato y reconocer los participantes de la acción |
| Matemáticas | 5 | 23 | Calcular una ruta en un mapa a escala |
| Natur Zientziak | 4 | 18 | Comparar censos y proponer controles |
| Science | 4 | 18 | Diseñar una separación de mezclas |
| Inglés | 4 | 18 | Redactar una postal con pasado y futuro |
| Geografía e Historia | 4 | 16 | Interpretar un panel de arte rupestre |
| Valores Cívicos y Éticos | 4 | 16 | Contrastar fuentes antes de difundir un aviso |
| Educación Física | 4 | 16 | Adaptar reglas para favorecer la participación |
| Plástica | 4 | 16 | Planificar un cortometraje |
| Música | 4 | 16 | Componer un diálogo rítmico |
| Iniciación a la Tecnología y la Digitalización | 4 | 16 | Programar una trayectoria y comprobarla |
| Francés | 4 | 18 | Acordar un encuentro |
| **Total** | **56** | **293** | **24 proyectos interdisciplinares** |

La distribución en tres trimestres es orientativa. Cada tema enlaza con al menos un proyecto. La ruta permite practicar conocimientos, pero el número de enlaces no mide la adquisición de competencias. La interfaz general está en castellano. Las lecciones mantienen su idioma de partida. Los proyectos ofrecen instrucciones, pistas, ejemplos y autoevaluación en ambos idiomas.

### Antes de usarlo como programa completo de un centro

- Contrastar cada saber y criterio de evaluación aplicable con la programación del centro y las correcciones publicadas. Registrar para cada criterio una actividad, su evidencia observable, el nivel esperado y las adaptaciones pertinentes. La revisión docente y lingüística sigue pendiente.
- Ampliar especialmente el trabajo oral y auditivo en lenguas, las investigaciones de laboratorio, la evaluación de producciones abiertas, la práctica motriz supervisada y la oferta optativa propia del centro. Las preguntas cerradas y la autoevaluación tienen alcance limitado.
- Acordar el modelo lingüístico y la accesibilidad con el centro. Probar con alumnado y profesorado, teclado, lectores de pantalla y dispositivos de baja potencia.

## Datos y límites técnicos

Los datos se guardan en localStorage del perfil de navegador y origen actuales. En un equipo compartido usa perfiles separados. Evita información personal en los textos. Eliminar los datos del sitio o cambiar de dispositivo puede hacer inaccesible el trabajo. Descarga los apuntes y proyectos antes de borrarlos. El archivo de texto no es una copia restaurable de la agenda ni de las pizarras.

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

Sirve `dist/` en la raíz del dominio. Hay recursos con rutas absolutas desde la raíz. El proceso de compilación comprime los JPEG en la salida y conserva los originales. Las pantallas grandes se cargan bajo demanda.

- `src/data/courses.ts` reúne las fuentes de las materias y unidades.
- `src/data/projects.ts` contiene los proyectos y la secuencia sugerida.
- `src/utils/learning.ts` construye el banco de preguntas y calcula los intervalos.
- `src/utils/learning.test.ts` comprueba referencias, idiomas, opciones, distribución por materia y vencimientos.
- `src/components/Learning.tsx` integra apuntes, agenda, tarjetas y repaso.

Como prueba de aceptación, recorre los pasos iniciales a 390 y 1380 píxeles. Recarga después de crear una nota, una tarea, un proyecto y una sesión de repaso. Comprueba que se recuperan los datos, que la búsqueda abre el tema exacto y que el botón Atrás vuelve a la lección anterior.
