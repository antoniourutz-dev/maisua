# Reto vivo · prototipo de 1.º ESO

La portada ofrece una materia protagonista y cinco ejercicios del banco existente, con explicación inmediata, progreso local y reintento de un fallo cada vez. Un reintento no cambia la cifra de aciertos a la primera. No hay cuentas, puntos, rachas, conexión a servicios, datos de alumnos ni sonido añadido. No añade ni cambia preguntas del banco.

- Semana del lunes al domingo en **Europe/Madrid**. Una visita conserva su bloque aunque llegue medianoche; al volver a la portada o recargar se abre la semana vigente. La caché local está separada por lunes. Si no se puede guardar, se avisa y se puede seguir practicando.
- Calendario de demostración de cuatro semanas con dos bloques distintos por materia (Euskara → Natur → Euskara → Natur). No se repiten IDs dentro del ciclo. El prototipo no afirma cubrir el currículo ni garantizar que una selección tan pequeña no se repita al iniciar otro ciclo.
- Las posiciones correctas rotan y guardamos el índice canónico, nunca la letra presentada. Tras revisar los packs #8/#9 con profesorado, ampliar el catálogo y curar cada bloque con dos preguntas de recuperación, dos de aplicación y una de transferencia. No mezclar ítems ambiguos ni distractores generados de glosarios. Validar también las nuevas etiquetas en euskera.
- **Desactivado por defecto.** Solo para pruebas en local: `VITE_MAISUA_WEEKLY_CHALLENGE=true npm run build` y `npm run preview`. Al compilar sin esa variable la portada no muestra el reto. No activar en Vercel ni fusionar/publicar sin autorización de David.
