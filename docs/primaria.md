# Maisua · Segundo ciclo de Educación Primaria en Euskadi

La barra «Mi curso» permite cambiar entre 3.º, 4.º y 1.º de ESO. Para enlazar una clase concreta se puede añadir `?curso=lh3`, `?curso=lh4` o `?curso=eso1` al inicio de la aplicación. En una primera visita sin parámetro se mantiene ESO. Las siguientes visitas recuerdan el curso en el navegador.

## Programación propuesta

Referencias del Gobierno Vasco: [artículo 11 del Decreto 77/2023](https://www.euskadi.eus/bopv2/datos/2023/06/2302729a.pdf#page=12) y [anexo II en la corrección del 31 de julio de 2023](https://www.euskadi.eus/bopv2/datos/2023/07/2303691a.pdf). El reparto en cursos y trimestres es una propuesta de Maisua para el segundo ciclo. Cada centro puede adaptar la progresión. Se toma inglés como primera lengua extranjera y se agrupan música, plástica y expresión escénica en Artística. Las actividades de convivencia se trabajan de forma transversal.

| Área | 3.º de Primaria | 4.º de Primaria |
| --- | --- | --- |
| Matemáticas | Valor posicional, compra y cambio, filas, reparto, tiempo y perímetros | Redondeo, problemas de varios pasos, equivalencias, medidas, superficie y datos |
| Euskara eta Literatura | Nor y zer, casos de lugar, concordancia, tiempo verbal, notas y cuentos | Nor y nork, destinatario, causalidad, noticia, instrucciones y poesía |
| Lengua Castellana y Literatura | Comprensión literal, sílaba, adjetivo, puntuación, verbo y receta | Inferencia, tildes, sujeto y predicado, noticias, conectores y verso |
| Inglés | Presentación, material, animales, compras, tiempo y posición | Rutinas, acciones actuales, orientación, comparaciones, pasado y planes |
| Medio | Salburua, sentidos, agua, plano, municipio y fuentes del pasado | Urdaibai, investigación, máquinas, territorios, arqueología y verificación de fuentes |
| Artística | Línea, color, pulso, textura, timbre y mimo | Cartel, profundidad, partitura, volumen, paisaje sonoro y cómic |
| Educación Física | Lateralidad, equilibrio, dirección, cooperación, expresión y juego limpio | Ritmo propio, desmarque, inclusión, pelota, canon y orientación |

Cada par de unidades corresponde a un trimestre. Cada unidad permite escuchar un ejemplo, contestar dos preguntas con explicación, ordenar una secuencia y responder una tarea abierta en el cuaderno. Se mantienen los textos y tareas lingüísticas en la lengua estudiada. La interfaz de Primaria alterna ES/EU. Los controles del taller compartido continúan en castellano.

Cada curso incluye seis proyectos. Por ejemplo, en 3.º se diseña un puesto de mercado, se calcula el cambio y se comprueba la suma. En 4.º se preparan los datos de un experimento y se diseña un cartel que distingue predicción y resultado. Los pasos se autoverifican y el borrador se puede transformar en diapositivas. Los diseños y dibujos se conservan en el taller del curso.

## Uso en clase

1. En Materias, selecciona una unidad y trabaja el ejemplo. Propón que el alumno explique un paso con sus palabras antes de responder.
2. En la tarea abierta, pide que anote lo que ha probado, un resultado y una duda. Para las tareas físicas y creativas el docente observa la ejecución y adapta la consigna al grupo.
3. En Repaso, atiende los errores pendientes y programa la vuelta al tema. Hay una comprobación por trimestre y otra combinada, de 14 actividades cada una.
4. En Mi informe, distingue las unidades resueltas de los aciertos independientes. Los retos muestrean el banco de práctica. Las respuestas abiertas y las habilidades motrices requieren valoración docente.

Se obtiene una estrella por actividad acertada en el primer intento sin pedir pista. Un error vuelve al repaso y una corrección posterior sí permite resolver la unidad. Las estrellas reflejan el primer intento. El informe muestra además los errores actuales. Visitar, jugar libremente, dibujar y marcar tareas no suma estrellas. Las revisiones se espacian 1, 3, 7, 14 y 30 días.

## Datos y límites

Las claves de progreso y agenda se separan por `maisua.lh3` y `maisua.lh4`. Los documentos de IndexedDB, el borrador de pizarra y el temporizador también se separan. Los tres cursos comparten navegador, sin cuentas individuales. Dos personas que usen el mismo curso en el mismo perfil verán los mismos trabajos. Usar perfiles separados en equipos compartidos. Exportar los trabajos antes de cambiar de equipo.

Primaria emplea síntesis del dispositivo para el texto modelo, según las voces disponibles. La grabación de práctica solo se reproduce en memoria. Al salir del lector o pulsar borrar se revoca su URL. No hay evaluación remota de voz en estos cursos.

Las 42 unidades de cada nivel son una base de estudio. Quedan la revisión lingüística y didáctica por profesorado, el contraste criterio a criterio y la adaptación a la programación anual del centro.

## Desarrollo

El catálogo está en `src/primary`. Los identificadores de unidad se forman con curso, área y un nombre estable. Al editar, conserva la identidad de cada pregunta. El primer argumento después del enunciado de una pregunta es la solución. El componente utiliza el barajado equilibrado de Maisua. El orden de presentación nunca determina el acierto.

Ejecutar `npm run lint`, `npm test`, `npm run build` y `npx playwright test`. La prueba de voz usa señal sintética, sin micrófono real.
