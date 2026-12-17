import type { SubjectCourseContent } from '../types/subjects';

export const MUSICA_CONTENT: SubjectCourseContent = {
  id: 'musica',
  language: 'castellano',
  supportsSpanishHelper: false,
  topics: [
    {
      id: 'mu-t1',
      number: 'BLOQUE 1',
      title: 'Las 4 cualidades del sonido y la salud auditiva',
      summary:
        'Todo sonido nace de una vibración que viaja por el aire en ondas. Lo distinguimos gracias a 4 cualidades fundamentales: Altura, Duración, Intensidad y Timbre. Además debemos proteger los oídos de la contaminación acústica.',
      keyPoints: [
        'Altura (Hz): distingue sonidos agudos (vibración rápida, ej. flauta/txistu) de graves (vibración lenta, ej. contrabajo).',
        'Duración (segundos/pulsos): distingue sonidos largos de cortos → se escribe con figuras musicales.',
        'Intensidad (dB): distingue sonidos fuertes (forte, f) de suaves (piano, p) → cuidado con superar 85 dB en auriculares.',
        'Timbre: «el color o huella» del sonido que nos permite reconocer una guitarra frente a un piano aunque toquen la misma nota.',
      ],
      examples: [
        {
          highlight: 'Misma nota, distinto timbre',
          content: 'Si un violín y un txistu tocan exactamente el mismo DO durante 2 segundos y al mismo volumen, los diferencias por su TIMBRE.',
          note: 'Cada voz e instrumento tiene un timbre único.',
        },
        {
          highlight: 'Salud auditiva',
          content: 'Regla 60/60 en auriculares: máximo 60% del volumen durante no más de 60 minutos seguidos.',
          note: 'La contaminación acústica daña el oído interno de forma irreversible.',
        },
      ],
      trick:
        'A-D-I-T: Altura (agudo/grave), Duración (largo/corto), Intensidad (fuerte/suave), Timbre (quién suena).',
      examTrap: {
        wrong: '«Sube la altura de la música» significa subir el volumen.',
        right: 'El volumen es la INTENSIDAD (fuerte/suave); la ALTURA es si una nota es aguda o grave.',
        why: 'En lenguaje cotidiano decimos «música alta», pero en Música eso es intensidad, nunca altura.',
      },
    },
    {
      id: 'mu-t2',
      number: 'BLOQUE 2',
      title: 'Lenguaje musical: pentagrama, notas, figuras y compases',
      summary:
        'La partitura es el mapa visual de la música: la posición vertical en el pentagrama (5 líneas y 4 espacios) indica la altura de la nota, y la forma de la figura indica cuánto dura.',
      keyPoints: [
        'Escala diatónica natural: DO – RE – MI – FA – SOL – LA – SI (7 notas que se repiten en octavas).',
        'Clave de Sol: se coloca al inicio en la 2ª línea y nos dice que esa línea es la nota SOL.',
        'Figuras y pulsos (en compás de 4/4): Redonda (4 pulsos), Blanca (2), Negra (1), Corchea (1/2), Semicorchea (1/4).',
        'Compases básicos: 2/4 (binario, ej. marcha/arin-arin), 3/4 (ternario, ej. vals/fandango), 4/4 (cuaternario, pop/rock).',
      ],
      examples: [
        {
          highlight: 'Equivalencias rítmicas',
          content: '1 Redonda (4) = 2 Blancas (2+2) = 4 Negras (1+1+1+1) = 8 Corcheas.',
          note: '¡Son fracciones matemáticas convertidas en ritmo!',
        },
        {
          highlight: 'El puntillo',
          content: 'Un puntito a la derecha de la figura le suma la MITAD de su valor: una blanca con puntillo dura 2 + 1 = 3 pulsos.',
          note: 'Muy frecuente en compases de 3/4.',
        },
      ],
      trick:
        'Cada figura dura exactamente la MITAD que la anterior: Redonda (4) → Blanca (2) → Negra (1) → Corchea (0,5).',
      examTrap: {
        wrong: 'Un silencio no dura ningún pulso porque no suena nada.',
        right: 'Cada figura tiene su silencio correspondiente con la MISMA duración exacta en pulsos.',
        why: 'El silencio es tan musical y medido como la nota que suena.',
      },
    },
    {
      id: 'mu-t3',
      number: 'BLOQUE 3',
      title: 'Familias de instrumentos e instrumentos tradicionales de Euskadi',
      summary:
        'Los instrumentos se clasifican por cómo producen el sonido (cuerda, viento, percusión y electrónicos). En Euskadi convivimos con una rica tradición de instrumentos propios que siguen sonando hoy.',
      keyPoints: [
        'Cuerda: frotada (violín, violonchelo), pulsada (guitarra, arpa) y percutida (piano).',
        'Viento: madera (flauta, clarinete, saxofón, txistu, alboka) y metal (trompeta, trombón, tuba).',
        'Percusión: altura determinada (xilófono, timbales) e indeterminada (batería, tamboril, pandero, txalaparta).',
        'Instrumentos vascos: Txistu (flauta de 3 agujeros tocada con una mano + tamboril), Txalaparta (tablones de madera tocados entre dos personas), Trikitixa (acordeón diatónico + pandero) y Alboka.',
      ],
      examples: [
        {
          highlight: 'Txalaparta (diálogo musical)',
          content: 'Dos intérpretes (ttakun y herrena) golpean verticalmente tablones de madera con makilak creando un diálogo rítmico único.',
          note: 'Uno de los símbolos musicales más internacionales de Euskadi.',
        },
        {
          highlight: '¡Ojo con el saxofón y el piano!',
          content: 'El saxofón es de VIENTO-MADERA (lleva lengüeta de caña) y el piano es de CUERDA PERCUTIDA (unos macillos golpean cuerdas).',
          note: 'Dos preguntas clásicas de examen en 1º ESO.',
        },
      ],
      trick:
        'Un buen músico mira CÓMO vibra el sonido, no solo de qué material brilla por fuera (saxofón = madera; piano = cuerda).',
      examTrap: {
        wrong: 'El saxofón es de viento-metal porque está fabricado con latón dorado.',
        right: 'El saxofón pertenece a VIENTO-MADERA porque el sonido nace en una lengüeta (caña) de madera.',
        why: 'En viento-metal el sonido nace al vibrar los propios labios contra una boquilla metálica.',
      },
    },
    {
      id: 'mu-t4',
      number: 'BLOQUE 4',
      title: 'La voz humana, texturas y géneros musicales',
      summary:
        'La voz es nuestro primer instrumento. Según la tesitura (registro agudo o grave) clasificamos las voces femeninas, masculinas y blancas (infantiles), y las combinamos en coros, ópera, folklore, jazz o pop-rock.',
      keyPoints: [
        'Voces femeninas (de aguda a grave): Soprano → Mezzosoprano → Contralto.',
        'Voces masculinas (de aguda a grave): Tenor → Barítono → Bajo.',
        'Voces blancas: voces infantiles y juveniles antes de la muda de la voz.',
        'Estructura de canción pop-rock: Intro → Estrofa → Estribillo (hook pegadizo) → Puente → Outro.',
      ],
      examples: [
        {
          highlight: 'Coro mixto',
          content: 'Un coro clásico a 4 voces reúne Sopranos, Contraltos, Tenores y Bajos cantando en armonía.',
          note: 'En Euskadi existe una enorme tradición coral (Orfeón Donostiarra, Sociedad Coral de Bilbao).',
        },
        {
          highlight: 'Estribillo (Chorus)',
          content: 'Es la parte que se repite con la melodía más pegadiza y el mensaje principal de la canción.',
          note: 'En forma musical suele anotarse como sección B.',
        },
      ],
      trick:
        'Mujeres: So-Me-Con (Soprano, Mezzo, Contralto). Hombres: Te-Ba-Ba (Tenor, Barítono, Bajo).',
      examTrap: {
        wrong: 'Tenor es la voz masculina más grave.',
        right: 'Tenor es la voz masculina más AGUDA; la más grave es el BAJO.',
        why: 'Piensa en «bajo» = abajo en el pentagrama = grave.',
      },
    },
  ],
  flashcards: [
    {
      id: 'mu-f1',
      category: 'Sonido',
      front: '¿Qué cualidad del sonido nos permite reconocer quién nos habla por teléfono?',
      hint: 'El «color» único de cada voz o instrumento',
      back: 'El Timbre.',
    },
    {
      id: 'mu-f2',
      category: 'Sonido',
      front: '¿Qué diferencia a la Altura de la Intensidad?',
      hint: 'Agudo/grave vs. Fuerte/suave',
      back: 'Altura = agudo o grave (Hz). Intensidad = fuerte (f) o suave (p) en decibelios (dB).',
    },
    {
      id: 'mu-f3',
      category: 'Ritmo',
      front: '¿Cuántos pulsos dura una Blanca con puntillo en 4/4?',
      hint: 'Blanca (2) + mitad de 2 (1)',
      back: '3 pulsos exactos (2 + 1 = 3).',
    },
    {
      id: 'mu-f4',
      category: 'Instrumentos',
      front: '¿A qué familia pertenece el saxofón?',
      hint: 'Tiene lengüeta de caña',
      back: 'Viento-madera (aunque su tubo sea metálico).',
    },
    {
      id: 'mu-f5',
      category: 'Euskadi',
      front: '¿Cómo se toca la txalaparta tradicional vasca?',
      hint: 'Madera, makilak y diálogo',
      back: 'Entre dos personas que golpean verticalmente tablones de madera con palos (makilak) alternando ritmos.',
    },
    {
      id: 'mu-f6',
      category: 'Euskadi',
      front: '¿Qué es el txistu?',
      hint: 'Se toca con la mano izquierda mientras la derecha toca el tamboril',
      back: 'Una flauta tradicional vasca de tres agujeros (viento-madera) tocada con una sola mano.',
    },
    {
      id: 'mu-f7',
      category: 'Voz',
      front: '¿Cuál es la voz femenina más aguda y la masculina más grave?',
      hint: 'Los dos extremos del coro',
      back: 'Soprano (femenina más aguda) y Bajo (masculina más grave).',
    },
    {
      id: 'mu-f8',
      category: 'Compases',
      front: '¿Qué compás tiene un vals o un fandango vasco?',
      hint: 'UN-dos-tres, UN-dos-tres',
      back: 'Compás ternario de 3/4 (tres tiempos por compás).',
    },
  ],
  practices: [
    {
      id: 'mu-p1',
      topicTitle: 'Cualidades del sonido',
      prompt: 'Una profesora te pide tocar la flauta más «piano» (p). ¿Qué cualidad del sonido estás cambiando?',
      hint: 'p = suave, f = fuerte.',
      options: ['La altura', 'La intensidad', 'El timbre', 'La duración'],
      correctIndex: 1,
      explanation: 'Piano (p) y forte (f) son matices de INTENSIDAD (volumen del sonido).',
    },
    {
      id: 'mu-p2',
      topicTitle: 'Figuras musicales',
      prompt: '¿Cuántas corcheas caben en una sola Blanca?',
      hint: '1 blanca = 2 negras; cada negra = 2 corcheas.',
      options: ['2 corcheas', '4 corcheas', '6 corcheas', '8 corcheas'],
      correctIndex: 1,
      explanation: 'Una blanca vale 2 pulsos y cada corchea vale medio pulso (0,5), así que caben 4 corcheas.',
    },
    {
      id: 'mu-p3',
      topicTitle: 'Familias instrumentales',
      prompt: '¿A qué subfamilia pertenece realmente el piano?',
      hint: 'Si abres su tapa ves cuerdas y martillos de fieltro.',
      options: ['Viento-madera', 'Cuerda percutida', 'Viento-metal', 'Percusión de membrana'],
      correctIndex: 1,
      explanation: 'Al pulsar una tecla, un macillo golpea (percute) cuerdas tensadas en su interior.',
    },
    {
      id: 'mu-p4',
      topicTitle: 'Folklore de Euskadi',
      prompt: '¿Qué pareja de instrumentos forma la combinación clásica de la «trikitixa» en las romerías vascas?',
      hint: 'Un acordeón pequeño acompañado de percusión de mano.',
      options: [
        'Acordeón diatónico y pandero',
        'Violín y trompeta',
        'Arpa y batería eléctrica',
        'Tuba y xilófono',
      ],
      correctIndex: 0,
      explanation: 'La trikitixa une tradicionalmente el acordeón diatónico pequeño (soinu txikia) con el pandero.',
    },
    {
      id: 'mu-p5',
      topicTitle: 'La voz humana',
      prompt: 'Ordena correctamente las voces femeninas de la más AGUDA a la más GRAVE:',
      hint: 'So – Me – Con.',
      options: [
        'Contralto → Mezzosoprano → Soprano',
        'Soprano → Mezzosoprano → Contralto',
        'Tenor → Soprano → Bajo',
        'Mezzosoprano → Soprano → Contralto',
      ],
      correctIndex: 1,
      explanation: 'De aguda a grave: Soprano (aguda), Mezzosoprano (media) y Contralto (grave).',
    },
    {
      id: 'mu-p6',
      topicTitle: 'Compases',
      prompt: '¿Qué figuras completan exactamente un compás de 4/4?',
      hint: 'La suma debe dar exactamente 4 pulsos.',
      options: [
        '1 blanca + 2 negras',
        '2 blancas + 1 negra',
        '1 redonda + 1 negra',
        '3 negras',
      ],
      correctIndex: 0,
      explanation: '1 blanca (2 pulsos) + 2 negras (1 + 1 = 2 pulsos) = 4 pulsos exactos.',
    },
  ],
  quiz: [
    {
      id: 'mu-q1',
      prompt: '¿Qué cualidad distingue un sonido agudo de uno grave?',
      options: ['Duración', 'Altura', 'Intensidad', 'Timbre'],
      correctIndex: 1,
      explanation: 'La altura (frecuencia en hercios) diferencia sonidos agudos y graves.',
    },
    {
      id: 'mu-q2',
      prompt: '¿En qué línea del pentagrama se escribe la nota SOL en Clave de Sol?',
      options: ['1ª línea', '2ª línea', '3ª línea', '5ª línea'],
      correctIndex: 1,
      explanation: 'La Clave de Sol nace dibujándose sobre la 2ª línea, dándole el nombre de SOL.',
    },
    {
      id: 'mu-q3',
      prompt: '¿Cuántos pulsos suma 1 negra + 2 corcheas + 1 blanca?',
      options: ['3 pulsos', '4 pulsos', '5 pulsos', '6 pulsos'],
      correctIndex: 1,
      explanation: '1 + (0,5 + 0,5) + 2 = 4 pulsos.',
    },
    {
      id: 'mu-q4',
      prompt: '¿Cuál de estos instrumentos es de percusión tradicional vasca?',
      options: ['Txalaparta', 'Violonchelo', 'Trombón', 'Oboe'],
      correctIndex: 0,
      explanation: 'La txalaparta es un idiófono de madera percutida tradicional de Euskadi.',
    },
    {
      id: 'mu-q5',
      prompt: '¿Cuál es la voz masculina más aguda?',
      options: ['Bajo', 'Barítono', 'Tenor', 'Contralto'],
      correctIndex: 2,
      explanation: 'De aguda a grave en hombres: Tenor, Barítono y Bajo.',
    },
    {
      id: 'mu-q6',
      prompt: 'El saxofón pertenece a la familia de...',
      options: ['Viento-metal', 'Viento-madera', 'Cuerda pulsada', 'Percusión'],
      correctIndex: 1,
      explanation: 'Produce el sonido mediante una lengüeta de caña (viento-madera).',
    },
  ],
  quickRounds: [
    {
      id: 'mu-r1',
      statement: 'El timbre permite distinguir un violín de un piano aunque toquen la misma nota.',
      isTrue: true,
      explanation: '¡Exacto! Es la huella sonora de cada instrumento.',
    },
    {
      id: 'mu-r2',
      statement: 'Una redonda dura 2 pulsos en un compás de 4/4.',
      isTrue: false,
      explanation: '¡Trampa! La redonda dura 4 pulsos; la que dura 2 pulsos es la blanca.',
    },
    {
      id: 'mu-r3',
      statement: 'El txistu es una flauta vasca de 3 agujeros que se toca con una sola mano.',
      isTrue: true,
      explanation: '¡Correcto! Con la otra mano el txistulari acompaña con el tamboril.',
    },
    {
      id: 'mu-r4',
      statement: 'Escuchar música a volumen máximo en auriculares durante horas es totalmente seguro.',
      isTrue: false,
      explanation: '¡Falso! Superar los 85 dB de forma prolongada provoca pérdida auditiva.',
    },
    {
      id: 'mu-r5',
      statement: 'El piano pertenece a la familia de cuerda percutida.',
      isTrue: true,
      explanation: '¡Muy bien! Sus macillos golpean cuerdas tensas.',
    },
    {
      id: 'mu-r6',
      statement: 'En un compás de 3/4 caben tres negras por compás.',
      isTrue: true,
      explanation: '¡Sí! El 3 indica 3 pulsos y el 4 indica que la negra vale 1 pulso.',
    },
  ],
};

