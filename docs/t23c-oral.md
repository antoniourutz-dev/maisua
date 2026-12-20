# T23C · Oral: interfaz, presupuesto y aula

Rama de revisión. No desplegar la función, aplicar SQL, configurar credenciales ni
usar audio real. El comportamiento de la preview es **local por defecto**:
aviso anterior al micrófono, explicación para desbloquearlo, y grabación en
memoria. Para validar el camino opcional de envío, compilar **solo localmente**
con configuración ficticia y un proveedor simulado. No establecer el flag de
envío en el alojamiento de la preview.

## Controles
- La corrección no se activa por encontrar URL/clave pública. Cliente y servidor
  tienen interruptores nuevos, apagados por defecto. Habilitar el cliente nunca
  sustituye la habilitación y autorización del servidor. La grabación no se envía
  al terminar: se escucha localmente, se borra o se pulsa un botón independiente
  de envío. Pulsarlo no acredita consentimiento jurídico.
- La función solo acepta el texto curricular exacto para su idioma (65 modelos y
  dos controles). Valida WAV antes de reservar. TTS cacheado no consume reserva.
- Antes de toda llamada facturable no cacheada, el servidor reserva de forma
  atómica una llamada y coste en microeuros. El mismo libro mayor cubre STT y
  TTS y todos los procesos de la función en un proyecto. Si falta configuración
  o el libro mayor no responde, se deniega. El límite se reinicia a medianoche
  Europe/Madrid; una reserva no se devuelve tras fallo, timeout o cancelación.
  STT reserva 30 segundos y TTS reserva el tamaño UTF-8 del SSML completo;
  configurar tarifas conservadoras con IVA, cambio y redondeos cuando apliquen.
  No se registra IP, audio, texto ni usuario en el libro mayor. El primer rechazo
  por presupuesto del día emite un evento de log sin datos personales. No se
  habilita un canal de notificación ni se promete un aviso entregado.
- Un cupo global de llamadas en curso, con arrendamientos de 60 s, limita
  concurrencia entre procesos; cada proceso conserva un máximo de una llamada
  y la función conserva el límite existente por IP. Cuando se ocupa el cupo o
  se alcanza el tope, no hay reintento automático; queda la toma local para
  escucharla o borrarla. El presupuesto es para llamadas de esta función, no
  para otros servicios del recurso Azure ni cargos fijos de infraestructura.

## Aula (25 alumnos)
Todos pueden practicar a la vez en local, sin coste de voz en la nube. En F0
no planificar 25 correcciones simultáneas: escalonar una por turno, incluso
entre aulas, sin romper el límite de una llamada en curso. Como planificación,
25 tomas de hasta 30 s = hasta 12,5 min de audio reservado, no un tiempo de
espera garantizado ni una medición de rendimiento. Dos tomas: 25 min. Para un
centro de 10 aulas, una toma por persona: 125 min. Con una tarifa ilustrativa de
1–2 €/h, serían 0,21–0,42 € por aula o 2,08–4,17 € por centro, solo STT y sin
aplicar franquicia, impuestos ni coste fijo. El pase real exige tarifa contratada
verificada (Azure Speech France Central), franquicia vigente, precio de TTS,
tiempo facturable y carga simulada. [Tarifas Azure](https://azure.microsoft.com/en-us/pricing/details/speech/)
y [cuotas Azure](https://learn.microsoft.com/azure/ai-services/speech-service/speech-services-quotas-and-limits).

## Decisiones antes de cualquier activación
1. Identificar responsable, encargados y destinatarios (Supabase y Microsoft),
   base jurídica y procedimiento de familias/centro; si se usa consentimiento,
   revisar el [art. 7 LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a7) y documentar el proceso aplicable. La alternativa
   local no penaliza al alumno.
2. Verificar regiones reales (indicadas: Supabase París, Azure France Central),
   contratos, registros y retención verificable, canal para derechos y aviso
   definitivo para familias y alumnado. No afirmar que los proveedores borran
   el audio al cerrar ni que los datos nunca salen de una región sin evidencia.
3. Aprobar límites en llamadas y euros, concurrencia según plan, recurso
   dedicado o cobertura de otros consumos, y quién recibe el aviso de tope.
   No dar por hecho que la simulación prueba el importe real de la factura.
4. Definir acceso autenticado y autorizado por centro, con verificación del
   servidor. La clave pública y CORS no autentican personas ni centros.
   No activar el punto de entrada público existente con estos interruptores;
   el control de gasto limita exposición, no sustituye el control de acceso.
   Gemini, voz de menores y llamadas reales siguen fuera de la revisión.
5. Con evidencia de lo anterior, obtener autorización expresa sobre la preview
   firmada por Ku. No desplegar Edge Functions ni aplicar la migración en este PR.
