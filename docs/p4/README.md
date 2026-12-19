# P4 · Distractores plausibles y progreso intacto

**Propuesta ejecutable, no activada.** En `f9fedf5` hay 594 preguntas en el banco; 196 se crean desde glosarios. Estas últimas repiten los cuatro términos de la misma lección con el mismo orden y siempre convierten la posición del término en su índice correcto. Barajar elimina la pista de posición, pero no evita acertar por descarte de categorías: en «organulu», por ejemplo, *Nutrizio autotrofoa* no puede competir con *Mitokondrioa*.

## Piloto para revisar

Cuatro preguntas de Natur (una por lección): respiración celular, clasificación de plantas, metamorfismo y biotopo. Cada una tiene una escena nueva, cuatro alternativas de la misma familia y devolución por opción. Se cruzan temas solo si ayudan a explicar una confusión real: fotosíntesis y productores (Natur 4), solidificación (Science 2, etiqueta en euskera) y población/especie (Natur 2). El ítem de plantas usa el contraste de la propia unidad: no se añade terminología ajena solo por cumplir una cuota. Referencia curricular: [BOPV, Decreto 77/2023, Anexo III, Ciencias de la Naturaleza](https://www.euskadi.eus/bopv2/datos/2023/07/2303691a.pdf#page=204). La selección se coteja con las lecciones de Maisua; el número de términos no equivale a cobertura curricular.

```sh
# Tras npm ci, desde la raíz. Solo fuentes de la rama y casos sintéticos.
node --import tsx --test docs/p4/pilot.test.ts
node --import tsx docs/p4/preview.ts 1         # Cotejo ciego
node --import tsx docs/p4/preview.ts 1 --key   # Abrir la clave después
```

El número del comando solo cambia el orden de la vista. La prueba enumera las 24 permutaciones de cada pregunta (96 en total): en cada una, el índice guardado, el texto y su devolución permanecen juntos. Comprueba también un acierto y un error históricos sintéticos por ítem. No prueba eficacia con alumnado ni cambia el banco de la aplicación.

## Integración propuesta (no incluida)

1. **Archive vs. selección.** Añadir las versiones `term-v2/<lección>/<concepto>` al archivo de resolución por clave y separar la lista de preguntas elegibles. Cuando una versión esté aprobada, sacar su predecesora solo de sesiones nuevas. La consulta de un resultado anterior conserva pregunta, orden canónico y clave original. No modificar el array de opciones de `term/<lección>/<ordinal>` ni migrar su `picked`. El DOM puede mostrar A–D en otro orden pero el guardado usa el índice canónico, reutilizando P1. Mantener el orden de presentación durante cada intento y al reanudarlo.
2. **Consumidores.** Usar elegibilidad explícita en repaso nuevo/pendientes, juegos (`quizSet`), estudio por lección y reto semanal si se activa. Aceptar ambos prefijos de términos donde haya filtros de tipo. Revisar búsqueda/estadísticas y Flashcard Maker: que un fallo antiguo siga siendo interpretable pero no vuelva a entrar en sesiones nuevas por accidente. Un intento anterior pendiente se puede cerrar con su versión archivada; ya no se ofrece al iniciar otro.
3. **Progreso.** No traducir aciertos, errores, rachas ni fecha de repaso a una pregunta nueva. La nueva empieza sin resultado. Presentar resultados antiguos como tales; no sumar los dos como si midieran la misma pregunta. Retroceso: desactivar el piloto, conservar ambas claves y los intentos ya generados, no borrar registros.
4. **Cotejo antes de ampliar.** Una persona euskaldun con criterio de Natur resuelve sin clave, identifica el dato decisivo y justifica por qué se descartan las otras opciones. Comparar primero opciones sin enunciado para detectar pistas de longitud, forma o categoría; después validar que el enunciado ofrece información suficiente y una sola solución. Evitar preguntas que se soplen entre sí en una sesión corta. Las 96 permutaciones verifican correspondencia, no demuestran una distribución real en la interfaz. Siguiente paso: solo tras cotejo y aprobación, integrar el piloto limitado y verificar a 390 px acierto/error, reanudación, archivo e historial, sin abrir el resto del banco.
