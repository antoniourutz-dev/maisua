import type { SubjectCourseContent } from '../types/subjects';

export const EDUCACION_FISICA_CONTENT: SubjectCourseContent = {
  id: 'educacion-fisica',
  language: 'castellano',
  supportsSpanishHelper: false,
  topics: [
    {
      id: 'ef-t1',
      number: 'BLOQUE 1',
      title: 'Calentamiento, capacidades físicas básicas y frecuencia cardíaca',
      summary:
        'Antes de cualquier esfuerzo necesitamos activar corazón, músculos y articulaciones con un calentamiento progresivo. Las 4 capacidades físicas básicas son Resistencia, Fuerza, Velocidad y Flexibilidad.',
      keyPoints: [
        'Calentamiento (10–15 min): movilidad articular → carrera suave → estiramientos dinámicos y juego de activación.',
        'Vuelta a la calma: bajar pulsaciones poco a poco y estirar suave al terminar.',
        'Frecuencia Cardíaca Máxima estimada (FCM) ≈ 220 − edad (a los 12 años: ~208 ppm).',
        'Zona aeróbica saludable (60%–80% de FCM): puedes hablar en frases cortas sin ahogarte mientras mejoras tu corazón.',
      ],
      examples: [
        {
          highlight: 'Medir tu pulso',
          content: 'Coloca los dedos índice y corazón en la muñeca o cuello durante 15 segundos y multiplica por 4.',
          note: 'Nunca uses el dedo pulgar porque tiene pulso propio y te confunde.',
        },
        {
          highlight: 'Las 4 capacidades',
          content: 'Correr 15 min (Resistencia) · Saltar a la comba fuerte (Fuerza) · Sprint de 30 m (Velocidad) · Llegar a la punta de los pies (Flexibilidad).',
          note: 'Todas se entrenan jugando y con progresión.',
        },
      ],
      trick:
        'R-F-V-F: Resistencia (aguantar), Fuerza (vencer peso), Velocidad (ir rápido), Flexibilidad (estirar amplio).',
      examTrap: {
        wrong: 'Para tomarte el pulso debes presionar fuerte con el dedo pulgar.',
        right: 'Se usan los dedos índice y corazón suavemente en la muñeca (radial) o cuello (carótida).',
        why: 'El pulgar tiene una arteria propia que puede mezclar tus latidos con los del dedo.',
      },
    },
    {
      id: 'ef-t2',
      number: 'BLOQUE 2',
      title: 'Salud postural, hidratación y primeros auxilios (Protocolo PAS 112)',
      summary:
        'Cuidar nuestra espalda al llevar mochila o levantar peso previene lesiones futuras. Y saber actuar ante un accidente deportivo mediante la técnica PAS y el teléfono de emergencias 112 salva vidas.',
      keyPoints: [
        'Mochila saludable: llevarla con las dos asas pegada a la espalda y que no supere el 10–15% de tu peso corporal.',
        'Levantar objetos pesados: flexionar las rodillas manteniendo la espalda recta, nunca doblar la zona lumbar.',
        'Protocolo PAS: 1º PROTEGER el lugar, 2º AVISAR al 112 indicando qué pasó y dónde, 3º SOCORRER sin mover a heridos graves.',
        'Hidratación: beber agua antes, durante y después del ejercicio, sin esperar a tener mucha sed.',
      ],
      examples: [
        {
          highlight: 'Llamada al 112',
          content: 'Gratuita en toda Europa, funciona incluso sin saldo: di lugar exacto, qué ha ocurrido y cuántas personas necesitan ayuda.',
          note: 'No cuelgues hasta que el operador te lo indique.',
        },
        {
          highlight: 'Esguince en clase',
          content: 'Detener la actividad, aplicar frío envuelto en tela (nunca hielo directo sobre la piel), elevar y avisar a la profesora.',
          note: 'Si hay dolor fuerte o deformidad, no forzar ni mover.',
        },
      ],
      trick:
        'PAS en orden estricto: P (Proteger primero para no haber otro herido) → A (Avisar 112) → S (Socorrer).',
      examTrap: {
        wrong: 'Ante un compañero caído en bicicleta, lo primero es levantarlo rápido de un tirón.',
        right: 'Primero protege la zona para evitar otro accidente, evalúa si responde y avisa al 112 sin moverlo si puede haber lesión de espalda o cabeza.',
        why: 'Mover bruscamente a alguien tras un golpe fuerte puede agravar una lesión cervical.',
      },
    },
    {
      id: 'ef-t3',
      number: 'BLOQUE 3',
      title: 'Dominios motrices, juego limpio y cultura vasca (Jolasa vs Jokoa)',
      summary:
        'En el currículo de Euskadi (Decreto 77/2023) practicamos deportes cooperativos, de oposición, de cancha dividida y juegos tradicionales vascos. Además distinguimos entre jugar por diversión (jolasa) y competir con reglas (jokoa).',
      keyPoints: [
        'Jolasa: juego libre y lúdico cuyo objetivo principal es disfrutar y relacionarse.',
        'Jokoa: juego reglado o deporte con marcador y competición (pelota vasca, sokatira, baloncesto).',
        'Deportes de cooperación-oposición: colaboras con tu equipo mientras te opones al rival (balonmano, fútbol, baloncesto, rugby tag).',
        'Fair Play (Juego limpio): respetar al árbitro, al rival, aceptar el error y garantizar la participación mixta e igualitaria.',
      ],
      examples: [
        {
          highlight: 'Herri Kirolak en clase',
          content: 'Sokatira (fuerza en equipo), lokotx-biltzea (velocidad recogiendo mazorcas) y pelota a mano (coordinación ojo-mano).',
          note: 'Patrimonio motriz y cultural de Euskadi.',
        },
        {
          highlight: 'Deporte inclusivo',
          content: 'Goalball (balón con cascabeles para personas con discapacidad visual) o baloncesto en silla.',
          note: 'El deporte es un derecho para todas las personas.',
        },
      ],
      trick:
        'JOLASA = diversión libre («jolas»). JOKOA = competición reglada con marcador («joko»).',
      examTrap: {
        wrong: 'Los deportes de equipo solo sirven para ganar y los que menos saben deben quedarse sin balón.',
        right: 'En Educación Física la cooperación, pasar el balón a todo el equipo y el respeto valen más que el marcador.',
        why: 'El objetivo educativo es mejorar juntos en un entorno seguro e inclusivo.',
      },
    },
    {
      id: 'ef-t4',
      number: 'BLOQUE 4',
      title: 'Orientación en la naturaleza y expresión corporal',
      summary:
        'Moverse en el medio natural (montes, parques y playas de Euskadi) exige saber leer un mapa con brújula y dejar cero residuos. La expresión corporal usa el ritmo, el gesto y las danzas (como euskal dantzak) para comunicar emociones.',
      keyPoints: [
        'Brújula: la aguja imantada roja siempre señala al Norte magnético.',
        'Orientar el mapa: girar el plano hasta que el Norte del mapa coincida con el Norte de la brújula.',
        'Senderismo responsable: seguir senderos marcados (PR amarillos/blancos, GR rojos/blancos) y llevarte tu basura.',
        'Expresión corporal: combina espacio, tiempo (ritmo) e intensidad para contar historias sin palabras.',
      ],
      examples: [
        {
          highlight: 'Marcas de montaña',
          content: 'Dos rayas paralelas (blanca y roja = GR Gran Recorrido; blanca y amarilla = PR Pequeño Recorrido). Una cruz «X» indica dirección equivocada.',
          note: 'Las verás en Gorbeia, Pagasarri, Ulia o Urkiola.',
        },
        {
          highlight: 'Danza y ritmo',
          content: 'Una coreografía grupal o un fandango / arin-arin desarrollan coordinación, escucha musical y cooperación.',
          note: 'La música y el movimiento entrenan cerebro y cuerpo a la vez.',
        },
      ],
      trick:
        'Rojo de la brújula = Norte. Si el mapa mira al Norte, derecha del mapa = tu derecha en la vida real.',
      examTrap: {
        wrong: 'La aguja roja de la brújula apunta hacia donde yo quiero ir.',
        right: 'La aguja roja señala siempre al Norte magnético; tú giras el mapa para orientarte.',
        why: 'El campo magnético terrestre atrae la aguja imantada hacia el Norte.',
      },
    },
  ],
  flashcards: [
    {
      id: 'ef-f1',
      category: 'Salud',
      front: '¿Cuáles son las 4 capacidades físicas básicas?',
      hint: 'R - F - V - F',
      back: 'Resistencia, Fuerza, Velocidad y Flexibilidad.',
    },
    {
      id: 'ef-f2',
      category: 'Pulso',
      front: '¿Cómo se calcula la Frecuencia Cardíaca Máxima aproximada?',
      hint: 'Una resta sencilla con tu edad',
      back: 'FCM ≈ 220 − edad. Para 12 años son unas 208 pulsaciones por minuto.',
    },
    {
      id: 'ef-f3',
      category: 'Primeros Auxilios',
      front: '¿Qué significan las siglas PAS en primeros auxilios?',
      hint: '3 pasos siempre en orden',
      back: 'Proteger (la zona), Avisar (al 112) y Socorrer (ayudar con seguridad).',
    },
    {
      id: 'ef-f4',
      category: 'Postura',
      front: '¿Cómo debemos levantar una caja pesada del suelo?',
      hint: 'Cuida tus vértebras lumbares',
      back: 'Flexionando las rodillas, acercando la carga al cuerpo y manteniendo la espalda recta.',
    },
    {
      id: 'ef-f5',
      category: 'Euskadi',
      front: '¿Qué diferencia a «jolasa» de «jokoa»?',
      hint: 'Diversión libre vs. competición reglada',
      back: 'Jolasa es jugar por puro placer sin marcador estricto; jokoa es el juego reglado o deporte competitivo.',
    },
    {
      id: 'ef-f6',
      category: 'Orientación',
      front: '¿Qué indica una «X» pintada en un sendero de montaña?',
      hint: 'Señalización PR / GR',
      back: 'Dirección equivocada: no debes seguir por ese desvío.',
    },
    {
      id: 'ef-f7',
      category: 'Calentamiento',
      front: '¿Para qué sirve la vuelta a la calma al acabar la clase de EF?',
      hint: 'Al revés que el calentamiento',
      back: 'Para bajar las pulsaciones de forma progresiva, relajar los músculos y evitar mareos o sobrecargas.',
    },
    {
      id: 'ef-f8',
      category: 'Emergencias',
      front: '¿Cuál es el número único gratuito de emergencias en Euskadi y toda Europa?',
      hint: 'Tres cifras muy fáciles',
      back: 'El 112 (SOS Deiak en Euskadi).',
    },
  ],
  practices: [
    {
      id: 'ef-p1',
      topicTitle: 'Frecuencia cardíaca',
      prompt: 'Te tomas el pulso durante 15 segundos tras trotar y cuentas 35 latidos. ¿Cuántas pulsaciones por minuto (ppm) tienes?',
      hint: 'Un minuto tiene 4 bloques de 15 segundos (× 4).',
      options: ['70 ppm', '105 ppm', '140 ppm', '175 ppm'],
      correctIndex: 2,
      explanation: '35 × 4 = 140 ppm, una excelente zona aeróbica saludable para una persona de 12 años.',
    },
    {
      id: 'ef-p2',
      topicTitle: 'Protocolo PAS',
      prompt: 'En una excursión en bici, un compañero cae en medio de un camino donde vienen más ciclistas. ¿Qué haces en PRIMER lugar?',
      hint: 'La P de PAS va antes que la A y la S.',
      options: [
        'Proteger la zona señalizando para que no le atropellen otros ciclistas.',
        'Moverlo rápidamente sin preguntarle si le duele la espalda.',
        'Irte a buscar agua y dejarlo solo.',
        'Darle un refresco azucarado.',
      ],
      correctIndex: 0,
      explanation: 'Lo primero siempre es PROTEGER el entorno para evitar nuevos accidentes; después AVISAR (112) y SOCORRER.',
    },
    {
      id: 'ef-p3',
      topicTitle: 'Capacidades físicas',
      prompt: 'Un partido de sokatira (tirar de la cuerda en equipo) trabaja principalmente...',
      hint: 'Vences una gran resistencia muscular.',
      options: ['La flexibilidad', 'La fuerza (y cooperación)', 'La orientación con brújula', 'El equilibrio sobre un pie'],
      correctIndex: 1,
      explanation: 'La sokatira desarrolla la fuerza muscular y la coordinación rítmica de todo el equipo.',
    },
    {
      id: 'ef-p4',
      topicTitle: 'Higiene postural',
      prompt: 'Si pesas 45 kg, ¿cuál es el peso máximo recomendado para tu mochila escolar?',
      hint: 'Entre el 10% y el 15% de tu peso corporal.',
      options: ['Hasta 4,5 – 6,5 kg llevada en ambos hombros', '15 kg en un solo hombro', '20 kg con las asas muy sueltas', 'El peso no importa a los 12 años'],
      correctIndex: 0,
      explanation: 'Superar el 10–15% del peso corporal o colgarla de un solo hombro provoca dolores de espalda.',
    },
    {
      id: 'ef-p5',
      topicTitle: 'Orientación',
      prompt: 'Al usar una brújula en el monte, ¿qué señala siempre la punta roja de la aguja?',
      hint: 'Punto cardinal de referencia.',
      options: ['El punto más alto de la montaña', 'El Norte magnético', 'El camino más corto al autobús', 'El Este donde sale el Sol'],
      correctIndex: 1,
      explanation: 'La aguja imantada siempre se alinea hacia el Norte magnético de la Tierra.',
    },
    {
      id: 'ef-p6',
      topicTitle: 'Jolasa vs Jokoa',
      prompt: '¿Qué deporte tradicional vasco consiste en recoger mazorcas (lokotxak) a toda velocidad y meterlas en una cesta?',
      hint: 'Trabaja velocidad y agilidad.',
      options: ['Lokotx-biltzea', 'Sokatira', 'Aizkolaritza', 'Estropadak'],
      correctIndex: 0,
      explanation: 'Lokotx-biltzea es una prueba clásica de Herri Kirolak centrada en la velocidad y cambios de dirección.',
    },
  ],
  quiz: [
    {
      id: 'ef-q1',
      prompt: '¿Cuál NO es una de las 4 capacidades físicas básicas?',
      options: ['Resistencia', 'Fuerza', 'Flexibilidad', 'Puntería'],
      correctIndex: 3,
      explanation: 'Las 4 capacidades físicas básicas son Resistencia, Fuerza, Velocidad y Flexibilidad.',
    },
    {
      id: 'ef-q2',
      prompt: '¿Qué dedos debes usar para tomarte el pulso correctamente?',
      options: ['El pulgar y el meñique', 'Índice y corazón', 'Solo el pulgar', 'Toda la palma'],
      correctIndex: 1,
      explanation: 'Se usan índice y corazón porque el pulgar tiene latido propio.',
    },
    {
      id: 'ef-q3',
      prompt: 'En el protocolo PAS de primeros auxilios, la «A» significa...',
      options: ['Abrazar', 'Avisar (al 112)', 'Acelerar', 'Aplaudir'],
      correctIndex: 1,
      explanation: 'PAS = Proteger, Avisar (112) y Socorrer.',
    },
    {
      id: 'ef-q4',
      prompt: 'Para un alumno de 12 años (FCM ≈ 208 ppm), correr a 145 ppm equivale aproximadamente a...',
      options: [
        'Reposo total',
        'Zona aeróbica saludable (~70% FCM)',
        'Por encima de su máximo',
        'Sueño profundo',
      ],
      correctIndex: 1,
      explanation: '145 / 208 ≈ 70%, justo en el centro de la zona aeróbica saludable (60%–80%).',
    },
    {
      id: 'ef-q5',
      prompt: 'En un sendero de montaña vasco, dos líneas paralelas blanca y amarilla señalizan un...',
      options: ['Sendero de Pequeño Recorrido (PR)', 'Peligro de derrumbe', 'Carretera para coches', 'Dirección prohibida'],
      correctIndex: 0,
      explanation: 'Blanco y amarillo = PR (Pequeño Recorrido, menos de 50 km); blanco y rojo = GR (Gran Recorrido).',
    },
    {
      id: 'ef-q6',
      prompt: 'El baloncesto, el balonmano y el fútbol pertenecen al dominio motriz de...',
      options: ['Acciones individuales', 'Cooperación-oposición en equipo', 'Expresión artística libre', 'Orientación en montaña'],
      correctIndex: 1,
      explanation: 'Cooperas con tus compañeros mientras te opones al equipo rival en un espacio compartido.',
    },
  ],
  quickRounds: [
    {
      id: 'ef-r1',
      statement: 'Un buen calentamiento ayuda a prevenir lesiones musculares y articulares.',
      isTrue: true,
      explanation: '¡Exacto! Aumenta la temperatura muscular y prepara el corazón.',
    },
    {
      id: 'ef-r2',
      statement: 'Llevar la mochila colgada de un solo hombro es igual de sano que llevarla en los dos.',
      isTrue: false,
      explanation: '¡Trampa! Desequilibra la columna y sobrecarga un lado de la espalda.',
    },
    {
      id: 'ef-r3',
      statement: 'El teléfono 112 (SOS Deiak) es gratuito y funciona en toda la Unión Europea.',
      isTrue: true,
      explanation: '¡Correcto! Recuérdalo siempre junto al orden PAS.',
    },
    {
      id: 'ef-r4',
      statement: 'La vuelta a la calma consiste en parar en seco y sentarse justo después de un sprint máximo.',
      isTrue: false,
      explanation: '¡Falso! Hay que caminar suave unos minutos y estirar para recuperar progresivamente.',
    },
    {
      id: 'ef-r5',
      statement: 'La aguja roja de la brújula apunta al Norte magnético.',
      isTrue: true,
      explanation: '¡Muy bien! Así orientamos el mapa en la montaña.',
    },
    {
      id: 'ef-r6',
      statement: 'En Educación Física debemos hidratarnos solo cuando ya nos duele la cabeza de sed.',
      isTrue: false,
      explanation: '¡Trampa! La sed llega cuando ya empieza la deshidratación; bebe sorbos pequeños antes, durante y después.',
    },
  ],
};