export const TECNOLOGIA_CONTENT: SubjectCourseContent = {
  id: 'tecnologia',
  language: 'castellano',
  supportsSpanishHelper: false,
  topics: [
    {
      id: 'te-t1',
      number: 'BLOQUE 1',
      title: 'El proceso tecnológico y las estructuras resistentes',
      summary:
        'La Tecnología resuelve problemas reales siguiendo un método ordenado. Además, cualquier objeto (puente, bicicleta o silla) necesita una estructura capaz de aguantar esfuerzos sin romperse ni volcar.',
      keyPoints: [
        'Fases del proyecto tecnológico: 1. Detectar problema → 2. Investigar y diseñar (boceto/croquis) → 3. Planificar materiales → 4. Construir → 5. Probar y evaluar.',
        'Triangulación: el triángulo es el único polígono indeformable (por eso las grúas, torres y puentes como el Puente Colgante de Bizkaia están llenos de triángulos).',
        'Esfuerzos básicos: Tracción (estirar), Compresión (aplastar), Flexión (doblar) y Torsión (retorcer).',
        'Estabilidad: una estructura es más estable cuanto más ancha es su base y más bajo su centro de gravedad.',
      ],
      examples: [
        {
          highlight: 'Puente Bizkaia (Portugalete–Getxo)',
          content: 'Su estructura metálica usa cientos de triángulos de acero para ser ligera y súper resistente a la vez.',
          note: 'Patrimonio de la Humanidad y joya de la ingeniería vasca.',
        },
        {
          highlight: 'Esfuerzos en tu día a día',
          content: 'Las patas de una silla sufren COMPRESIÓN; las cadenas de un columpio sufren TRACCIÓN; una balda cargada de libros sufre FLEXIÓN.',
          note: '¡Mira a tu alrededor y los reconocerás al instante!',
        },
      ],
      trick:
        'Si un cuadrado de pajitas se tuerce, ponle una barra en diagonal: ¡has creado dos triángulos indeformables!',
      examTrap: {
        wrong: 'Un cuadrado sin diagonales es igual de rígido que un triángulo.',
        right: 'Un cuadrado se deforma fácilmente en rombo; solo el triángulo es indeformable.',
        why: 'Por eso la triangulación es el secreto nº 1 de puentes, grúas y cuadros de bicicleta.',
      },
    },
    {
      id: 'te-t2',
      number: 'BLOQUE 2',
      title: 'Electricidad básica, circuitos y Ley de Ohm (V = I · R)',
      summary:
        'Un circuito eléctrico cerrado permite que los electrones circulen desde la pila (generador) hasta una bombilla o motor (receptor), controlados por un interruptor.',
      keyPoints: [
        '3 magnitudes clave: Voltaje V (Voltios, «empuje» de la pila), Intensidad I (Amperios, «caudal» de corriente) y Resistencia R (Ohmios Ω, «freno» al paso).',
        'Ley de Ohm: V = I · R  →  I = V / R  →  R = V / I.',
        'Circuito en SERIE: una sola vía. Si se funde una bombilla, se apagan todas.',
        'Circuito en PARALELO: varias ramas independientes (como en casa). Si se funde una bombilla, las demás siguen encendidas.',
      ],
      examples: [
        {
          highlight: 'Cálculo con Ley de Ohm',
          content: 'Pila de 12 V conectada a una resistencia de 4 Ω → I = 12 / 4 = 3 Amperios.',
          note: 'A más resistencia, menos corriente circula.',
        },
        {
          highlight: 'Instalación de tu casa',
          content: 'Si apagas la luz de tu cuarto, la nevera de la cocina sigue funcionando porque están en PARALELO.',
          note: 'Además todas reciben el mismo voltaje.',
        },
      ],
      trick:
        'Triángulo «VIVA la Reina Isabel»: V arriba, I y R abajo. Tapa lo que buscas: I = V/R, R = V/I, V = I·R.',
      examTrap: {
        wrong: 'En un circuito en serie, si quitas una bombilla la otra sigue brillando igual.',
        right: 'Al quitarla el camino se corta (circuito abierto) y se apagan todas las bombillas en serie.',
        why: 'Solo los circuitos en paralelo mantienen caminos independientes.',
      },
    },
    {
      id: 'te-t3',
      number: 'BLOQUE 3',
      title: 'Pensamiento computacional, algoritmos y programación por bloques',
      summary:
        'Programar consiste en dar instrucciones claras, ordenadas y sin ambigüedad a un ordenador o robot (como en Scratch o micro:bit). Antes de escribir código pensamos el algoritmo.',
      keyPoints: [
        'Algoritmo: secuencia finita y ordenada de pasos para resolver un problema (como una receta exacta).',
        'Secuencia: instrucciones ejecutadas una detrás de otra en orden.',
        'Bucle (Repetir): ejecuta un bloque varias veces sin copiarlo mil veces.',
        'Condicional (Si ... entonces ... si no): permite al programa tomar decisiones según un sensor o variable.',
      ],
      examples: [
        {
          highlight: 'Condicional en un robot',
          content: 'SI (sensor detecta pared < 15 cm) ENTONCES girar 90° derecha; SI NO avanzar.',
          note: 'Así funciona un robot aspirador en casa.',
        },
        {
          highlight: 'Bucle para dibujar un cuadrado',
          content: 'REPETIR 4 veces { Avanzar 100 pasos; Girar 90° }.',
          note: 'De 8 instrucciones largas pasamos a solo 2 dentro de un bucle.',
        },
      ],
      trick:
        'Secuencia = orden. Bucle = repetir. Condicional = decidir (SI pasa X...). Variable = cajita que guarda un dato (ej. Puntos).',
      examTrap: {
        wrong: 'Un ordenador «adivina» lo que quieres decir aunque des las instrucciones desordenadas.',
        right: 'Los ordenadores ejecutan exactamente lo que programas, paso a paso; por eso el orden y la depuración (debugging) son esenciales.',
        why: 'Un error en el orden produce un bug aunque todas las piezas existan.',
      },
    },
    {
      id: 'te-t4',
      number: 'BLOQUE 4',
      title: 'Hardware, software, ciberseguridad y licencias digitales',
      summary:
        'Un ordenador combina piezas físicas (hardware) y programas (software). Usar bien la tecnología implica proteger contraseñas, evitar estafas (phishing) y respetar los derechos de autor (Creative Commons).',
      keyPoints: [
        'Hardware: lo físico que puedes tocar (CPU/procesador, memoria RAM, disco SSD, pantalla, teclado).',
        'Software: los programas y el sistema operativo (Linux, Windows, Android, Scratch, navegador).',
        'Ciberseguridad: contraseñas largas y únicas, verificación en dos pasos (2FA) y desconfiar de enlaces raros (phishing).',
        'Propiedad intelectual: el software libre y las licencias Creative Commons (CC) indican si puedes compartir o modificar una obra citando al autor.',
      ],
      examples: [
        {
          highlight: 'Contraseña robusta',
          content: '«Bilb0!Ria_2026#» es muchísimo más segura que «123456» o tu fecha de nacimiento.',
          note: 'Combina letras, números y símbolos, y no la compartas.',
        },
        {
          highlight: 'RAM vs. Disco SSD',
          content: 'La RAM es tu mesa de estudio (rápida pero se vacía al apagar); el SSD es tu estantería (guarda archivos aunque apagues).',
          note: 'Metáfora infalible para no confundir memorias.',
        },
      ],
      trick:
        'HARDware = duro (se puede tocar). SOFTware = blando (programas e información invisible).',
      examTrap: {
        wrong: 'La memoria RAM guarda tus fotos para siempre aunque apagues el ordenador.',
        right: 'La RAM es volátil (se borra al apagar); las fotos se guardan en el almacenamiento permanente (SSD/disco duro).',
        why: 'La RAM solo mantiene activos los programas abiertos en ese instante.',
      },
    },
  ],
  flashcards: [
    {
      id: 'te-f1',
      category: 'Estructuras',
      front: '¿Cuál es el único polígono rígido e indeformable usado en puentes y grúas?',
      hint: '3 lados',
      back: 'El triángulo (técnica de triangulación).',
    },
    {
      id: 'te-f2',
      category: 'Electricidad',
      front: 'Escribe la fórmula de la Ley de Ohm y sus unidades.',
      hint: 'V = ? · ?',
      back: 'V = I · R (Voltios = Amperios × Ohmios).',
    },
    {
      id: 'te-f3',
      category: 'Circuitos',
      front: '¿En qué tipo de circuito están conectadas las luces de una casa?',
      hint: 'Si se funde una, las demás siguen encendidas',
      back: 'En circuito en PARALELO.',
    },
    {
      id: 'te-f4',
      category: 'Programación',
      front: '¿Para qué sirve un bucle (repetir) en programación por bloques?',
      hint: 'Evita copiar lo mismo 10 veces',
      back: 'Para repetir automáticamente un conjunto de instrucciones un número de veces o hasta que se cumpla una condición.',
    },
    {
      id: 'te-f5',
      category: 'Programación',
      front: '¿Qué es una «variable» en un videojuego hecho en Scratch?',
      hint: 'Piensa en el marcador de puntos o vidas',
      back: 'Un espacio de memoria con nombre donde guardamos un valor que puede cambiar durante el programa (ej. Puntos, Tiempo).',
    },
    {
      id: 'te-f6',
      category: 'Informática',
      front: '¿Qué diferencia al Hardware del Software?',
      hint: 'Físico vs. lógico',
      back: 'Hardware son los componentes físicos (CPU, teclado, pantalla); Software son los programas y sistemas operativos.',
    },
    {
      id: 'te-f7',
      category: 'Ciberseguridad',
      front: '¿Qué es el «phishing»?',
      hint: 'Suena a «pescar» contraseñas',
      back: 'Una estafa digital (mensaje o correo falso) que se hace pasar por una empresa o banco para robarte contraseñas o datos.',
    },
    {
      id: 'te-f8',
      category: 'Licencias',
      front: '¿Qué indican las licencias Creative Commons (CC) en una imagen o música?',
      hint: 'Permisos claros del autor',
      back: 'Bajo qué condiciones puedes reutilizarla legalmente (por ejemplo, CC-BY exige citar al autor original).',
    },
  ],
  practices: [
    {
      id: 'te-p1',
      topicTitle: 'Ley de Ohm',
      prompt: 'Una pila de 9 V alimenta una resistencia de 3 Ω. ¿Qué intensidad de corriente (I) circula por el circuito?',
      hint: 'Usa I = V / R.',
      options: ['27 A', '3 A', '6 A', '0,33 A'],
      correctIndex: 1,
      explanation: 'Aplicando la Ley de Ohm: I = V / R = 9 V / 3 Ω = 3 Amperios.',
    },
    {
      id: 'te-p2',
      topicTitle: 'Circuitos',
      prompt: 'En unas luces de Navidad antiguas, se funde una bombilla y se apaga toda la tira de golpe. ¿Cómo estaban conectadas?',
      hint: 'Solo había un único camino para la electricidad.',
      options: ['En paralelo', 'En serie', 'Con energía solar', 'Sin cables'],
      correctIndex: 1,
      explanation: 'En un circuito en serie la corriente pasa por un solo camino; si se interrumpe en un punto, se apaga todo.',
    },
    {
      id: 'te-p3',
      topicTitle: 'Estructuras',
      prompt: '¿Qué esfuerzo soporta principalmente el cable de acero que sostiene una lámpara colgada del techo?',
      hint: 'El peso tira del cable intentando estirarlo.',
      options: ['Compresión', 'Tracción', 'Torsión', 'Flexión'],
      correctIndex: 1,
      explanation: 'La tracción aparece cuando dos fuerzas tiran de un elemento en sentidos opuestos intentando estirarlo.',
    },
    {
      id: 'te-p4',
      topicTitle: 'Programación por bloques',
      prompt: 'Un robot hace: «Repetir 3 veces: avanzar 2 casillas». ¿Cuántas casillas avanza en total?',
      hint: 'Multiplica las repeticiones por las casillas de cada vuelta.',
      options: ['2 casillas', '5 casillas', '6 casillas', '9 casillas'],
      correctIndex: 2,
      explanation: 'El bucle ejecuta «avanzar 2» tres veces seguidas: 3 × 2 = 6 casillas.',
    },
    {
      id: 'te-p5',
      topicTitle: 'Hardware y Software',
      prompt: '¿Cuál de los siguientes elementos es SOFTWARE y NO hardware?',
      hint: 'No puedes sostenerlo físicamente con la mano.',
      options: ['El procesador (CPU)', 'El teclado', 'El sistema operativo Linux', 'El disco duro SSD'],
      correctIndex: 2,
      explanation: 'Linux (o Windows/Android) es un sistema operativo, es decir, software.',
    },
    {
      id: 'te-p6',
      topicTitle: 'Ciberseguridad',
      prompt: 'Recibes un mensaje diciendo «¡Has ganado un móvil gratis, mete aquí tu contraseña del correo en 2 minutos!». ¿Qué es?',
      hint: 'Urgencia + premio imposible + pedir contraseña.',
      options: ['Una actualización oficial', 'Un intento de phishing (engaño)', 'Un algoritmo de Scratch', 'Un circuito en paralelo'],
      correctIndex: 1,
      explanation: 'Es phishing clásico: crea urgencia falsa para robarte tus credenciales. Nunca pulses ni entregues contraseñas.',
    },
  ],
  quiz: [
    {
      id: 'te-q1',
      prompt: '¿Cuál es el polígono indeformable clave para construir puentes y torres?',
      options: ['Cuadrado', 'Pentágono', 'Triángulo', 'Hexágono'],
      correctIndex: 2,
      explanation: 'El triángulo no puede deformarse sin variar la longitud de sus lados.',
    },
    {
      id: 'te-q2',
      prompt: 'Según la Ley de Ohm, si V = 12 V y R = 6 Ω, entonces I vale...',
      options: ['2 A', '6 A', '18 A', '72 A'],
      correctIndex: 0,
      explanation: 'I = V / R = 12 / 6 = 2 Amperios.',
    },
    {
      id: 'te-q3',
      prompt: 'En un circuito en paralelo con dos bombillas, si se funde una de ellas...',
      options: [
        'Se apaga la otra también',
        'La otra bombilla sigue encendida normalmente',
        'La pila explota',
        'La resistencia baja a cero',
      ],
      correctIndex: 1,
      explanation: 'Cada rama del circuito paralelo tiene su propio camino cerrado hacia la pila.',
    },
    {
      id: 'te-q4',
      prompt: '¿Qué estructura de programación permite elegir entre dos caminos según una condición?',
      options: ['Condicional (Si ... entonces ... si no)', 'Archivo PDF', 'Memoria RAM', 'Impresora 3D'],
      correctIndex: 0,
      explanation: 'Los condicionales evalúan si una condición es verdadera o falsa para decidir qué bloque ejecutar.',
    },
    {
      id: 'te-q5',
      prompt: '¿Cuál es el «cerebro» físico del ordenador que ejecuta las instrucciones?',
      options: ['La pantalla', 'La CPU (microprocesador)', 'El ratón', 'El altavoz'],
      correctIndex: 1,
      explanation: 'La CPU (Unidad Central de Procesamiento) realiza los cálculos y ejecuta las instrucciones.',
    },
    {
      id: 'te-q6',
      prompt: '¿Qué medida mejora de verdad la seguridad de tus cuentas digitales?',
      options: [
        'Usar «123456» en todas las apps',
        'Usar contraseñas largas y distintas y activar la verificación en 2 pasos',
        'Escribir tu clave en tu perfil público',
        'Pulsar todos los enlaces de premios desconocidos',
      ],
      correctIndex: 1,
      explanation: 'Contraseñas robustas únicas + doble factor (2FA) bloquean la gran mayoría de ataques.',
    },
  ],
  quickRounds: [
    {
      id: 'te-r1',
      statement: 'La triangulación hace que puentes y grúas sean rígidos y resistentes.',
      isTrue: true,
      explanation: '¡Exacto! El triángulo es la figura indeformable por excelencia.',
    },
    {
      id: 'te-r2',
      statement: 'En la Ley de Ohm, si aumenta la resistencia R manteniendo el mismo voltaje V, la corriente I también aumenta.',
      isTrue: false,
      explanation: '¡Trampa! I = V / R: a mayor resistencia (freno), MENOR intensidad de corriente.',
    },
    {
      id: 'te-r3',
      statement: 'La memoria RAM borra su contenido temporal cuando apagas el ordenador.',
      isTrue: true,
      explanation: '¡Correcto! Es memoria volátil de trabajo rápido.',
    },
    {
      id: 'te-r4',
      statement: 'El navegador web y Scratch son ejemplos de hardware.',
      isTrue: false,
      explanation: '¡Falso! Son programas, por lo tanto son SOFTWARE.',
    },
    {
      id: 'te-r5',
      statement: 'Un algoritmo es una secuencia ordenada de pasos para resolver una tarea.',
      isTrue: true,
      explanation: '¡Sí! Es la base del pensamiento computacional.',
    },
    {
      id: 'te-r6',
      statement: 'El phishing es un truco para robarte datos haciéndose pasar por una web o mensaje real.',
      isTrue: true,
      explanation: '¡Bien detectado! Revisa siempre el remitente y la dirección web.',
    },
  ],
};
