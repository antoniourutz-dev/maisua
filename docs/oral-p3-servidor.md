# Maisua · P3 · evaluación oral, lado servidor

Estado: **propuesta de rama**, no aplicada a Supabase, no activada ni probada contra Azure. La interfaz (aviso antes del micrófono y práctica libre inicial) se revisa por separado.

## Qué cierra

- POST conserva el contrato actual (`audio`, `referenceText`, `language`). Solo pasan 66 pares frase/idioma fijos en inglés británico y francés de Francia: los 65 del catálogo de síntesis y la referencia francesa del control de omisión. La referencia inglesa de ese control ya está en el catálogo. Se admite equivalencia Unicode NFC, pero se envían a Azure la frase y el idioma del catálogo, nunca los que se recibieron directamente.
- Recibe un solo WAV PCM mono de 16 kHz/16 bits de hasta 30 s. Limita la lectura real del multipart a 1 MB y a 5 s; no depende del encabezado de tamaño. No se gasta un permiso en solicitudes inválidas.
- GET sigue limitado al modelo de catálogo. Un acierto de caché no usa Azure ni consume un permiso. La caché guarda solo voces sintéticas del catálogo, hasta que se recicle el proceso; nunca voz del alumno.
- Ante un fallo de reserva, no se llama a Azure. No hay reintentos ni devolución del permiso: así también se cuentan errores o cancelaciones una vez reservado.
- El origen permitido es CORS, no autenticación. La clave publicable identifica el proyecto, no al alumno. El límite global puede agotarse antes si un cliente usa toda la oferta: no identifica usuarios ni garantiza un cupo por persona. No se guardan IP, huellas ni identificadores. No activar para menores ni para acceso no controlado mientras falten revisión y un mecanismo de acceso apropiado. El SSO de la web no protege por sí solo un endpoint aparte de Supabase.

## Límites y alerta

Una fila privada de PostgreSQL, bloqueada durante cada reserva, contabiliza conjuntamente las llamadas nuevas de evaluación y síntesis. Los topes UTC son **12/minuto, 80/día y 480/mes** para todos los procesos. Los límites son ventanas fijas, no una media móvil. El mes se reinicia a las 00:00 UTC del día 1. En el permiso **384** se registra en Edge Logs un evento sin datos personales, `maisua_voice_quota_monthly_80_percent`, una vez por mes. **Es un evento de registro, no una notificación enviada**. Antes de activar, el responsable debe comprobar que recibe la alerta mediante los medios ya autorizados, sin dar de alta ni contratar servicios en esta tarea.

Si todas las reservas de un mes fueran clips de 30 s, el máximo de audio **enviado** por esta función sería 4 h. Las reservas compartidas no limitan el consumo de otros clientes del recurso ni son un tope de factura. El plan F0 del recurso debe comprobarse y conservarse por separado. [Cuotas de Azure Speech](https://learn.microsoft.com/azure/ai-services/speech-service/speech-services-quotas-and-limits) · [Precios/F0](https://azure.microsoft.com/en-us/pricing/details/speech/) · [Azure Cost Management: los presupuestos no cortan el consumo](https://learn.microsoft.com/en-us/azure/cost-management/costs/tutorial-acm-create-budgets).

## Retención y región

- Maisua no persiste audio, transcripción ni puntuación en este flujo del servidor o en el contador. WAV y respuesta se usan para la solicitud. La respuesta de evaluación lleva `Cache-Control: no-store`. El contador solo conserva una fila agregada con el ciclo vigente y reemplaza los contadores de periodos vencidos al siguiente uso aceptado. Las retenciones de registros de infraestructura no se verificaron.
- Solo se autoriza el endpoint regional `francecentral` para Azure Speech en esta propuesta. Eso **no acredita** la ubicación de Supabase, Vercel o los logs, ni verifica la configuración real de Azure. Microsoft documenta el tratamiento sin almacenamiento de audio en la [evaluación de pronunciación en tiempo real](https://learn.microsoft.com/en-us/legal/cognitive-services/speech-service/speech-to-text/data-privacy-security). Esta función no solicita audio logging. Antes de activar: comprobar región, SKU, condiciones de tratamiento y diagnósticos del recurso, región/registros de la infraestructura y configurar el aviso según lo comprobado.
- No se menciona una región global única ni se promete retención cero de todos los proveedores. Los scores son orientativos, no una calificación oficial.

## Revisión y eventual activación (no ejecutar sin el sí expreso de David)

1. Cotejar el código con UI P3 y repetir `npm run lint`, `npm test` y `npm run build`. En una base **desechable y local** comprobar `supabase/tests/maisua_voice_quota_check.sql` tras aplicar la migración de la rama. No ejecutar el SQL de prueba en una base compartida.
2. Firmas por separado de Diov y Ku y comprobar la configuración anterior con el responsable. Planificar el control de acceso para usuarios reales. No usar menores como muestra. La preview web no ejecuta la migración, ni prueba la Edge Function ni autoriza a invocar la función de producción.
3. En caso de sí posterior y solo en el entorno acordado: revisar la migración y el acceso de la Data API a la RPC. Mantener `MAISUA_ORAL_AZURE_ENABLED` sin configurar (o distinto de `true`) hasta comprobar las dependencias y el aviso. La RPC requiere la [clave de servidor que Supabase inyecta](https://supabase.com/docs/guides/functions/secrets), solo en el runtime. Si no está disponible, falla cerrado. No copiar, leer ni publicar valores desde esta tarea. `ALLOWED_ORIGINS` requiere orígenes HTTPS exactos y `AZURE_SPEECH_REGION` debe indicar explícitamente France Central. Validar que la práctica libre sigue funcionando con Azure apagado.
4. Si hay que volver atrás, desactivar primero la función externa con el interruptor. La web y sus prácticas locales se mantienen. No borrar la fila ni rebajar límites sin nueva revisión.