export const PLASTICA_CONTENT: SubjectCourseContent = {
  id: 'plastica',
  language: 'castellano',
  supportsSpanishHelper: false,
  topics: [
    {
      id: 'pl-t1',
      number: 'BLOQUE 1',
      title: 'Elementos del lenguaje visual: punto, línea, plano y textura',
      summary:
        'Toda imagen —desde un cuadro hasta un manga o un cartel— se construye combinando cuatro ladrillos básicos: el punto, la línea, el plano (forma) y la textura.',
      keyPoints: [
        'El punto: unidad mínima; si agrupas puntos creas volumen y sombreado (puntillismo).',
        'La línea: punto en movimiento. Horizontales transmiten calma; verticales, estabilidad; diagonales, acción y velocidad.',
        'El plano: superficie cerrada (geométrica como triángulo/círculo u orgánica como una nube o una hoja).',
        'Textura: aspecto de la superficie (táctil si se nota al tocar, visual si solo se dibuja o fotografía).',
      ],
      examples: [
        {
          highlight: 'Líneas cinéticas en cómic',
          content: 'Las rayas diagonales detrás de un personaje corriendo hacen sentir velocidad sin mover el papel.',
          note: 'Recurso clásico del manga y el cómic europeo.',
        },
        {
          highlight: 'Textura natural vs. artificial',
          content: 'Corteza de roble (natural táctil) frente a una pared de ladrillo impresa en un póster (artificial visual).',
          note: 'Fíjate en si puedes sentir el relieve con los dedos.',
        },
      ],
      trick:
        'Horizontal = paz (el mar). Vertical = fuerza (un árbol). Diagonal = movimiento (un rayo).',
      examTrap: {
        wrong: 'Una foto de una piedra rugosa en una revista tiene textura táctil.',
        right: 'Tiene textura VISUAL: la ves rugosa, pero al tocar el papel está liso.',
        why: 'La textura táctil es real en 3D; la visual solo imita el relieve mediante luz y sombra.',
      },
    },
    {
      id: 'pl-t2',
      number: 'BLOQUE 2',
      title: 'Teoría del color: primarios, secundarios, complementarios y temperatura',
      summary:
        'En pintura (mezcla sustractiva de pigmentos) existen 3 colores primarios que no se obtienen mezclando otros: cian, magenta y amarillo. Al combinarlos nace todo el círculo cromático.',
      keyPoints: [
        'En el modelo sustractivo ideal CMY, los primarios son cian, magenta y amarillo. En el modelo aditivo de luz RGB son rojo, verde y azul.',
        'Secundarios (mezcla de 2 primarios): cian + amarillo → verde, magenta + amarillo → rojo y cian + magenta → azul, en el modelo ideal.',
        'Los complementarios dependen del modelo. En CMY: cian–rojo, magenta–verde y amarillo–azul. En el círculo tradicional RYB: rojo–verde, amarillo–violeta y azul–naranja.',
        'Temperatura: colores cálidos (amarillos, naranjas, rojos → cercanía, energía) y fríos (azules, verdes, violetas → calma, profundidad).',
      ],
      examples: [
        {
          highlight: 'Contraste en carteles',
          content: 'En el círculo tradicional RYB, amarillo y violeta son complementarios. Para un cartel, un amarillo claro sobre violeta oscuro también contrasta por luminosidad.',
          note: 'Muy usado en portadas de cine y diseño gráfico.',
        },
        {
          highlight: 'Cálidos vs. Fríos',
          content: 'Un atardecer en verano usa tonos cálidos; un paisaje nevado usa tonos fríos.',
          note: 'El color cambia la emoción de una escena en un segundo.',
        },
      ],
      trick:
        'Complementarios = «los opuestos se atraen y vibran juntos» en el círculo cromático.',
      examTrap: {
        wrong: 'Al mezclar todos los colores de témpera juntos obtienes luz blanca.',
        right: 'Mezclando pigmentos (mezcla sustractiva) obtienes un tono oscuro/negro; el blanco solo sale mezclando LUCES (RGB).',
        why: 'Los pigmentos absorben luz (restan), mientras que las pantallas emiten luz (suman).',
      },
    },
    {
      id: 'pl-t3',
      number: 'BLOQUE 3',
      title: 'Geometría plana y trazados fundamentales de dibujo técnico',
      summary:
        'Con regla, escuadra, cartabón y compás trazamos figuras exactas para arquitectura, diseño y arte: paralelas, perpendiculares, mediatriz, bisectriz y polígonos regulares.',
      keyPoints: [
        'Rectas paralelas: nunca se cortan; rectas perpendiculares: se cortan formando 4 ángulos rectos de 90°.',
        'Mediatriz de un segmento: recta perpendicular que pasa exactamente por su punto medio (se traza con compás).',
        'Bisectriz de un ángulo: semirrecta que divide el ángulo en dos mitades exactas.',
        'Escuadra (ángulos 90°, 45°, 45°) y cartabón (90°, 60°, 30°): deslizándolos juntos dibujas paralelas perfectas.',
      ],
      examples: [
        {
          highlight: 'Hexágono con compás',
          content: 'El lado de un hexágono regular mide exactamente lo mismo que el radio de la circunferencia que lo contiene.',
          note: 'Basta llevar el radio 6 veces alrededor del círculo.',
        },
        {
          highlight: 'Simetría axial',
          content: 'Como las alas de una mariposa o la fachada del Museo Guggenheim reflejada en la ría de Bilbao.',
          note: 'Un eje divide la composición en dos partes equilibradas.',
        },
      ],
      trick:
        'MEDIA-triz = parte un segmento por la «MEDIA» (mitad). BI-sectriz = parte un ángulo en «BI» (dos) partes iguales.',
      examTrap: {
        wrong: 'La mediatriz se usa para dividir un ángulo en dos mitades.',
        right: 'La mediatriz divide un SEGMENTO; la que divide un ÁNGULO es la bisectriz.',
        why: 'Es el despiste nº 1 en exámenes de dibujo técnico de 1º ESO.',
      },
    },
    {
      id: 'pl-t4',
      number: 'BLOQUE 4',
      title: 'Lenguaje audiovisual: planos de cine, ángulos y cómic',
      summary:
        'En cine, fotografía y cómic, dónde colocas la cámara cambia totalmente lo que siente el espectador. Cada tipo de plano y ángulo cuenta una historia distinta.',
      keyPoints: [
        'Plano General (PG): muestra el escenario completo y sitúa dónde ocurre la acción.',
        'Plano Entero (PE) y Plano Americano (PA): muestran al personaje entero o desde las rodillas (muy típico del western).',
        'Plano Medio (PM): corta por la cintura; ideal para diálogos y gestos de manos.',
        'Primer Plano (PP) y Plano Detalle (PD): rostro para mostrar emociones intensas, o un objeto clave (una llave, un ojo).',
        'Ángulos: Picado (desde arriba → empequeñece/hace frágil), Contrapicado (desde abajo → engrandece/hace poderoso).',
      ],
      examples: [
        {
          highlight: 'Contrapicado heroico',
          content: 'Cuando una superheroína aterriza y la cámara mira desde el suelo hacia arriba, parece gigante e invencible.',
          note: 'Ángulo contrapicado = poder y grandeza.',
        },
        {
          highlight: 'Storyboard de cómic',
          content: 'Viñetas + bocadillos (globos de diálogo o pensamiento) + onomatopeyas («¡CRACK!», «¡ZAS!»).',
          note: 'Antes de rodar una película, el equipo dibuja el storyboard.',
        },
      ],
      trick:
        'Pi-CADO = cámara mirando hacia abajo (en picado, como un pájaro). CONTRA-picado = cámara en el suelo mirando hacia arriba.',
      examTrap: {
        wrong: 'El ángulo picado hace que el personaje parezca un gigante poderoso.',
        right: 'El picado (desde arriba) hace al personaje más pequeño o vulnerable; el contrapicado lo engrandece.',
        why: 'Mirar desde arriba psicológicamente empequeñece al sujeto.',
      },
    },
  ],
  flashcards: [
    {
      id: 'pl-f1',
      category: 'Elementos',
      front: '¿Qué sensación transmiten las líneas diagonales en una composición?',
      hint: 'Piensa en un rayo o una carrera',
      back: 'Dinamismo, acción, velocidad y tensión visual.',
    },
    {
      id: 'pl-f2',
      category: 'Color',
      front: '¿Cuáles son los 3 colores primarios en pigmento (pintura)?',
      hint: 'Siglas CMY',
      back: 'cian, magenta y amarillo.',
    },
    {
      id: 'pl-f3',
      category: 'Color',
      front: '¿Qué son dos colores complementarios?',
      hint: 'Mira el círculo cromático frente a frente',
      back: 'Colores situados en extremos opuestos del círculo de referencia. Amarillo y azul son complementarios en CMY; amarillo y violeta, en RYB.',
    },
    {
      id: 'pl-f4',
      category: 'Geometría',
      front: '¿Qué diferencia a la mediatriz de la bisectriz?',
      hint: 'Segmento vs. Ángulo',
      back: 'La mediatriz divide un segmento perpendicularmente en 2 mitades; la bisectriz divide un ángulo en 2 ángulos iguales.',
    },
    {
      id: 'pl-f5',
      category: 'Cine',
      front: '¿Para qué sirve principalmente un Primer Plano (PP)?',
      hint: 'Encuadra rostro y hombros',
      back: 'Para expresar con fuerza las emociones, gestos y sentimientos de un personaje.',
    },
    {
      id: 'pl-f6',
      category: 'Cine',
      front: '¿Qué efecto psicológico produce un ángulo contrapicado?',
      hint: 'Cámara abajo mirando hacia arriba',
      back: 'Engrandece al personaje y le da sensación de poder, heroísmo o superioridad.',
    },
    {
      id: 'pl-f7',
      category: 'Textura',
      front: '¿Qué diferencia hay entre textura táctil y textura visual?',
      hint: 'Dedos vs. ojos',
      back: 'La táctil tiene relieve real perceptible al tacto; la visual es lisa (papel o pantalla) y solo imita relieve a la vista.',
    },
    {
      id: 'pl-f8',
      category: 'Cómic',
      front: '¿Qué es una onomatopeya en un cómic?',
      hint: '«¡BOOM!», «¡SPLASH!»',
      back: 'Una palabra dibujada que imita visualmente un sonido real dentro de la viñeta.',
    },
  ],
  practices: [
    {
      id: 'pl-p1',
      topicTitle: 'Teoría del color',
      prompt: 'Si mezclas témpera Cian con témpera Amarilla a partes iguales, ¿qué color secundario obtienes?',
      hint: 'Piensa en el color de un prado.',
      options: ['Violeta', 'Verde', 'Naranja', 'Magenta'],
      correctIndex: 1,
      explanation: 'Cian + Amarillo = Verde (color secundario de la síntesis sustractiva).',
    },
    {
      id: 'pl-p2',
      topicTitle: 'Colores cálidos y fríos',
      prompt: 'Quieres diseñar un cartel de un festival de surf en Zarautz que transmita frescor y calma marina. ¿Qué gama eliges?',
      hint: 'Agua, cielo y vegetación.',
      options: ['Gama fría (azules, turquesas y verdes)', 'Gama cálida intensa (rojos y naranjas)', 'Solo blanco y negro', 'Solo marrones oscuros'],
      correctIndex: 0,
      explanation: 'Los colores fríos (azules, cianes, verdes) evocan agua, frescor y tranquilidad.',
    },
    {
      id: 'pl-p3',
      topicTitle: 'Geometría plana',
      prompt: '¿Qué trazado debes realizar con el compás para encontrar el punto medio exacto de un segmento AB?',
      hint: 'Lleva la palabra «media».',
      options: ['La bisectriz', 'La mediatriz', 'Un óvalo', 'Una espiral'],
      correctIndex: 1,
      explanation: 'La mediatriz es la recta perpendicular que corta al segmento justo por su punto medio.',
    },
    {
      id: 'pl-p4',
      topicTitle: 'Planos audiovisuales',
      prompt: 'Un director quiere mostrar la lágrima cayendo por la mejilla de la protagonista. ¿Qué plano utiliza?',
      hint: 'Muy cercano al rostro o a un detalle.',
      options: ['Plano General', 'Plano Entero', 'Primer Plano / Primerísimo Primer Plano', 'Plano Americano'],
      correctIndex: 2,
      explanation: 'El Primer Plano y el Primerísimo Primer Plano capturan la emoción íntima del rostro.',
    },
    {
      id: 'pl-p5',
      topicTitle: 'Ángulos de cámara',
      prompt: 'Para que un personaje parezca pequeño, asustado o indefenso en una escena, ¿qué ángulo de cámara se usa?',
      hint: 'La cámara lo mira desde arriba.',
      options: ['Contrapicado', 'Picado', 'Normal a la altura de los ojos', 'Plano detalle'],
      correctIndex: 1,
      explanation: 'El ángulo picado (desde arriba hacia abajo) reduce visualmente al sujeto y transmite vulnerabilidad.',
    },
    {
      id: 'pl-p6',
      topicTitle: 'Lenguaje visual',
      prompt: '¿Qué tipo de líneas predominan en un paisaje marino tranquilo al atardecer?',
      hint: 'Mira la línea del horizonte.',
      options: ['Líneas horizontales', 'Líneas en zigzag muy agudas', 'Líneas diagonales cruzadas', 'Espirales apretadas'],
      correctIndex: 0,
      explanation: 'Las líneas horizontales transmiten calma, estabilidad y reposo visual.',
    },
  ],
  quiz: [
    {
      id: 'pl-q1',
      prompt: 'En el modelo sustractivo ideal CMY, ¿qué color se obtiene al mezclar magenta y amarillo?',
      options: ['Verde', 'Azul', 'Rojo', 'Cian'],
      correctIndex: 2,
      explanation: 'En el modelo CMY ideal, el magenta absorbe el verde y el amarillo absorbe el azul: queda el rojo.',
    },
    {
      id: 'pl-q2',
      prompt: 'En el círculo tradicional RYB, ¿cuál es el complementario del amarillo?',
      options: ['Naranja', 'Violeta', 'Verde claro', 'Blanco'],
      correctIndex: 1,
      explanation: 'En el círculo tradicional RYB, el violeta queda enfrente del amarillo. En CMY el par sería amarillo–azul.',
    },
    {
      id: 'pl-q3',
      prompt: 'La recta que divide un ángulo en dos ángulos iguales se llama...',
      options: ['Mediatriz', 'Bisectriz', 'Hipotenusa', 'Tangente'],
      correctIndex: 1,
      explanation: 'La bisectriz parte un ángulo por la mitad exacta.',
    },
    {
      id: 'pl-q4',
      prompt: '¿Qué plano cinematográfico corta a los personajes por las rodillas?',
      options: ['Plano General', 'Plano Americano', 'Plano Detalle', 'Primer Plano'],
      correctIndex: 1,
      explanation: 'El Plano Americano encuadra de rodillas hacia arriba (nació en el cine del oeste).',
    },
    {
      id: 'pl-q5',
      prompt: 'Si colocas la cámara muy abajo mirando hacia arriba a un jugador de baloncesto, haces un...',
      options: ['Picado', 'Contrapicado', 'Plano cenital', 'Plano neutro'],
      correctIndex: 1,
      explanation: 'El contrapicado engrandece y da fuerza a la figura.',
    },
    {
      id: 'pl-q6',
      prompt: '¿Cuáles son los ángulos de una escuadra estándar de dibujo técnico?',
      options: ['90°, 60° y 30°', '90°, 45° y 45°', '60°, 60° y 60°', '100°, 40° y 40°'],
      correctIndex: 1,
      explanation: 'La escuadra es un triángulo rectángulo isósceles (90°, 45°, 45°); el cartabón tiene 90°, 60°, 30°.',
    },
  ],
  quickRounds: [
    {
      id: 'pl-r1',
      statement: 'Las líneas diagonales transmiten dinamismo y movimiento.',
      isTrue: true,
      explanation: '¡Exacto! Por eso abundan en carteles deportivos y cómics de acción.',
    },
    {
      id: 'pl-r2',
      statement: 'La mediatriz sirve para dividir un ángulo en dos partes iguales.',
      isTrue: false,
      explanation: '¡Trampa clásica! La mediatriz divide segmentos; para ángulos se usa la bisectriz.',
    },
    {
      id: 'pl-r3',
      statement: 'Los colores cálidos (amarillo, naranja, rojo) transmiten energía y cercanía.',
      isTrue: true,
      explanation: '¡Correcto! Y los fríos (azul, verde, violeta) transmiten calma y lejanía.',
    },
    {
      id: 'pl-r4',
      statement: 'Un Plano General encuadra únicamente el ojo de una persona.',
      isTrue: false,
      explanation: '¡Falso! Eso sería un Plano Detalle; el Plano General muestra el paisaje o escenario entero.',
    },
    {
      id: 'pl-r5',
      statement: 'El ángulo contrapicado (desde abajo) hace que un personaje parezca más poderoso.',
      isTrue: true,
      explanation: '¡Muy bien! Se usa muchísimo con héroes y monumentos.',
    },
    {
      id: 'pl-r6',
      statement: 'En pintura, Cian + Magenta da color Violeta.',
      isTrue: true,
      explanation: '¡Sí! Es uno de los tres colores secundarios del círculo cromático.',
    },
  ],
};
