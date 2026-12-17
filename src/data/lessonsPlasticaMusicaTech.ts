import type { SubjectLessonEnrichment } from '../types/subjects';

export const PLASTICA_MUSICA_TECH_LESSONS: SubjectLessonEnrichment[] = [
  /* ============================================================
     EDUCACIÓN PLÁSTICA, VISUAL Y AUDIOVISUAL (Castellano)
     ============================================================ */
  {
    topicId: 'pl-t1',
    objectives: [
      'Reconocer los elementos básicos del lenguaje visual: punto, línea, plano y textura, y su poder expresivo.',
      'Aplicar técnicas como el puntillismo, el sombreado con tramas y el frottage para crear volumen y profundidad.',
      'Analizar cómo la dirección de las líneas (horizontal, vertical, diagonal, curva) transmite calma, fuerza o movimiento.',
    ],
    sections: [
      {
        heading: '1. Del punto a la línea y al plano',
        paragraphs: [
          'El PUNTO es el elemento mínimo de la imagen. Aunque parezca simple, agrupando muchos puntos muy juntos obtenemos zonas oscuras (sombras) y separándolos creamos zonas claras (luz): esa es la base del PUNTILLISMO (como en las obras de Georges Seurat) y de la impresión en papel.',
          'Cuando un punto se desplaza deja un rastro llamado LÍNEA. Su dirección cambia por completo lo que siente el espectador: las líneas horizontales transmiten calma y estabilidad; las verticales expresan elegancia, fuerza y elevación; las diagonales y quebradas generan tensión, velocidad y dinamismo; y las curvas aportan suavidad y movimiento orgánico.',
          'Una línea que se cierra sobre sí misma encierra un PLANO o forma (geométrica, como triángulos y círculos, u orgánica, como nubes y hojas). Superponiendo planos de distinto tamaño y tono se crea sensación de profundidad espacial.',
        ],
      },
      {
        heading: '2. Texturas visuales y táctiles',
        paragraphs: [
          'La TEXTURA es el aspecto superficial de los materiales (liso, rugoso, suave, metálico, aterciopelado). Se clasifica en dos tipos: TÁCTILES (tienen relieve real que notas al pasar los dedos, como una corteza de árbol, un collage con tela o lija) y VISUALES (son planas al tacto, pero imitan una superficie mediante dibujo, fotografía o impresión).',
          'Una técnica creativa clásica para capturar texturas reales en papel es el FROTTAGE: colocas un folio encima de una moneda, una hoja seca o una madera con vetas y frotas suavemente un lápiz de grafito o cera tumbado para que aparezca el relieve calcado.',
        ],
        callout: {
          label: 'Truco de dibujo con volumen',
          text: 'Para dar volumen 3D a una esfera o cilindro, identifica de dónde viene la luz y aplica tramas de líneas cruzadas más densas en el lado opuesto (sombra propia) y en el suelo (sombra proyectada).',
        },
      },
    ],
    referenceTable: {
      title: 'Expresividad de los elementos del lenguaje visual',
      caption: 'Usa estos recursos para comunicar sensaciones exactas en tus láminas.',
      headers: ['Elemento visual', 'Variante / Tipo', 'Sensación que transmite', 'Ejemplo artístico'],
      rows: [
        ['Punto', 'Concentración vs. dispersión', 'Volumen, sombra y mezcla óptica', 'Puntillismo (Seurat), píxeles de pantalla'],
        ['Línea horizontal', 'Recta paralela al horizonte', 'Calma, reposo, equilibrio', 'Paisajes marinos y atardeceres'],
        ['Línea diagonal', 'Inclinada u oblicua', 'Acción, velocidad, inestabilidad', 'Escenas de acción en cómic y deporte'],
        ['Línea curva', 'Ondulada o espiral', 'Movimiento fluido, suavidad', 'Olas, viento, arquitectura de Gaudí'],
        ['Textura', 'Táctil (relieve) / Visual (plana)', 'Realismo, contraste y riqueza material', 'Frottage, collage, tramas a tinta'],
      ],
    },
    workedExample: {
      title: 'Diseñar un cartel expresivo usando líneas y texturas',
      problem:
        'Tienes que ilustrar dos portadas en 1º ESO: Portada A titulada "Tarde en calma junto a la playa" y Portada B titulada "Carrera de skate a toda velocidad". ¿Qué líneas y planos eliges para cada una?',
      steps: [
        {
          label: 'Paso 1 — Elegir el lenguaje visual para la Portada A (calma)',
          explanation: 'Las líneas horizontales y curvas suaves refuerzan la tranquilidad del mar y el horizonte.',
          result: 'Líneas horizontales, formas amplias y textura suave.',
        },
        {
          label: 'Paso 2 — Elegir el lenguaje visual para la Portada B (velocidad)',
          explanation: 'Las líneas diagonales, quebradas y líneas cinéticas paralelas disparan la sensación de movimiento y energía.',
          result: 'Líneas diagonales, ángulos agudos y tramas dinámicas.',
        },
      ],
      finalAnswer: 'Portada A: líneas horizontales y curvas suaves. Portada B: líneas diagonales, quebradas y líneas cinéticas de acción.',
    },
    glossary: [
      {
        term: 'Puntillismo',
        definition: 'Técnica pictórica que construye formas, sombras y colores mediante pequeños puntos yuxtapuestos.',
      },
      {
        term: 'Textura táctil',
        definition: 'Superficie con relieve físico real que se percibe tanto con la vista como con el tacto.',
      },
      {
        term: 'Frottage',
        definition: 'Técnica de transferir la textura de un objeto rugoso al papel frotando un lápiz o cera por encima.',
      },
      {
        term: 'Plano geométrico / orgánico',
        definition: 'Superficie bidimensional de contornos matemáticos (rectángulo, círculo) o libres inspirados en la naturaleza.',
      },
    ],
    quickCheck: {
      question: '¿Qué tipo de líneas conviene usar principalmente si quieres transmitir sensación de velocidad y acción intensa en un dibujo?',
      options: [
        'Líneas horizontales largas y paralelas',
        'Líneas diagonales y quebradas',
        'Solo puntos muy separados entre sí',
        'Un único cuadrado centrado y quieto',
      ],
      correctIndex: 1,
      explanation:
        'Las líneas diagonales y quebradas rompen la estabilidad y generan sensación de dinamismo, fuerza y velocidad.',
    },
  },
  {
    topicId: 'pl-t2',
    objectives: [
      'Diferenciar la mezcla sustractiva de pigmentos (CMY: cian, magenta, amarillo) de la mezcla aditiva de luz en pantallas (RGB: rojo, verde, azul).',
      'Construir el círculo cromático e identificar colores primarios, secundarios, complementarios, cálidos y fríos.',
      'Controlar las tres cualidades del color: tono (matiz), valor (luminosidad) y saturación (pureza).',
    ],
    sections: [
      {
        heading: '1. Color luz (RGB) vs. Color pigmento (CMY)',
        paragraphs: [
          'El color no está dentro de los objetos, sino en la luz que reflejan. Por eso existen dos sistemas de mezcla opuestos. En las PANTALLAS (móviles, televisores, proyectores) funciona la MEZCLA ADITIVA de luz (RGB: Rojo, Verde y Azul): al sumar los tres colores luz al máximo obtenemos LUZ BLANCA.',
          'En cambio, en PINTURA, témperas, lápices e impresoras funciona la MEZCLA SUSTRACTIVA de pigmentos (CMY: Cian, Magenta y Amarillo): cada pigmento absorbe parte de la luz, y al mezclar los tres primarios en partes iguales obtenemos un tono muy oscuro casi NEGRO.',
        ],
      },
      {
        heading: '2. Círculo cromático, complementarios y temperatura del color',
        paragraphs: [
          'En el círculo cromático de pigmentos, los tres PRIMARIOS (Cian, Magenta y Amarillo) generan los tres SECUNDARIOS al mezclarse dos a dos: Magenta + Amarillo = Rojo/Naranja; Cian + Amarillo = Verde; Cian + Magenta = Azul violáceo/Violeta.',
          'Los colores COMPLEMENTARIOS son los que están exactamente enfrentados en el círculo cromático (por ejemplo, rojo y verde, azul y naranja, amarillo y violeta). Colocados uno junto al otro producen el MÁXIMO CONTRASTE visual (muy usado en carteles y deportes). Además, el círculo se divide en dos temperaturas: colores CÁLIDOS (amarillo, naranja, rojo → cercanía, energía, sol) y colores FRÍOS (azul, cian, verde azulado, violeta → calma, profundidad, frescor).',
        ],
        callout: {
          label: 'Las 3 cualidades del color',
          text: '1. TONO o MATIZ (nombre del color: rojo, verde...) · 2. VALOR o LUMINOSIDAD (cuánto blanco o negro contiene) · 3. SATURACIÓN (intensidad o pureza frente al gris).',
        },
      },
    ],
    referenceTable: {
      title: 'Resumen completo de Teoría del Color (1º ESO)',
      caption: 'Domina las mezclas exactas en pintura y en pantallas digitales.',
      headers: ['Sistema / Concepto', 'Colores base', 'Resultado al mezclarlos todos', 'Dónde se utiliza'],
      rows: [
        ['Color pigmento (Sustractivo)', 'Cian, Magenta, Amarillo (CMY)', 'Gris oscuro / Negro', 'Pintura, dibujo, impresoras (CMYK)'],
        ['Color luz (Aditivo)', 'Rojo, Verde, Azul (RGB)', 'Luz Blanca', 'Móviles, monitores, foco escénico'],
        ['Colores cálidos', 'Amarillos, naranjas, rojos', 'Sensación de calor y cercanía', 'Atardeceres, advertencias, alegría'],
        ['Colores fríos', 'Azules, verdes azulados, violetas', 'Sensación de calma y lejanía', 'Paisajes invernales, mar, relajación'],
        ['Complementarios', 'Opuestos en círculo (ej. Azul ↔ Naranja)', 'Máximo contraste (mezclados → gris)', 'Logotipos, carteles de alto impacto'],
      ],
    },
    workedExample: {
      title: 'Crear un cartel de alto contraste usando complementarios y valor',
      problem:
        'Un equipo escolar tiene fondo azul intenso en su póster y necesita elegir el color más llamativo para el título principal, además de pintar una versión más clara de ese mismo azul para las nubes. ¿Qué decisiones de color tomas?',
      steps: [
        {
          label: 'Paso 1 — Buscar el complementario del azul',
          explanation: 'En el círculo cromático, el color opuesto al azul es el naranja (mezcla de amarillo y magenta/rojo).',
          result: 'Usar letras en NARANJA para lograr contraste máximo.',
        },
        {
          label: 'Paso 2 — Aclarar el azul modificando su VALOR (luminosidad)',
          explanation: 'Para obtener un azul celeste más claro en pintura, añadimos blanco al azul (sube su luminosidad).',
          result: 'Azul + blanco = azul claro (mayor valor/luminosidad).',
        },
      ],
      finalAnswer: 'Título en naranja (complementario del azul) y nubes aclarando el azul con blanco (aumento de valor/luminosidad).',
    },
    glossary: [
      {
        term: 'Colores complementarios',
        definition: 'Pareja de colores enfrentados en el círculo cromático que crean el mayor contraste visual posible.',
      },
      {
        term: 'Síntesis aditiva (RGB)',
        definition: 'Mezcla de luces roja, verde y azul en pantallas cuya suma produce luz blanca.',
      },
      {
        term: 'Síntesis sustractiva (CMY)',
        definition: 'Mezcla de pigmentos cian, magenta y amarillo cuya suma produce negro/gris oscuro.',
      },
      {
        term: 'Saturación',
        definition: 'Grado de pureza o viveza de un color; un color poco saturado se acerca al gris.',
      },
    ],
    quickCheck: {
      question: '¿Qué ocurre cuando se suman a máxima intensidad las luces primarias RGB (Rojo, Verde y Azul) en una pantalla?',
      options: [
        'Se obtiene color negro absoluto.',
        'Se obtiene luz blanca.',
        'Se obtiene color marrón oscuro.',
        'Se anulan y la pantalla queda gris.',
      ],
      correctIndex: 1,
      explanation:
        'En la mezcla aditiva de color luz (RGB), la suma de las tres luces primarias da lugar a la luz blanca.',
    },
  },
  {
    topicId: 'pl-t3',
    objectives: [
      'Manejar con precisión la escuadra, el cartabón y el compás para trazar rectas paralelas y perpendiculares.',
      'Ejecutar paso a paso los trazados geométricos fundamentales: mediatriz de un segmento y bisectriz de un ángulo.',
      'Clasificar polígonos regulares, triángulos y cuadriláteros e identificar simetrías axiales y radiales.',
    ],
    sections: [
      {
        heading: '1. Escuadra, cartabón y trazado de paralelas y perpendiculares',
        paragraphs: [
          'En dibujo técnico no se dibujan paralelas "a ojo". Usamos la pareja ESCUADRA (triángulo rectángulo isósceles con ángulos de 90°, 45° y 45°) y CARTABÓN (triángulo rectángulo escaleno con ángulos de 90°, 60° y 30°).',
          'Para trazar PARALELAS, apoya la hipotenusa de la escuadra sobre la recta inicial, pega el cartabón como "raíl" inmóvil en uno de sus lados cortos y desliza la escuadra sin mover el cartabón. Para trazar PERPENDICULARES (90°), simplemente gira la escuadra 90° apoyada sobre el mismo cartabón fijo.',
        ],
      },
      {
        heading: '2. Mediatriz y Bisectriz con compás',
        paragraphs: [
          'La MEDIATRIZ de un segmento AB es la recta perpendicular que pasa exactamente por su punto medio, dividiéndolo en dos mitades iguales. Se traza abriendo el compás un poco más de la mitad del segmento, dibujando un arco desde A y otro con la MISMA abertura desde B, y uniendo los dos puntos donde se cortan los arcos.',
          'La BISECTRIZ de un ángulo es la semirrecta que parte del vértice y divide el ángulo en dos ángulos exactamente iguales. Con el compás haces centro en el vértice V y trazas un arco que corte a ambos lados del ángulo en los puntos 1 y 2; después haces dos arcos iguales desde 1 y desde 2, y unes el vértice V con el cruce de esos arcos.',
        ],
        callout: {
          label: 'Clave de precisión en dibujo técnico',
          text: 'Lápiz bien afilado (2H para líneas auxiliares suaves y HB para el resultado final) y nunca cambies la abertura del compás entre dos arcos emparejados.',
        },
      },
    ],
    referenceTable: {
      title: 'Instrumentos y trazados esenciales de Dibujo Técnico (1º ESO)',
      caption: 'Repasa ángulos, definiciones y pasos antes de coger el compás.',
      headers: ['Elemento / Trazado', 'Definición precisa', 'Herramientas', 'Dato clave'],
      rows: [
        ['Escuadra', 'Triángulo rectángulo isósceles', 'Regla fija / cartabón', 'Ángulos: 90° · 45° · 45°'],
        ['Cartabón', 'Triángulo rectángulo escaleno', 'Guía de deslizamiento', 'Ángulos: 90° · 60° · 30°'],
        ['Mediatriz', 'Perpendicular por el punto medio de un segmento', 'Compás + regla', 'Abertura > mitad del segmento'],
        ['Bisectriz', 'Semirrecta que divide un ángulo en 2 iguales', 'Compás + regla', 'Todos sus puntos equidistan de los lados'],
        ['Hexágono regular', 'Polígono de 6 lados iguales inscrito', 'Compás + regla', 'El lado mide EXACTAMENTE igual que el radio'],
      ],
    },
    workedExample: {
      title: 'Construir un hexágono regular perfecto con compás',
      problem: 'Dibuja un hexágono regular inscrito en una circunferencia de radio 4 cm usando solo compás y regla.',
      steps: [
        {
          label: 'Paso 1 — Trazar la circunferencia base',
          explanation: 'Abre el compás exactamente a 4 cm, pincha en el centro O y traza la circunferencia completa.',
        },
        {
          label: 'Paso 2 — Trasladar el radio 6 veces sobre la circunferencia',
          explanation: 'SIN cambiar los 4 cm del compás, elige un punto A de la circunferencia y marca arcos consecutivos (B, C, D, E, F) alrededor de todo el borde.',
          result: '6 vértices equidistantes sobre la circunferencia.',
        },
        {
          label: 'Paso 3 — Unir los vértices consecutivos con regla (lápiz HB)',
          explanation: 'Une A-B-C-D-E-F-A con trazos firmes y limpios.',
          result: 'Hexágono regular exacto de lado 4 cm.',
        },
      ],
      finalAnswer: 'Como en un hexágono regular el lado coincide con el radio de la circunferencia circunscrita, basta trasladar el radio 6 veces con el compás.',
    },
    glossary: [
      {
        term: 'Mediatriz',
        definition: 'Recta perpendicular a un segmento que lo corta exactamente en su punto medio.',
      },
      {
        term: 'Bisectriz',
        definition: 'Semirrecta que parte del vértice de un ángulo y lo divide en dos ángulos iguales.',
      },
      {
        term: 'Paralelas / Perpendiculares',
        definition: 'Rectas que nunca se cortan (paralelas) frente a rectas que se cortan formando 90° (perpendiculares).',
      },
      {
        term: 'Polígono regular',
        definition: 'Polígono con todos sus lados y todos sus ángulos interiores iguales.',
      },
    ],
    quickCheck: {
      question: '¿Qué ángulos tienen respectivamente la escuadra y el cartabón de dibujo técnico?',
      options: [
        'Escuadra: 90°, 60°, 30° · Cartabón: 90°, 45°, 45°',
        'Escuadra: 90°, 45°, 45° · Cartabón: 90°, 60°, 30°',
        'Ambos tienen 60°, 60°, 60°',
        'Escuadra: 90°, 50°, 40° · Cartabón: 90°, 70°, 20°',
      ],
      correctIndex: 1,
      explanation:
        'La escuadra es isósceles (dos lados y ángulos de 45° iguales + 90°) y el cartabón es escaleno (90°, 60° y 30°).',
    },
  },
  {
    topicId: 'pl-t4',
    objectives: [
      'Identificar los principales tipos de planos cinematográficos y fotográficos según su encuadre y su intención narrativa.',
      'Distinguir los ángulos de cámara (normal, picado y contrapicado) y su efecto psicológico sobre el personaje.',
      'Conocer los elementos esenciales del lenguaje del cómic (viñeta, bocadillo, cartela, onomatopeya y líneas cinéticas).',
    ],
    sections: [
      {
        heading: '1. La escala de planos en cine y fotografía',
        paragraphs: [
          'En el lenguaje audiovisual, cada encuadre (PLANO) se elige para contar algo distinto. Los planos DESCRIPTIVOS sitúan la acción: el Gran Plano General (paisaje enorme) y el Plano General (muestra al personaje de cuerpo entero dentro del escenario).',
          'Los planos NARRATIVOS muestran la acción y los gestos: el Plano Americano (corta por las rodillas, famoso en películas del Oeste) y el Plano Medio (corta por la cintura, ideal para diálogos). Por último, los planos EXPRESIVOS muestran emociones o pistas: el Primer Plano (rostro y hombros, revela sentimientos íntimos) y el Plano Detalle (un objeto clave, como una llave o un ojo).',
        ],
      },
      {
        heading: '2. Ángulos de cámara y lenguaje del cómic',
        paragraphs: [
          'La altura de la cámara manipula cómo percibimos al personaje: en el ángulo NORMAL la cámara está a la altura de los ojos (sensación objetiva y cercana). En el PICADO la cámara mira desde ARRIBA hacia abajo (empequeñece al personaje y lo muestra vulnerable o débil). En el CONTRAPICADO la cámara mira desde ABAJO hacia arriba (engrandece al personaje y le da poder, heroicidad o amenaza).',
          'El CÓMIC combina imagen y texto en secuencias de VIÑETAS separadas por calles. Los diálogos van en BOCADILLOS (con rabillo hacia quien habla; forma de nube para pensamiento; contorno dentado para gritos), las voces del narrador en CARTELAS rectangulares, los sonidos en ONOMATOPEYAS (¡CRASH!, ¡ZAS!) y el movimiento con LÍNEAS CINÉTICAS.',
        ],
        callout: {
          label: 'Truco para no confundir picado y contrapicado',
          text: 'PICADO = mirada de pájaro (desde arriba → personaje pequeño). CONTRAPICADO = mirada de hormiga (desde abajo → personaje gigante/poderoso).',
        },
      },
    ],
    referenceTable: {
      title: 'Diccionario visual de planos y ángulos cinematográficos',
      caption: 'Reconoce qué muestra cada plano y qué emoción provoca en el espectador.',
      headers: ['Plano o ángulo', 'Qué encuadra / posición', 'Efecto narrativo principal'],
      rows: [
        ['Plano General (PG)', 'Personaje entero + entorno amplio', 'Sitúa el lugar y la relación con el espacio'],
        ['Plano Americano (PA)', 'De las rodillas hacia arriba', 'Combina acción corporal y expresión facial'],
        ['Plano Medio (PM)', 'De la cintura hacia arriba', 'Diálogos cercanos y lenguaje de las manos'],
        ['Primer Plano (PP)', 'Rostro y hombros', 'Máxima carga emocional (miedo, alegría, duda)'],
        ['Plano Detalle (PD)', 'Un objeto o parte pequeña', 'Destaca una pista clave de la trama'],
        ['Picado / Contrapicado', 'Cámara arriba / Cámara abajo', 'Debilidad (picado) vs. Poder/Heroísmo (contrapicado)'],
      ],
    },
    workedExample: {
      title: 'Planificar un storyboard de 3 viñetas para una escena de misterio',
      problem:
        'Debes rodar una escena corta: (1) Una chica entra sola en una vieja biblioteca gigante, (2) descubre una llave brillante escondida en un libro y (3) se asusta al oír un ruido. ¿Qué plano y ángulo eliges para cada toma?',
      steps: [
        {
          label: 'Toma 1 — Mostrar la biblioteca inmensa y la vulnerabilidad',
          explanation: 'Un Plano General en ligero picado muestra todo el escenario y hace que la protagonista parezca pequeña.',
          result: 'Plano General + ángulo picado.',
        },
        {
          label: 'Toma 2 — Destacar la pista escondida (la llave)',
          explanation: 'Necesitamos que el público vea la llave claramente en pantalla completa.',
          result: 'Plano Detalle de la llave.',
        },
        {
          label: 'Toma 3 — Mostrar el susto en su cara',
          explanation: 'El encuadre emocional por excelencia es el Primer Plano del rostro.',
          result: 'Primer Plano a ángulo normal.',
        },
      ],
      finalAnswer: '1. Plano General en picado → 2. Plano Detalle de la llave → 3. Primer Plano del rostro asustado.',
    },
    glossary: [
      {
        term: 'Encuadre / Plano',
        definition: 'Porción de realidad que la cámara selecciona dentro del rectángulo de la imagen.',
      },
      {
        term: 'Contrapicado',
        definition: 'Ángulo con la cámara situada por debajo de los ojos mirando hacia arriba para dar grandeza o poder.',
      },
      {
        term: 'Storyboard',
        definition: 'Guion gráfico dibujado en viñetas que planifica plano a plano una película o vídeo antes de grabarlo.',
      },
      {
        term: 'Bocadillo y cartela',
        definition: 'En cómic, el bocadillo contiene diálogos/pensamientos de personajes y la cartela el texto del narrador.',
      },
    ],
    quickCheck: {
      question: 'Un director quiere mostrar a una superheroína imponente y poderosa antes de saltar. ¿Qué ángulo de cámara elegirá?',
      options: [
        'Ángulo picado (cámara muy arriba mirando hacia abajo)',
        'Ángulo contrapicado (cámara baja mirando hacia arriba)',
        'Plano detalle del suelo',
        'Plano cenital desde un helicóptero',
      ],
      correctIndex: 1,
      explanation:
        'El contrapicado coloca la cámara por debajo del personaje mirando hacia arriba, haciéndolo parecer más alto, fuerte y heroico.',
    },
  },

  /* ============================================================
     MÚSICA (Castellano — Decreto 77/2023 Euskadi)
     ============================================================ */
  {
    topicId: 'mu-t1',
    objectives: [
      'Explicar qué es el sonido físicamente (vibración de un cuerpo que viaja en ondas) frente al ruido y al silencio.',
      'Diferenciar con exactitud las 4 cualidades del sonido (altura, duración, intensidad y timbre) y su representación musical.',
      'Proteger la salud auditiva evitando niveles peligrosos de decibelios (dB) en auriculares y espacios ruidosos.',
    ],
    sections: [
      {
        heading: '1. ¿Qué es el sonido y cuáles son sus 4 cualidades?',
        paragraphs: [
          'El sonido se produce cuando un cuerpo vibra (una cuerda de guitarra, un parche de tambor o nuestras cuerdas vocales) y esa vibración viaja en forma de ondas a través de un medio material (aire, agua o sólidos). En el vacío del espacio NO existe el sonido porque no hay partículas que vibren.',
          'Todo sonido se define mediante CUATRO CUALIDADES imprescindibles en Música: (1) ALTURA: distingue sonidos graves de agudos según la frecuencia de vibración (en Hercios, Hz) y se escribe con las notas en el pentagrama. (2) DURACIÓN: distingue sonidos largos de cortos y se representa con las figuras y silencios musicales. (3) INTENSIDAD: distingue sonidos fuertes de suaves según la amplitud de la onda (en decibelios, dB) y se indica con matices dinámicos (p = piano, f = forte). (4) TIMBRE: es el "color" o identidad propia que permite distinguir una flauta de un violín o la voz de tu madre aunque toquen la misma nota igual de fuerte.',
        ],
        callout: {
          label: 'Regla 60/60 para cuidar tus oídos',
          text: 'La exposición prolongada por encima de 85 dB daña irreversiblemente las células del oído interno. Con auriculares aplica la regla 60/60: máximo 60 % del volumen durante máximo 60 minutos seguidos.',
        },
      },
      {
        heading: '2. Sonido, ruido, silencio y contaminación acústica',
        paragraphs: [
          'El SILENCIO no es solo ausencia de sonido: en música es un elemento expresivo fundamental que crea suspense, respiro y ritmo. El exceso de ruido ambiental (tráfico, obras, música altísima) se llama contaminación acústica y provoca estrés, insomnio y pérdida progresiva de audición.',
        ],
      },
    ],
    referenceTable: {
      title: 'Las 4 Cualidades del Sonido en un solo vistazo',
      caption: 'Memoriza la magnitud física y cómo se escribe cada cualidad en la partitura.',
      headers: ['Cualidad', 'Qué distingue', 'Parámetro físico / Unidad', 'Cómo se escribe en música'],
      rows: [
        ['Altura', 'Agudo vs. Grave', 'Frecuencia (Hercios, Hz)', 'Pentagrama, claves y notas (Do, Re, Mi...)'],
        ['Duración', 'Largo vs. Corto', 'Tiempo (segundos)', 'Figuras y silencios (redonda, blanca, negra...)'],
        ['Intensidad', 'Fuerte vs. Suave', 'Amplitud (decibelios, dB)', 'Matices dinámicos (pp, p, mf, f, ff, cresc.)'],
        ['Timbre', 'Qué instrumento o voz suena', 'Forma de onda (armónicos)', 'Nombre del instrumento / voz en la partitura'],
      ],
    },
    workedExample: {
      title: 'Identificar la cualidad del sonido que cambia en cada situación',
      problem:
        'Indica qué cualidad del sonido cambia en estos 3 casos: (A) Una pianista toca la misma nota Do primero suave (p) y luego muy fuerte (ff). (B) Un violín y un clarinete tocan el mismo La durante 2 segundos al mismo volumen. (C) Un cantante pasa de una nota grave a una nota muy aguda.',
      steps: [
        {
          label: 'Caso A — Suave (p) frente a fuerte (ff)',
          explanation: 'Cambia el volumen o fuerza del sonido (amplitud en dB).',
          result: 'Intensidad',
        },
        {
          label: 'Caso B — Violín frente a clarinete en la misma nota',
          explanation: 'Misma altura, misma duración y misma intensidad; los reconocemos por su voz sonora propia.',
          result: 'Timbre',
        },
        {
          label: 'Caso C — Nota grave frente a nota aguda',
          explanation: 'Cambia la frecuencia de vibración (Hz).',
          result: 'Altura',
        },
      ],
      finalAnswer: '(A) Intensidad · (B) Timbre · (C) Altura.',
    },
    glossary: [
      {
        term: 'Timbre',
        definition: 'Cualidad del sonido que permite identificar qué voz o instrumento lo produce.',
      },
      {
        term: 'Matices dinámicos',
        definition: 'Indicaciones italianas de intensidad en la partitura: piano (suave), mezzoforte (medio fuerte), forte (fuerte).',
      },
      {
        term: 'Decibelio (dB)',
        definition: 'Unidad con la que medimos la intensidad sonora; por encima de 85 dB prolongados hay riesgo auditivo.',
      },
      {
        term: 'Frecuencia (Hz)',
        definition: 'Número de vibraciones por segundo: a mayor frecuencia, más agudo es el sonido.',
      },
    ],
    quickCheck: {
      question: '¿Qué cualidad del sonido te permite reconocer con los ojos cerrados si una misma nota la toca una guitarra o un txistu?',
      options: ['La altura', 'La duración', 'La intensidad', 'El timbre'],
      correctIndex: 3,
      explanation:
        'El timbre es la "huella sonora" de cada instrumento o voz, producida por su forma de onda y sus armónicos.',
    },
  },
  {
    topicId: 'mu-t2',
    objectives: [
      'Leer notas musicales en el pentagrama en clave de Sol y comprender el uso de las líneas adicionales.',
      'Calcular con exactitud la duración relativa de las figuras musicales, silencios, puntillo y ligadura.',
      'Interpretar los compases simples más usados (2/4, 3/4 y 4/4) y completar compases incompletos sin errores.',
    ],
    sections: [
      {
        heading: '1. Pentagrama, clave de Sol y figuras musicales',
        paragraphs: [
          'El PENTAGRAMA consta de 5 líneas y 4 espacios que se cuentan SIEMPRE de abajo arriba. Al principio se dibuja la CLAVE DE SOL, que nace en la segunda línea e indica que la nota situada en la 2.ª línea es Sol; a partir de ella ordenamos toda la escala (Do-Re-Mi-Fa-Sol-La-Si).',
          'Las FIGURAS indican cuánto dura cada sonido (y cada una tiene su silencio equivalente): tomando la NEGRA como 1 pulso, la REDONDA vale 4 pulsos, la BLANCA vale 2 pulsos, la CORCHEA vale medio pulso (1/2, dos corcheas = 1 pulso) y la SEMICORCHEA vale un cuarto de pulso (1/4, cuatro semicorcheas = 1 pulso).',
        ],
      },
      {
        heading: '2. Puntillo, ligadura y compases (2/4, 3/4, 4/4)',
        paragraphs: [
          'El PUNTILLO es un pequeño punto colocado a la derecha de una figura o silencio que le suma exactamente LA MITAD de su valor: una blanca (2) con puntillo vale 2 + 1 = 3 pulsos; una negra (1) con puntillo vale 1 + 0,5 = 1,5 pulsos. La LIGADURA une dos notas de la misma altura sumando sus duraciones en un solo sonido continuo.',
          'El COMPÁS organiza los pulsos en grupos regulares con acentos. En un compás expresado como fracción (2/4, 3/4, 4/4), el NUMERADOR indica cuántos pulsos caben en cada compás (2, 3 o 4) y el DENOMINADOR 4 indica que cada pulso equivale a una NEGRA. Así, en un compás de 3/4 deben sumar exactamente 3 negras (por ejemplo: blanca + negra, o blanca con puntillo).',
        ],
        callout: {
          label: 'Truco rápido del puntillo',
          text: 'Valor con puntillo = Figura + (Figura ÷ 2). Ejemplo: Blanca (2) + mitad (1) = 3 pulsos exactos (llena un compás entero de 3/4).',
        },
      },
    ],
    referenceTable: {
      title: 'Tabla completa de figuras musicales y compases simples',
      caption: 'Equivalencias tomando la negra como unidad de pulso (denominador 4).',
      headers: ['Figura', 'Pulsos (en x/4)', 'Equivalencia en negras', 'Compás donde encaja entera'],
      rows: [
        ['Redonda', '4 pulsos', '4 negras', '4/4 (cuaternario)'],
        ['Blanca con puntillo', '3 pulsos (2 + 1)', '3 negras', '3/4 (ternario) y 4/4'],
        ['Blanca', '2 pulsos', '2 negras', '2/4, 3/4 y 4/4'],
        ['Negra', '1 pulso', '1 negra', 'Todos (2/4, 3/4, 4/4)'],
        ['2 Corcheas unidas', '1 pulso (0,5 + 0,5)', '1 negra', 'Todos (2/4, 3/4, 4/4)'],
        ['4 Semicorcheas unidas', '1 pulso (4 × 0,25)', '1 negra', 'Todos (2/4, 3/4, 4/4)'],
      ],
    },
    workedExample: {
      title: 'Completar un compás de 4/4 que tiene figuras incompletas',
      problem:
        'En un compás de 4/4 ya hemos escrito: 1 negra + 2 corcheas + 1 silencio de negra. ¿Cuántos pulsos faltan para cerrar la línea divisoria y qué figura única podríamos escribir?',
      steps: [
        {
          label: 'Paso 1 — Sumar los pulsos ya escritos',
          explanation: '1 negra (1) + 2 corcheas (0,5 + 0,5 = 1) + 1 silencio de negra (1) = 3 pulsos.',
          result: '3 pulsos ocupados',
        },
        {
          label: 'Paso 2 — Restar al total que exige el compás de 4/4',
          explanation: 'Un compás de 4/4 exige exactamente 4 pulsos de negra: 4 − 3 = 1 pulso libre.',
          result: 'Falta 1 pulso',
        },
        {
          label: 'Paso 3 — Elegir la figura exacta',
          explanation: 'Un pulso se completa con 1 negra (o 2 corcheas, o 1 silencio de negra).',
          result: '1 negra (o equivalente de 1 pulso).',
        },
      ],
      finalAnswer: 'Falta 1 pulso: se completa con una negra (o dos corcheas).',
    },
    glossary: [
      {
        term: 'Pentagrama',
        definition: 'Conjunto de 5 líneas horizontales y 4 espacios donde se escriben las notas musicales.',
      },
      {
        term: 'Puntillo',
        definition: 'Punto a la derecha de una figura que prolonga su duración exactamente en la mitad de su valor.',
      },
      {
        term: 'Compás (2/4, 3/4, 4/4)',
        definition: 'División del tiempo musical en pulsos regulares (binario, ternario o cuaternario).',
      },
      {
        term: 'Tempo',
        definition: 'Velocidad a la que se interpreta una obra musical (Adagio = lento, Andante = tranquilo, Allegro = rápido).',
      },
    ],
    quickCheck: {
      question: '¿Cuántos pulsos de negra dura en total una blanca con puntillo?',
      options: ['2 pulsos', '2,5 pulsos', '3 pulsos', '4 pulsos'],
      correctIndex: 2,
      explanation: 'Una blanca vale 2 pulsos y el puntillo añade la mitad de 2 (que es 1): 2 + 1 = 3 pulsos.',
    },
  },
  {
    topicId: 'mu-t3',
    objectives: [
      'Clasificar los instrumentos de la orquesta en familias (cuerda, viento madera, viento metal, percusión y electrófonos) y según el sistema Hornbostel-Sachs.',
      'Reconocer y describir los principales instrumentos tradicionales de Euskadi: txistu y tamboril, trikitixa, pandero, alboka y txalaparta.',
      'Distinguir cómo se produce el sonido en cada familia (cuerda frotada/pulsada/percutida, lengüeta, boquilla, membrana...).',
    ],
    sections: [
      {
        heading: '1. Las familias de la orquesta sinfónica',
        paragraphs: [
          'En la orquesta clasificamos los instrumentos según cómo vibran para sonar: CUERDA (cordófonos) — frotada con arco (violín, viola, violonchelo, contrabajo), pulsada (arpa, guitarra) o percutida (piano); VIENTO MADERA (aerófonos) — bisel (flauta travesera), lengüeta simple (clarinete, saxofón) o lengüeta doble (oboe, fagot); VIENTO METAL — boquilla metálica (trompeta, trompa, trombón, tuba); PERCUSIÓN — de altura determinada (xilófono, timbales, marimba, capaces de tocar melodías) e indeterminada (caja, bombo, platillos, triángulo).',
          'A estas familias se suman los ELECTRÓFONOS (guitarra eléctrica, sintetizador, bajo eléctrico), donde el sonido se produce o amplifica electrónicamente.',
        ],
      },
      {
        heading: '2. Patrimonio musical de Euskadi: instrumentos tradicionales',
        paragraphs: [
          'Euskadi cuenta con un patrimonio organológico único en Europa que debes dominar en 1º de ESO. El TXISTU es una flauta recta de tres agujeros que se toca con una sola mano (la izquierda), dejando la derecha libre para golpear el TAMBORIL (danbolina) al mismo tiempo.',
          'La TXALAPARTA es un instrumento ancestral de percusión (idiófono) formado por tablones de madera apoyados sobre caballetes que tocan DOS personas (txalapartaris) golpeando con palos llamados makilak en un diálogo rítmico improvisado. La TRIKITIXA (acordeón diatónico pequeño) forma pareja inseparable con el PANDERO en las romerías, y la ALBOKA es un aerófono tradicional de doble tubo y lengüeta con cuernos en los extremos que se toca mediante respiración circular.',
        ],
        callout: {
          label: 'Dato clave sobre el txistu',
          text: 'El txistulari interpreta a la vez la melodía (viento madera, mano izquierda) y el ritmo (percusión con el tamboril, mano derecha).',
        },
      },
    ],
    referenceTable: {
      title: 'Instrumentos tradicionales de Euskadi y su clasificación',
      caption: 'Conecta cada instrumento tradicional vasco con su familia y funcionamiento.',
      headers: ['Instrumento vasco', 'Familia (Hornbostel-Sachs)', 'Cómo suena', 'Uso tradicional'],
      rows: [
        ['Txistu', 'Viento madera (aerófono de bisel)', '3 agujeros, se toca con la mano izquierda', 'Danzas vascas, pasacalles (con tamboril)'],
        ['Txalaparta', 'Percusión (idiófono de madera)', '2 personas golpean tablones con makilak', 'Llamadas de sidrería, celebraciones y música actual'],
        ['Trikitixa', 'Viento (aerófono de lengüeta libre)', 'Fuelle + botones diatónicos', 'Romerías y fiestas (junto al pandero)'],
        ['Alboka', 'Viento madera (doble lengüeta simple)', '2 tubos + cuernos + respiración circular', 'Danzas populares y música folk'],
        ['Pandero / Danbolina', 'Percusión (membranófono)', 'Parche tenso golpeado con mano o baqueta', 'Acompañamiento rítmico inseparable'],
      ],
    },
    workedExample: {
      title: 'Clasificar cuatro instrumentos por su modo de producir sonido',
      problem:
        'Clasifica exactamente: (1) Violonchelo, (2) Trompeta, (3) Txalaparta y (4) Clarinete.',
      steps: [
        {
          label: 'Paso 1 — Violonchelo',
          explanation: 'Tiene 4 cuerdas que se frotan con un arco.',
          result: 'Cuerda frotada (cordófono).',
        },
        {
          label: 'Paso 2 — Trompeta',
          explanation: 'Tubo metálico donde vibran los labios en una boquilla.',
          result: 'Viento metal (aerófono).',
        },
        {
          label: 'Paso 3 — Txalaparta y Clarinete',
          explanation: 'En la txalaparta vibra la propia madera golpeada (percusión idiófono); en el clarinete vibra una caña o lengüeta simple (viento madera).',
          result: 'Txalaparta: Percusión (idiófono) · Clarinete: Viento madera.',
        },
      ],
      finalAnswer: 'Violonchelo (cuerda frotada) · Trompeta (viento metal) · Txalaparta (percusión/idiófono) · Clarinete (viento madera).',
    },
    glossary: [
      {
        term: 'Cordófono / Aerófono',
        definition: 'Instrumentos cuyo sonido nace de la vibración de una cuerda (cordófono) o de una columna de aire (aerófono).',
      },
      {
        term: 'Idiófono / Membranófono',
        definition: 'Percusión donde vibra el propio cuerpo sólido (txalaparta, xilófono) frente a una membrana tensa (tambor, pandero).',
      },
      {
        term: 'Txalaparta',
        definition: 'Instrumento vasco de tablones de madera tocado a dúo mediante pulsos alternos con makilak.',
      },
      {
        term: 'Respiración circular',
        definition: 'Técnica que permite soplar de forma continua sin pausas (usada en la alboka).',
      },
    ],
    quickCheck: {
      question: '¿Qué pareja instrumental tradicional vasca suena siempre unida en las romerías populares?',
      options: [
        'Tuba y arpa',
        'Trikitixa y pandero',
        'Violonchelo y clarinete',
        'Sintetizador y fagot',
      ],
      correctIndex: 1,
      explanation:
        'La trikitixa (acordeón diatónico) y el pandero (pandereta con voz) forman el dúo característico de las romerías de Euskadi.',
    },
  },
  {
    topicId: 'mu-t4',
    objectives: [
      'Comprender cómo funciona el aparato fonador humano (respiración, cuerdas vocales y resonadores) y clasificar las voces.',
      'Diferenciar las tres grandes texturas musicales: monodia, polifonía contrapuntística y melodía acompañada.',
      'Reconocer la forma musical (A-B, A-B-A, estrofa-estribillo) y valorar la diversidad de géneros musicales.',
    ],
    sections: [
      {
        heading: '1. La voz humana: nuestro primer instrumento',
        paragraphs: [
          'La voz humana funciona como un instrumento de viento viviente con tres partes: (1) el APARATO RESPIRATORIO (pulmones y diafragma, que impulsan la columna de aire), (2) el APARATO FONADOR (la laringe, donde vibran las dos cuerdas vocales al pasar el aire) y (3) los RESONADORES (boca, nariz, cráneo y pecho, que amplifican y dan timbre único a cada persona).',
          'Según su tesitura (rango de notas agudas a graves), las voces femeninas se ordenan de aguda a grave en SOPRANO, MEZZOSOPRANO y CONTRALTO; las voces masculinas en TENOR, BARÍTONO y BAJO. Las voces de niños y niñas antes de la muda vocal se llaman VOCES BLANCAS.',
        ],
      },
      {
        heading: '2. Texturas musicales y estructura de una canción',
        paragraphs: [
          'La TEXTURA describe cómo se combinan las líneas melódicas de una obra, igual que los hilos de un tejido: en la MONODIA suena una sola melodía sin acompañamiento (por ejemplo, un bertsolari cantando a capela o canto gregoriano); en la POLIFONÍA suenan varias melodías independientes a la vez (como un canon o un coro a cuatro voces); y en la MELODÍA ACOMPAÑADA destaca una voz principal sostenida por acordes (la textura más habitual en pop, rock y canciones actuales).',
          'Para organizar una pieza, la música usa la repetición y el contraste en FORMAS: binaria (A-B), ternaria (A-B-A), rondó (A-B-A-C-A) o la estructura pop de introducción, estrofa, puente y estribillo.',
        ],
        callout: {
          label: 'Truco para recordar las 6 voces por orden',
          text: 'Mujeres (aguda → grave): Soprano – Mezzosoprano – Contralto. Hombres (aguda → grave): Tenor – Barítono – Bajo.',
        },
      },
    ],
    referenceTable: {
      title: 'Clasificación de las voces y texturas musicales',
      caption: 'Compara tesituras vocales y cómo suenan las tres grandes texturas.',
      headers: ['Categoría', 'Tipo', 'Característica principal', 'Ejemplo reconocible'],
      rows: [
        ['Voces femeninas', 'Soprano · Mezzosoprano · Contralto', 'De más aguda (soprano) a más grave (contralto)', 'Ópera, coros mixtos, solistas pop'],
        ['Voces masculinas', 'Tenor · Barítono · Bajo', 'De más aguda (tenor) a más grave (bajo)', 'Orfeón Donostiarra, Bilbao Coral'],
        ['Voces infantiles', 'Voces blancas', 'Timbre claro y agudo antes del cambio vocal', 'Coros escolares (Easo Eskolania)'],
        ['Monodia', '1 sola línea melódica', 'Sin acompañamiento de acordes', 'Bertsolari a capela, canto gregoriano'],
        ['Polifonía / Melodía acomp.', 'Varias voces / Voz + acordes', 'Diálogo entre melodías vs. solista + banda', 'Canon "Frère Jacques" / Canción pop'],
      ],
    },
    workedExample: {
      title: 'Analizar la textura y la forma de una canción actual',
      problem:
        'Escuchas un tema donde una cantante soprano interpreta primero la estrofa (A) acompañada solo por acordes de piano, luego entra toda la banda en el estribillo pegadizo (B), repite la estrofa (A) y vuelve al estribillo (B). ¿Cuál es su textura y su forma?',
      steps: [
        {
          label: 'Paso 1 — Identificar la textura',
          explanation: 'Hay una melodía protagonista (la cantante) apoyada por acordes (piano y banda), no varias melodías independientes.',
          result: 'Melodía acompañada.',
        },
        {
          label: 'Paso 2 — Representar las secciones con letras',
          explanation: 'Estrofa = A, Estribillo = B. La secuencia oída es A – B – A – B.',
          result: 'Forma canción estrofa-estribillo (A-B-A-B).',
        },
      ],
      finalAnswer: 'Textura de melodía acompañada, voz solista soprano y forma canción A-B-A-B (estrofa-estribillo).',
    },
    glossary: [
      {
        term: 'Tesitura',
        definition: 'Rango de notas graves y agudas que una voz o instrumento puede cantar cómodamente.',
      },
      {
        term: 'A capela',
        definition: 'Interpretación vocal pura sin ningún instrumento musical que acompañe.',
      },
      {
        term: 'Monodia',
        definition: 'Textura formada por una única línea melódica (una voz o varias al unísono).',
      },
      {
        term: 'Diafragma',
        definition: 'Músculo situado bajo los pulmones fundamental para controlar el aire al cantar o tocar viento.',
      },
    ],
    quickCheck: {
      question: '¿Cómo se llama la textura musical en la que una única melodía canta a capela sin acompañamiento (como un bertsolari)?',
      options: ['Polifonía', 'Monodia', 'Melodía acompañada', 'Sinfonía'],
      correctIndex: 1,
      explanation:
        'Monodia ("mono" = uno) es la textura de una sola melodía sin acompañamiento armónico ni contrapunto.',
    },
  },

  /* ============================================================
     TECNOLOGÍA Y DIGITALIZACIÓN (Castellano — Decreto 77/2023)
     ============================================================ */
  {
    topicId: 'te-t1',
    objectives: [
      'Aplicar ordenadamente las fases del proceso tecnológico desde detectar una necesidad hasta evaluar el prototipo final.',
      'Identificar los cinco esfuerzos estructurales básicos (tracción, compresión, flexión, torsión y cortadura).',
      'Comprender por qué la triangulación convierte una estructura inestable en una estructura rígida y resistente.',
    ],
    sections: [
      {
        heading: '1. Las fases del proceso tecnológico (método de proyectos)',
        paragraphs: [
          'En Tecnología no construimos improvisando a lo loco: seguimos el PROCESO TECNOLÓGICO en orden lógico: (1) Detectar el problema o necesidad, (2) Buscar información y soluciones existentes, (3) Diseñar varias ideas y elegir la mejor (bocetos, planos con medidas, lista de materiales y presupuesto), (4) Planificar y CONSTRUIR el prototipo en el taller con seguridad, y (5) Probar, EVALUAR si resuelve el problema y redactar la memoria técnica.',
        ],
      },
      {
        heading: '2. Estructuras, los 5 esfuerzos y el poder del triángulo',
        paragraphs: [
          'Una ESTRUCTURA es el esqueleto que soporta pesos y fuerzas sin romperse ni volcar (puentes, edificios, bicicletas, estanterías). Al recibir cargas, las piezas sufren cinco tipos de esfuerzos: TRACCIÓN (estiran la pieza, como los cables de un puente colgante), COMPRESIÓN (aplastan la pieza, como los pilares de un edificio), FLEXIÓN (doblan la pieza, como una balda cargada de libros), TORSIÓN (retuercen la pieza, como al girar una llave o escurrir un trapo) y CORTADURA o cizalla (intentan cortar o deslizar la pieza, como unas tijeras).',
          '¿Por qué las grúas, torres eléctricas y el Puente Colgante de Bizkaia están llenos de triángulos? Porque el TRIÁNGULO es el único polígono indeformable: un cuadrado de pajitas se aplasta de lado en cuanto lo empujas, pero añadiendo una barra diagonal lo divides en dos triángulos (TRIANGULACIÓN) y queda totalmente rígido.',
        ],
        callout: {
          label: 'Tres condiciones de toda buena estructura',
          text: '1. RESISTENTE (soporta la carga sin romperse) · 2. RÍGIDA (no se deforma, gracias a triángulos y perfiles) · 3. ESTABLE (no vuelca: base ancha y centro de gravedad bajo).',
        },
      },
    ],
    referenceTable: {
      title: 'Los 5 esfuerzos estructurales con ejemplos cotidianos',
      caption: 'Reconoce qué esfuerzo soporta cada elemento de un puente o una casa.',
      headers: ['Esfuerzo', 'Efecto sobre la pieza', 'Ejemplo cotidiano', 'Elemento arquitectónico típico'],
      rows: [
        ['Tracción', 'Estira la pieza', 'Tirar de la cuerda en sokatira', 'Tirantes y cables de puentes colgantes'],
        ['Compresión', 'Aplasta o comprime', 'Patas de una silla cuando te sientas', 'Columnas, pilares y muros de carga'],
        ['Flexión', 'Dobla o curva', 'Trampolín o balda con libros pesados', 'Vigas horizontales y tableros de puente'],
        ['Torsión', 'Retuerce sobre su eje', 'Escurrir una bayeta o girar un tornillo', 'Ejes de motores y destornilladores'],
        ['Cortadura (cizalla)', 'Corta o desliza en sentidos opuestos', 'Tijeras cortando cartulina', 'Uniones con tornillos, remaches y apoyos'],
      ],
    },
    workedExample: {
      title: 'Diagnosticar esfuerzos y reforzar un puente de cartón en el taller',
      problem:
        'Has construido un puente rectangular de palillos de madera: al poner un coche de juguete en el centro, la viga horizontal se comba hacia abajo y el puente se inclina hacia un lado. ¿Qué esfuerzo sufre la viga y cómo lo arreglas?',
      steps: [
        {
          label: 'Paso 1 — Identificar el esfuerzo de la viga central',
          explanation: 'El peso en el centro intenta doblar la viga horizontal.',
          result: 'Esfuerzo de FLEXIÓN.',
        },
        {
          label: 'Paso 2 — Resolver la deformación lateral',
          explanation: 'Los rectángulos laterales se deforman fácilmente: añadimos barras diagonales para crear triángulos.',
          result: 'Aplicar TRIANGULACIÓN (cercha triangular) y ensanchar la base para ganar estabilidad.',
        },
      ],
      finalAnswer: 'La viga sufre flexión; la solución es triangular los laterales con barras diagonales y reforzar la viga con perfil en T o en U.',
    },
    glossary: [
      {
        term: 'Triangulación',
        definition: 'Técnica de añadir barras diagonales para formar triángulos rígidos e indeformables en una estructura.',
      },
      {
        term: 'Centro de gravedad',
        definition: 'Punto imaginario donde se concentra el peso; cuanto más bajo esté, más estable es la estructura.',
      },
      {
        term: 'Prototipo',
        definition: 'Primer modelo funcional construido para probar si un diseño tecnológico resuelve el problema.',
      },
      {
        term: 'Flexión',
        definition: 'Esfuerzo que tiende a doblar una viga o barra cuando soporta cargas perpendiculares a su longitud.',
      },
    ],
    quickCheck: {
      question: '¿Qué esfuerzo soportan principalmente los cables de acero que sostienen el tablero del Puente Colgante de Bizkaia?',
      options: ['Compresión', 'Tracción', 'Torsión', 'Cortadura'],
      correctIndex: 1,
      explanation:
        'Los cables trabajan estirados soportando el peso colgado del tablero: ese esfuerzo de estiramiento se llama tracción.',
    },
  },
  {
    topicId: 'te-t2',
    objectives: [
      'Identificar los componentes básicos de un circuito eléctrico (generador, conductores, receptor, control y protección) y sus símbolos.',
      'Diferenciar circuitos en serie y en paralelo y predecir qué ocurre si se funde una bombilla en cada caso.',
      'Aplicar la Ley de Ohm (V = I · R) con sus unidades exactas (voltios, amperios y ohmios) para resolver problemas.',
    ],
    sections: [
      {
        heading: '1. Elementos de un circuito y conexión serie vs. paralelo',
        paragraphs: [
          'La corriente eléctrica es el movimiento ordenado de electrones a través de un material CONDUCTOR (cobre, aluminio), recubierto por un AISLANTE (plástico, goma) por seguridad. Todo circuito básico necesita un GENERADOR (pila o batería que aporta voltaje), CONDUCTORES (cables), un RECEPTOR (bombilla, motor, zumbador que transforma la electricidad en luz, movimiento o sonido) y un ELEMENTO DE CONTROL (interruptor o pulsador).',
          'Si conectamos dos bombillas en SERIE (una detrás de otra en un solo camino), comparten el voltaje (lucen menos) y si se funde UNA, el circuito se abre y se apagan TODAS. En cambio, en PARALELO cada bombilla tiene su propia rama conectada directamente a la pila: reciben el voltaje completo (lucen al máximo) y si se funde una, las demás siguen encendidas (así se cablean todas las casas).',
        ],
      },
      {
        heading: '2. Las tres magnitudes eléctricas y la Ley de Ohm',
        paragraphs: [
          'En electricidad medimos tres magnitudes conectadas entre sí: el VOLTAJE o tensión (V, en voltios V) es la "fuerza" con la que la pila empuja a los electrones; la INTENSIDAD (I, en amperios A) es la cantidad de corriente que circula por el cable cada segundo; y la RESISTENCIA (R, en ohmios Ω) es la oposición que frena el paso de la corriente.',
          'La LEY DE OHM une las tres magnitudes en una fórmula que debes dominar a la perfección: V = I · R. Despejando con el triángulo de Ohm (V arriba, I y R abajo): I = V / R y R = V / I.',
        ],
        callout: {
          label: 'El triángulo mágico de Ohm (V arriba)',
          text: 'Tapa la letra que buscas: V = I × R · I = V ÷ R · R = V ÷ I. Recuerda siempre las unidades: Voltios (V), Amperios (A) y Ohmios (Ω).',
        },
      },
    ],
    referenceTable: {
      title: 'Magnitudes eléctricas y comparativa Serie vs. Paralelo',
      caption: 'Consulta fórmulas, unidades y comportamiento de ambos tipos de circuitos.',
      headers: ['Concepto', 'Símbolo / Fórmula', 'Unidad SI', 'Dato clave de examen'],
      rows: [
        ['Voltaje (Tensión)', 'V = I · R', 'Voltio (V)', 'Energía por carga que entrega la pila'],
        ['Intensidad', 'I = V / R', 'Amperio (A)', 'Cantidad de electrones por segundo'],
        ['Resistencia', 'R = V / I', 'Ohmio (Ω)', 'Oposición al paso de la corriente'],
        ['Circuito en SERIE', '1 solo camino', 'Rtotal = R1 + R2', 'Si se funde 1 bombilla, se apagan TODAS'],
        ['Circuito en PARALELO', 'Varias ramas independientes', 'Mismo V en cada rama', 'Si se funde 1 bombilla, las demás SIGUEN encendidas'],
      ],
    },
    workedExample: {
      title: 'Calcular la intensidad de corriente con la Ley de Ohm',
      problem:
        'Un circuito sencillo tiene una pila de 9 V conectada a una bombilla cuya resistencia es de 3 Ω. (1) ¿Qué intensidad circula por el circuito? (2) ¿Qué pasaría con la intensidad si duplicáramos la resistencia a 6 Ω?',
      steps: [
        {
          label: 'Paso 1 — Anotar los datos conocidos y la incógnita',
          explanation: 'V = 9 V, R = 3 Ω, buscamos I (en amperios).',
        },
        {
          label: 'Paso 2 — Despejar I en el triángulo de Ohm',
          explanation: 'Tapamos I → nos queda I = V / R = 9 V / 3 Ω.',
          result: 'I = 3 A (amperios)',
        },
        {
          label: 'Paso 3 — Analizar el cambio al duplicar R a 6 Ω',
          explanation: 'I = 9 / 6 = 1,5 A. Al doble de resistencia (freno), la corriente se reduce exactamente a la mitad.',
          result: 'I = 1,5 A (a mayor resistencia, menor intensidad).',
        },
      ],
      finalAnswer: 'Circulan 3 A. Si la resistencia se duplica a 6 Ω, la intensidad cae a la mitad (1,5 A).',
    },
    glossary: [
      {
        term: 'Ley de Ohm',
        definition: 'Relación fundamental de la electricidad: el voltaje es igual a la intensidad por la resistencia (V = I · R).',
      },
      {
        term: 'Conductor / Aislante',
        definition: 'Material que deja pasar bien la corriente (cobre, oro) frente al que la bloquea (plástico, madera seca).',
      },
      {
        term: 'Circuito en paralelo',
        definition: 'Conexión con ramas independientes donde cada receptor recibe todo el voltaje de la fuente.',
      },
      {
        term: 'Cortocircuito',
        definition: 'Conexión accidental sin resistencia entre los polos de la pila que provoca corriente peligrosamente alta.',
      },
    ],
    quickCheck: {
      question: 'En un circuito de 12 V conectado a una resistencia de 4 Ω, ¿qué intensidad de corriente circula?',
      options: ['48 A', '16 A', '3 A', '0,33 A'],
      correctIndex: 2,
      explanation: 'Según la Ley de Ohm, I = V / R = 12 V / 4 Ω = 3 A.',
    },
  },
  {
    topicId: 'te-t3',
    objectives: [
      'Aplicar los 4 pilares del pensamiento computacional: descomposición, reconocimiento de patrones, abstracción y algoritmos.',
      'Diseñar algoritmos claros mediante diagramas de flujo y programación por bloques (Scratch / MakeCode).',
      'Combinar correctamente secuencias, bucles (repetir), condicionales (si... entonces... si no) y variables.',
    ],
    sections: [
      {
        heading: '1. Los 4 pilares del pensamiento computacional',
        paragraphs: [
          'Antes de tocar el teclado, pensar como un ingeniero de software sigue cuatro pasos: (1) DESCOMPOSICIÓN (trocear un problema grande en subproblemas pequeños manejables), (2) PATRONES (detectar partes que se repiten para no hacerlas cien veces), (3) ABSTRACCIÓN (quedarse solo con los datos importantes e ignorar detalles irrelevantes) y (4) ALGORITMO (escribir la secuencia ordenada, finita y sin ambigüedades de pasos para resolverlo).',
        ],
      },
      {
        heading: '2. Estructuras básicas de programación: bucles, condicionales y variables',
        paragraphs: [
          'Cualquier videojuego o robot se construye combinando cuatro piezas lógicas: una SECUENCIA ejecuta instrucciones una tras otra en orden estricto; un BUCLE ("repetir 4 veces" o "por siempre") repite un bloque automáticamente ahorrando código; un CONDICIONAL ("SI toca el borde ENTONCES rebotar, SI NO avanzar") permite al programa tomar decisiones según lo que ocurra; y una VARIABLE es una "caja con nombre" en la memoria del ordenador que guarda un dato que cambia durante la partida (como puntos = 0, vidas = 3 o tiempo = 60).',
          'Cuando un programa no hace lo que esperabas no pasa nada: buscar y corregir ese fallo paso a paso se llama DEPURAR (debugging).',
        ],
        callout: {
          label: 'Diagramas de flujo: cada forma significa algo',
          text: 'Óvalo = Inicio / Fin · Rectángulo = Acción o proceso · Rombo = Decisión condicional (Sí / No) · Flechas = Orden de ejecución.',
        },
      },
    ],
    referenceTable: {
      title: 'Bloques fundamentales de programación en Scratch / MakeCode',
      caption: 'Asocia cada estructura lógica con su bloque y su uso real en un juego.',
      headers: ['Estructura', 'Qué hace', 'Ejemplo en Scratch', 'Ventaja clave'],
      rows: [
        ['Evento', 'Dispara el inicio de un código', 'Al presionar bandera verde / tecla espacio', 'Responde al usuario en tiempo real'],
        ['Secuencia', 'Ejecuta pasos uno tras otro', 'Mover 10 pasos → Decir "¡Hola!"', 'Orden exacto y predecible'],
        ['Bucle', 'Repite un bloque varias veces', 'Repetir 4 veces [avanzar 100, girar 90°]', 'Dibuja un cuadrado sin duplicar código'],
        ['Condicional', 'Toma una decisión Sí/No', 'Si <tocando moneda?> entonces sumar 1 a puntos', 'Hace inteligente al programa'],
        ['Variable', 'Guarda un valor que cambia', 'Dar a [puntos] el valor 0 / Sumar 10', 'Controla marcadores, vidas y cronómetros'],
      ],
    },
    workedExample: {
      title: 'Optimizar un algoritmo para dibujar un cuadrado con un bucle',
      problem:
        'Un alumno escribió 8 bloques seguidos: avanzar 100, girar 90°, avanzar 100, girar 90°, avanzar 100, girar 90°, avanzar 100, girar 90°. ¿Cómo lo mejora con pensamiento computacional y qué cambiaría para dibujar un triángulo equilátero?',
      steps: [
        {
          label: 'Paso 1 — Reconocer el patrón repetido',
          explanation: 'La pareja [avanzar 100 + girar 90°] se repite exactamente 4 veces.',
          result: 'Repetir 4 veces { avanzar 100 ; girar 90° }',
        },
        {
          label: 'Paso 2 — Adaptar la regla matemática (360° ÷ lados) para un triángulo',
          explanation: 'Para cerrar cualquier polígono regular el giro exterior es 360° ÷ n. En un triángulo (3 lados): 360° ÷ 3 = 120°.',
          result: 'Repetir 3 veces { avanzar 100 ; girar 120° }',
        },
      ],
      finalAnswer: 'Cuadrado: Repetir 4 [avanzar 100, girar 90°]. Triángulo equilátero: Repetir 3 [avanzar 100, girar 120°].',
    },
    glossary: [
      {
        term: 'Algoritmo',
        definition: 'Conjunto ordenado, preciso y finito de pasos para resolver un problema concreto.',
      },
      {
        term: 'Bucle (loop)',
        definition: 'Estructura que repite un bloque de instrucciones un número de veces o mientras se cumpla una condición.',
      },
      {
        term: 'Variable',
        definition: 'Espacio de memoria con nombre que almacena un dato cambiante (puntuación, vidas, nombre).',
      },
      {
        term: 'Depuración (debugging)',
        definition: 'Proceso de localizar y corregir errores (bugs) en un algoritmo o programa.',
      },
    ],
    quickCheck: {
      question: '¿Qué estructura de programación necesitas para guardar y actualizar el número de vidas restantes en un videojuego?',
      options: ['Un bucle infinito', 'Una variable', 'Un diagrama de óvalo', 'Un sensor de sonido'],
      correctIndex: 1,
      explanation:
        'Una variable funciona como una caja etiquetada ("vidas") cuyo número inicial es 3 y puede restarse o sumarse durante la partida.',
    },
  },
  {
    topicId: 'te-t4',
    objectives: [
      'Diferenciar hardware (CPU, RAM, almacenamiento y periféricos de entrada/salida) de software (sistema operativo y aplicaciones).',
      'Aplicar medidas prácticas de ciberseguridad: contraseñas robustas, verificación en dos pasos (2FA) y detección de phishing.',
      'Respetar la propiedad intelectual y elegir correctamente recursos con licencias Creative Commons (BY, NC, SA, ND).',
    ],
    sections: [
      {
        heading: '1. Hardware y Software: cómo funciona un ordenador por dentro',
        paragraphs: [
          'El HARDWARE es la parte física que puedes tocar. Su cerebro es la CPU (procesador), que ejecuta millones de cálculos por segundo. La MEMORIA RAM es la "mesa de trabajo" ultrarrápida donde están los programas abiertos, pero es VOLÁTIL (se borra al apagar el equipo). En cambio, el disco duro o SSD es la memoria de ALMACENAMIENTO permanente que guarda tus archivos aunque apagues el ordenador.',
          'Los PERIFÉRICOS comunican el ordenador con el exterior: de ENTRADA (teclado, ratón, micrófono, webcam), de SALIDA (monitor, altavoces, impresora) y de ENTRADA/SALIDA (pantalla táctil, memoria USB, router). Por su parte, el SOFTWARE son los programas: el SISTEMA OPERATIVO (Linux, Windows, macOS, Android) gestiona todo el hardware y permite ejecutar las APLICACIONES (navegador, procesador de textos, Scratch).',
        ],
      },
      {
        heading: '2. Ciberseguridad y licencias Creative Commons',
        paragraphs: [
          'Para proteger tus cuentas digitales usa CONTRASEÑAS ROBUSTAS (mínimo 12 caracteres combinando mayúsculas, minúsculas, números y símbolos, distintas en cada servicio) y activa la verificación en dos pasos (2FA). Desconfía siempre del PHISHING: correos o SMS falsos que suplantan a un banco, plataforma de juegos o instituto pidiéndote entrar en un enlace urgente para robar tu contraseña.',
          'Cuando buscas fotos o música en internet para un trabajo de 1º ESO, recuerda que casi todo tiene DERECHOS DE AUTOR (© Copyright: todos los derechos reservados). Para usar material legalmente sin copiar sin permiso, busca obras en Dominio Público o con licencias CREATIVE COMMONS (CC): BY obliga a citar al autor, NC prohíbe uso comercial, SA obliga a compartir igual y ND impide modificar la obra.',
        ],
        callout: {
          label: 'Memoria RAM vs. Disco SSD',
          text: 'RAM = mesa de estudio rápida pero temporal (al apagar se limpia). SSD / Disco duro = mochila o armario donde tus archivos quedan guardados para siempre.',
        },
      },
    ],
    referenceTable: {
      title: 'Componentes del ordenador y licencias Creative Commons',
      caption: 'Identifica cada pieza física y los cuatro símbolos de Creative Commons.',
      headers: ['Concepto / Símbolo', 'Categoría', 'Función o regla exacta'],
      rows: [
        ['CPU (Microprocesador)', 'Hardware interno', 'Cerebro que procesa instrucciones y cálculos'],
        ['Memoria RAM', 'Hardware interno', 'Memoria temporal rápida (volátil: se borra al apagar)'],
        ['Disco SSD / HDD', 'Hardware interno', 'Almacenamiento permanente de archivos y sistema'],
        ['Periféricos E / S', 'Hardware externo', 'Entrada (teclado, micro) · Salida (pantalla, altavoz) · Mixto (USB)'],
        ['CC BY (Atribución)', 'Licencia abierta', 'Puedes usar la obra siempre que cites al autor original'],
        ['CC BY-NC-SA', 'Licencia abierta', 'Citar autor + Sin uso comercial (NC) + Compartir igual (SA)'],
      ],
    },
    workedExample: {
      title: 'Elegir una foto legal y segura para una presentación escolar',
      problem:
        'Necesitas una foto de Bilbao para una exposición de clase y encuentras una imagen bajo licencia «CC BY-NC» creada por @AnePhoto. ¿Puedes incluirla en tu trabajo escolar y qué debes poner al pie?',
      steps: [
        {
          label: 'Paso 1 — Descifrar las siglas BY y NC',
          explanation: 'BY (Reconocimiento) exige mencionar a la autora. NC (No Comercial) prohíbe vender o sacar dinero con la imagen.',
        },
        {
          label: 'Paso 2 — Comprobar si el uso escolar cumple la licencia',
          explanation: 'Un trabajo de clase de 1º ESO es educativo y no comercial, así que cumple perfectamente NC.',
        },
        {
          label: 'Paso 3 — Añadir la atribución obligatoria',
          explanation: 'Debajo de la imagen escribes: "Foto: @AnePhoto (Licencia CC BY-NC)".',
          result: 'Sí puedes usarla citando a @AnePhoto y su licencia CC BY-NC.',
        },
      ],
      finalAnswer: 'Sí es legal usarla en clase porque no es uso comercial (NC), siempre que cites al pie a @AnePhoto (BY).',
    },
    glossary: [
      {
        term: 'Hardware / Software',
        definition: 'Hardware: componentes físicos tangibles del ordenador. Software: sistema operativo y programas.',
      },
      {
        term: 'Memoria RAM',
        definition: 'Memoria principal ultrarrápida y volátil que guarda los datos de los programas mientras están abiertos.',
      },
      {
        term: 'Phishing',
        definition: 'Engaño digital que imita a una web o empresa real para robar contraseñas o datos bancarios.',
      },
      {
        term: 'Creative Commons (CC)',
        definition: 'Licencias que permiten compartir y reutilizar obras creativas legalmente bajo condiciones claras (BY, NC, SA, ND).',
      },
    ],
    quickCheck: {
      question: '¿Qué ocurre con la información almacenada únicamente en la memoria RAM cuando apagas el ordenador?',
      options: [
        'Se guarda automáticamente en la nube de internet.',
        'Se borra por completo porque la RAM es una memoria volátil.',
        'Se imprime en la pantalla al volver a encenderlo.',
        'Pasa a ser permanente como en un disco SSD.',
      ],
      correctIndex: 1,
      explanation:
        'La RAM necesita electricidad constante para retener datos (es volátil); por eso siempre debemos guardar nuestros documentos en el disco SSD o en la nube.',
    },
  },
];
