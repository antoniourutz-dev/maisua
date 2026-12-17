import type { SubjectCourseContent } from '../types/subjects';

export const GEOGRAFIA_HISTORIA_CONTENT: SubjectCourseContent = {
  id: 'geografia-historia',
  language: 'castellano',
  supportsSpanishHelper: false,
  topics: [
    {
      id: 'gh-t1',
      number: 'BLOQUE 1',
      title: 'La Tierra, coordenadas geográficas y mapas (escala)',
      summary:
        'Para orientarnos en el planeta usamos paralelos (latitud Norte/Sur respecto al Ecuador) y meridianos (longitud Este/Oeste respecto a Greenwich). Los mapas reducen la realidad mediante una escala.',
      keyPoints: [
        'Latitud: distancia en grados (0° a 90°) desde el Ecuador hacia el Norte o el Sur.',
        'Longitud: distancia en grados (0° a 180°) desde el Meridiano de Greenwich (0°) hacia el Este o el Oeste.',
        'Escala 1:50.000 significa que 1 cm en el mapa equivale a 50.000 cm en la realidad (500 metros).',
        'Movimientos terrestres: Rotación (24 h → día y noche) y Traslación (365 días → estaciones del año).',
      ],
      examples: [
        {
          highlight: 'Coordenadas de Bilbao',
          content: '43° N, 2° 55′ O → Hemisferio Norte y al Oeste del meridiano de Greenwich.',
          note: 'Todo Euskadi está en latitud Norte y longitud Oeste.',
        },
        {
          highlight: 'Cálculo de escala',
          content: 'En un mapa 1:100.000, si dos pueblos están a 4 cm, la distancia real es 4 × 1 km = 4 km.',
          note: 'Truco rápido: quita 5 ceros para pasar centímetros a kilómetros.',
        },
        {
          highlight: 'Estaciones',
          content: 'Cuando en Euskadi es verano (junio), en Argentina (Hemisferio Sur) es invierno.',
          note: 'Se debe a la inclinación del eje terrestre (23,5°), no a estar más cerca del Sol.',
        },
      ],
      trick:
        'Latitud = "LA-Tierra en franjas horizontales" (Ecuador). Longitud = líneas "LARGAS" de polo a polo (Greenwich).',
      examTrap: {
        wrong: 'En verano hace calor porque la Tierra está mucho más cerca del Sol.',
        right: 'Las estaciones existen por la inclinación del eje de la Tierra al dar la vuelta al Sol.',
        why: 'De hecho, en julio la Tierra está en su punto más lejano al Sol (afelio), pero el hemisferio norte recibe los rayos más directos.',
      },
    },
    {
      id: 'gh-t2',
      number: 'BLOQUE 2',
      title: 'Relieve, aguas y climas del mundo y de Euskadi',
      summary:
        'La corteza terrestre cambia por fuerzas internas (placas tectónicas, volcanes) y externas (erosión del agua y el viento). En Euskadi conviven el clima oceánico verde del norte y el mediterráneo continentalizado de Rioja Alavesa.',
      keyPoints: [
        'Vertiente cantábrica vasca (ríos cortos y caudalosos: Nervión-Ibaizabal, Oria, Urola, Deba).',
        'Vertiente mediterránea vasca (ríos más largos que van al Ebro: Zadorra, Bayas).',
        'Clima oceánico (Bizkaia, Gipuzkoa, norte de Araba): temperaturas suaves y lluvias todo el año → bosques de robles y hayas.',
        'Clima de transición y mediterráneo interior (Llanada y Rioja Alavesa): inviernos fríos, veranos secos → viñedos y encinas.',
      ],
      examples: [
        {
          highlight: 'Montes Vascos',
          content: 'Aitxuri (1.551 m, en Aizkorri) y Gorbeia (1.482 m) actúan como barrera para las nubes del Cantábrico.',
          note: 'Por eso llueve mucho más en Donostia que en Laguardia.',
        },
        {
          highlight: 'Paisaje costero',
          content: 'El Flysch de Zumaia y la Reserva de la Biosfera de Urdaibai son ejemplos únicos de erosión marina y rías.',
          note: 'Saberes clave del currículo de Euskadi (Decreto 77/2023).',
        },
      ],
      trick:
        'Divisoria de aguas vasca: al norte de Gorbeia/Aizkorri el agua corre rápido al Cantábrico; al sur baja tranquila al Ebro.',
      examTrap: {
        wrong: 'Tiempo atmosférico y clima significan exactamente lo mismo.',
        right: 'El tiempo es lo que hace hoy (llueve esta tarde); el clima es la media de 30 años.',
        why: 'Un día caluroso en enero es "tiempo"; decir que Bilbao es húmedo y templado es "clima".',
      },
    },
    {
      id: 'gh-t3',
      number: 'BLOQUE 3',
      title: 'La Prehistoria: Paleolítico, Neolítico y Metales (Huella en Euskadi)',
      summary:
        'La Prehistoria va desde el origen del ser humano hasta la invención de la escritura (hacia el 3500 a. C.). Pasamos de cazar y recolectar (nómadas) a inventar la agricultura y vivir en poblados (sedentarios).',
      keyPoints: [
        'Paleolítico ("piedra tallada"): caza, pesca, recolección, dominio del fuego, nómadas y arte rupestre en cuevas.',
        'Neolítico ("piedra pulimentada"): revolución agrícola y ganadera, sedentarismo, cerámica y tejidos.',
        'Edad de los Metales (Cobre, Bronce, Hierro): metalurgia, rueda, comercio y monumentos megalíticos (dólmenes y crómlechs).',
        'Prehistoria en Euskadi: pinturas rupestres de Santimamiñe (Bizkaia) y Ekain (Gipuzkoa), y dólmenes de la Rioja Alavesa (Sorginetxe, Chabola de la Hechicera).',
      ],
      examples: [
        {
          highlight: 'Cuevas vascas',
          content: 'En Ekain (Deba) pintaron caballos y bisontes hace 14.000 años con carbón y ocre.',
          note: 'Son Patrimonio de la Humanidad por la UNESCO.',
        },
        {
          highlight: 'Megalitismo',
          content: 'Los dólmenes (como Sorginetxe en Araba) eran tumbas colectivas construidas con grandes losas de piedra.',
          note: 'En los montes vascos también abundan los harrespil (crómlechs).',
        },
      ],
      trick:
        'PALE-olítico = Nómadas con palos y piedra tallada. NEO-lítico = "Nueva" vida sedentaria con huertos y animales.',
      examTrap: {
        wrong: 'En el Paleolítico la gente ya cultivaba trigo y vivía en aldeas fijas.',
        right: 'La agricultura y los poblados permanentes nacieron en el Neolítico.',
        why: 'La revolución neolítica fue precisamente el paso de depredadores a productores de alimentos.',
      },
    },
    {
      id: 'gh-t4',
      number: 'BLOQUE 4',
      title: 'Edad Antigua: Mesopotamia, Egipto, Grecia y Roma en Euskadi',
      summary:
        'Con la escritura (cuneiforme en Mesopotamia y jeroglífica en Egipto) comienza la Historia. Grecia creó la democracia y la filosofía; Roma unificó el Mediterráneo y dejó calzadas, puertos y ciudades en Euskadi.',
      keyPoints: [
        'Primeras civilizaciones fluviales: Mesopotamia (ríos Tigris y Éufrates) y Egipto (río Nilo, faraones y pirámides).',
        'Grecia clásica: polis independientes (Atenas = democracia; Esparta = militar), teatro, Juegos Olímpicos y mitología.',
        'Roma: Monarquía → República → Imperio; derecho romano, latín, acueductos, calzadas y termas.',
        'Romanización en Euskadi: puerto de Oiasso (Irún), ciudad de Iruña-Veleia (Araba) y minas de Arditurri.',
      ],
      examples: [
        {
          highlight: 'Oiasso (Irún)',
          content: 'Fue un gran puerto comercial romano donde embarcaban mineral de hierro hacia el resto del Imperio.',
          note: 'Hoy puedes ver su museo y sus termas en Irún.',
        },
        {
          highlight: 'Democracia ateniense',
          content: 'En Atenas votaban en la Asamblea los ciudadanos varones libres (mujeres, esclavos y extranjeros quedaban fuera).',
          note: 'Es el origen de la democracia actual, aunque entonces era muy limitada.',
        },
      ],
      trick:
        'M-E-G-R: Mesopotamia (escritura) → Egipto (Nilo) → Grecia (democracia) → Roma (imperio y latín).',
      examTrap: {
        wrong: 'La Prehistoria terminó cuando apareció el hierro.',
        right: 'La Prehistoria terminó con la invención de la escritura (hacia el 3500 a. C.).',
        why: 'La escritura marca exactamente la frontera entre Prehistoria e Historia.',
      },
    },
  ],
  flashcards: [
    {
      id: 'gh-f1',
      category: 'Cartografía',
      front: '¿Qué diferencia hay entre latitud y longitud?',
      hint: 'Ecuador vs. Greenwich',
      back: 'Latitud = distancia al Ecuador (Norte/Sur). Longitud = distancia al Meridiano de Greenwich (Este/Oeste).',
    },
    {
      id: 'gh-f2',
      category: 'Escalas',
      front: 'En un mapa a escala 1:50.000, ¿cuántos metros reales son 2 cm?',
      hint: '2 × 50.000 cm = 100.000 cm',
      back: '1.000 metros (1 kilómetro exacto).',
    },
    {
      id: 'gh-f3',
      category: 'Euskadi',
      front: '¿Qué dos vertientes hidrográficas atraviesan Euskadi?',
      hint: 'Mar del norte vs. gran río del sur',
      back: 'Vertiente cantábrica (ríos cortos y caudalosos como Nervión y Oria) y vertiente mediterránea (ríos hacia el Ebro como el Zadorra).',
    },
    {
      id: 'gh-f4',
      category: 'Prehistoria',
      front: '¿Qué dos cuevas vascas destacan por su arte rupestre paleolítico?',
      hint: 'Una en Bizkaia (Urdaibai) y otra en Gipuzkoa (Deba)',
      back: 'Santimamiñe (Kortezubi, Bizkaia) y Ekain (Deba, Gipuzkoa).',
    },
    {
      id: 'gh-f5',
      category: 'Neolítico',
      front: '¿Qué gran cambio trajo la Revolución Neolítica?',
      hint: 'De buscar comida a producirla',
      back: 'Aparecieron la agricultura y la ganadería, el ser humano se volvió sedentario y nacieron los primeros poblados y la cerámica.',
    },
    {
      id: 'gh-f6',
      category: 'Edad Antigua',
      front: '¿Qué invento marca el paso de la Prehistoria a la Historia?',
      hint: 'Tablillas de arcilla en Mesopotamia',
      back: 'La invención de la escritura (hacia el 3500 a. C., escritura cuneiforme).',
    },
    {
      id: 'gh-f7',
      category: 'Grecia',
      front: '¿Qué era una «polis» griega?',
      hint: 'Atenas y Esparta eran dos ejemplos',
      back: 'Una ciudad-estado independiente con sus propias leyes, moneda y gobierno.',
    },
    {
      id: 'gh-f8',
      category: 'Roma en Euskadi',
      front: '¿Qué fue Oiasso en época romana?',
      hint: 'Actual ciudad fronteriza de Gipuzkoa',
      back: 'Un importante puerto y núcleo urbano romano situado en la actual Irún, conectado con las minas de Arditurri.',
    },
  ],
  practices: [
    {
      id: 'gh-p1',
      topicTitle: 'Coordenadas y escala',
      prompt: 'En un mapa a escala 1:100.000, la distancia entre Bilbao y Getxo mide 12 cm. ¿Cuál es la distancia real?',
      hint: '100.000 cm = 1 km. Multiplica los centímetros por 1 km.',
      options: ['1,2 km', '12 km', '120 km', '1.200 metros'],
      correctIndex: 1,
      explanation: 'Cada centímetro equivale a 100.000 cm = 1 km. Por tanto, 12 cm equivalen a 12 km.',
    },
    {
      id: 'gh-p2',
      topicTitle: 'Clima de Euskadi',
      prompt: '¿Por qué los ríos de la vertiente cantábrica vasca (Oria, Urola, Nervión) son cortos pero muy caudalosos?',
      hint: 'Piensa en la distancia entre los Montes Vascos y el mar, y en las lluvias.',
      options: [
        'Porque nacen en montañas muy cercanas al mar y reciben lluvias todo el año.',
        'Porque el mar Cantábrico empuja agua dulce hacia arriba.',
        'Porque nacen en el río Ebro y cruzan toda España.',
        'Porque solo llevan agua en verano.',
      ],
      correctIndex: 0,
      explanation: 'Los Montes Vascos están muy próximos a la costa y atrapan la humedad del Cantábrico, generando ríos cortos, rápidos y de caudal regular.',
    },
    {
      id: 'gh-p3',
      topicTitle: 'Prehistoria',
      prompt: '¿Cuál de estos elementos pertenece al Neolítico y NO al Paleolítico?',
      hint: 'Piensa en qué necesitas para guardar grano cosechado.',
      options: [
        'Caza de bisontes',
        'Pinturas rupestres en cuevas',
        'Agricultura, ganadería y cerámica',
        'Vida nómada en pequeñas tribus',
      ],
      correctIndex: 2,
      explanation: 'En el Neolítico se descubrieron la agricultura, la ganadería y la cerámica para almacenar excedentes en poblados sedentarios.',
    },
    {
      id: 'gh-p4',
      topicTitle: 'Prehistoria en Euskadi',
      prompt: '¿Qué es Sorginetxe (en Salvatierra/Agurain, Araba)?',
      hint: 'Monumentos hechos con grandes losas de piedra.',
      options: [
        'Un teatro romano',
        'Un dolmen megalítico usado como tumba colectiva',
        'Una pirámide egipcia',
        'Un castillo medieval',
      ],
      correctIndex: 1,
      explanation: 'Sorginetxe es uno de los dólmenes megalíticos mejor conservados del País Vasco, construido como enterramiento colectivo.',
    },
    {
      id: 'gh-p5',
      topicTitle: 'Grecia Clásica',
      prompt: '¿En qué polis griega nació la democracia como sistema de gobierno?',
      hint: 'La capital actual de Grecia lleva su nombre.',
      options: ['Esparta', 'Troya', 'Atenas', 'Cartago'],
      correctIndex: 2,
      explanation: 'Atenas desarrolló la democracia (poder del pueblo o demos), donde los ciudadanos varones libres debatían y votaban en la Asamblea.',
    },
    {
      id: 'gh-p6',
      topicTitle: 'Romanización en Euskadi',
      prompt: '¿Qué importante yacimiento romano de Álava fue una ciudad clave junto a la calzada Astorga-Burdeos?',
      hint: 'Su nombre une una palabra vasca y una romana.',
      options: ['Iruña-Veleia', 'Ekain', 'Atapuerca', 'Altamira'],
      correctIndex: 0,
      explanation: 'Iruña-Veleia (en Iruña de Oca, Álava) fue una destacada ciudad romana atravesada por la vía Ab Asturica Burdigalam.',
    },
  ],
  quiz: [
    {
      id: 'gh-q1',
      prompt: 'La línea imaginaria que divide la Tierra en Hemisferio Norte y Hemisferio Sur es...',
      options: ['El Meridiano de Greenwich', 'El Ecuador', 'El Trópico de Cáncer', 'El Círculo Polar'],
      correctIndex: 1,
      explanation: 'El Ecuador (paralelo 0°) divide el planeta en Hemisferio Norte y Hemisferio Sur.',
    },
    {
      id: 'gh-q2',
      prompt: '¿Qué causa directamente las estaciones del año?',
      options: [
        'La rotación de 24 horas',
        'La traslación junto con la inclinación del eje terrestre',
        'Las mareas de la Luna',
        'El viento del océano',
      ],
      correctIndex: 1,
      explanation: 'La traslación alrededor del Sol combinada con los 23,5° de inclinación del eje provoca las estaciones.',
    },
    {
      id: 'gh-q3',
      prompt: '¿Qué río vasco pertenece a la vertiente mediterránea (desemboca en el Ebro)?',
      options: ['Oria', 'Nervión', 'Zadorra', 'Urola'],
      correctIndex: 2,
      explanation: 'El Zadorra recorre Álava y vierte sus aguas al río Ebro (vertiente mediterránea).',
    },
    {
      id: 'gh-q4',
      prompt: '¿En qué etapa de la Prehistoria se construyeron las cuevas pintadas de Ekain y Santimamiñe?',
      options: ['Paleolítico', 'Neolítico', 'Edad del Hierro', 'Edad Antigua'],
      correctIndex: 0,
      explanation: 'El arte rupestre naturalista de animales en cuevas profundas es característico del Paleolítico superior.',
    },
    {
      id: 'gh-q5',
      prompt: '¿Entre qué dos grandes ríos surgió la civilización de Mesopotamia?',
      options: ['Nilo y Danubio', 'Tigris y Éufrates', 'Tíber y Rin', 'Ebro y Duero'],
      correctIndex: 1,
      explanation: 'Mesopotamia significa literalmente "tierra entre ríos" (el Tigris y el Éufrates).',
    },
    {
      id: 'gh-q6',
      prompt: '¿Cuál fue el orden cronológico de las tres grandes etapas políticas de Roma?',
      options: [
        'Imperio → Monarquía → República',
        'República → Monarquía → Imperio',
        'Monarquía → República → Imperio',
        'Democracia → Imperio → República',
      ],
      correctIndex: 2,
      explanation: 'Roma comenzó como Monarquía (753 a. C.), pasó a República (509 a. C.) y culminó en Imperio (27 a. C.).',
    },
  ],
  quickRounds: [
    {
      id: 'gh-r1',
      statement: 'La longitud mide la distancia hacia el Este o el Oeste desde el Meridiano de Greenwich.',
      isTrue: true,
      explanation: '¡Correcto! Greenwich es el meridiano 0° de referencia mundial.',
    },
    {
      id: 'gh-r2',
      statement: 'En el Paleolítico los humanos ya vivían en grandes ciudades amuralladas.',
      isTrue: false,
      explanation: '¡Trampa! En el Paleolítico eran nómadas; las ciudades surgieron mucho después, en la Edad de los Metales y Edad Antigua.',
    },
    {
      id: 'gh-r3',
      statement: 'La escritura marca el comienzo de la Historia y el fin de la Prehistoria.',
      isTrue: true,
      explanation: '¡Exacto! Nació en Mesopotamia hacia el 3500 a. C.',
    },
    {
      id: 'gh-r4',
      statement: 'Rioja Alavesa tiene un clima más seco y con más contraste térmico que la costa de Gipuzkoa.',
      isTrue: true,
      explanation: '¡Bien visto! Los Montes Vascos frenan las borrascas del Cantábrico.',
    },
    {
      id: 'gh-r5',
      statement: 'En la Atenas clásica, las mujeres y los esclavos tenían derecho a votar en la Asamblea.',
      isTrue: false,
      explanation: '¡Trampa! La democracia ateniense excluía a mujeres, personas esclavizadas y extranjeros (metecos).',
    },
    {
      id: 'gh-r6',
      statement: 'Oiasso (actual Irún) fue un puerto comercial importante durante la época romana.',
      isTrue: true,
      explanation: '¡Correcto! Conectaba las minas de Arditurri con las rutas marítimas romanas.',
    },
  ],
};

export const VALORES_ETICOS_CONTENT: SubjectCourseContent = {
  id: 'valores-eticos',
  language: 'castellano',
  supportsSpanishHelper: false,
  topics: [
    {
      id: 've-t1',
      number: 'BLOQUE 1',
      title: 'Autonomía moral, emociones y autoestima saludable',
      summary:
        'Crecer éticamente significa pasar de hacer algo solo por miedo al castigo (heteronomía) a decidir con criterio propio y responsabilidad (autonomía). Entender nuestras emociones nos ayuda a cuidarnos y respetar a los demás.',
      keyPoints: [
        'Autonomía moral: eliges lo justo porque entiendes por qué está bien, aunque nadie te mire.',
        'Heteronomía moral: haces algo solo porque te obligan, por presión de grupo o por miedo a un castigo.',
        'Empatía: ponerte en la piel de otra persona para comprender cómo se siente sin juzgarla.',
        'Asertividad: expresar tus ideas y decir «no» con respeto, sin agresividad ni pasividad.',
      ],
      examples: [
        {
          highlight: 'Asertividad en clase',
          content: '«No quiero reenviar esa foto sin permiso porque puede hacerle daño».',
          note: 'Firme, respetuoso y sin insultar a nadie.',
        },
        {
          highlight: 'Autonomía vs. presión',
          content: 'Devolver un billete que se le ha caído a una compañera aunque nadie te haya visto.',
          note: 'Decides por tus propios valores, no por vigilancia.',
        },
      ],
      trick:
        'AUTO-nomía = te gobiernas a ti mismo con cabeza y corazón. HETERO-nomía = decides solo por lo que dice otro.',
      examTrap: {
        wrong: 'Ser asertivo significa callarse siempre para no discutir con nadie.',
        right: 'Callarse siempre es pasividad; ser asertivo es defender tus derechos respetando los ajenos.',
        why: 'La asertividad es el punto medio equilibrado entre la pasividad y la agresividad.',
      },
    },
    {
      id: 've-t2',
      number: 'BLOQUE 2',
      title: 'Derechos Humanos, igualdad y convivencia democrática',
      summary:
        'Todas las personas nacen libres e iguales en dignidad y derechos (Declaración Universal de los Derechos Humanos, 1948). En democracia resolvemos conflictos con diálogo, normas justas y respeto a la diversidad.',
      keyPoints: [
        'Dignidad humana: toda persona vale por sí misma y nunca debe ser tratada como un objeto.',
        'Igualdad efectiva entre mujeres y hombres: desmontar estereotipos y repartir tareas y oportunidades por igual.',
        'Convención de los Derechos del Niño (1989): derecho a la educación, salud, juego, protección y ser escuchado.',
        'Resolución pacífica de conflictos: escucha activa, mediación escolar y acuerdos «yo gano – tú ganas».',
      ],
      examples: [
        {
          highlight: 'Estereotipo vs. Igualdad',
          content: 'Tanto chicas como chicos pueden ser ingenieros, bailarines, futbolistas o cuidadores.',
          note: 'El talento no tiene género.',
        },
        {
          highlight: 'Mediación escolar',
          content: 'Cuando hay un conflicto en el patio, una persona mediadora ayuda a que ambas partes se escuchen y pacten una solución.',
          note: 'Resuelve el problema de raíz en lugar de empeorarlo.',
        },
      ],
      trick:
        'Tus derechos terminan donde empiezan los derechos de los demás, y cada derecho conlleva un deber.',
      examTrap: {
        wrong: 'Los Derechos Humanos solo se aplican a las personas adultas que ya votan.',
        right: 'Los Derechos Humanos son universales: protegen a todas las personas desde que nacen.',
        why: 'Por eso son inalienables y universales, sin distinción de edad, origen o género.',
      },
    },
    {
      id: 've-t3',
      number: 'BLOQUE 3',
      title: 'Ciudadanía digital y prevención del ciberacoso',
      summary:
        'En internet, redes y videojuegos seguimos siendo personas reales. Una buena ciudadanía digital protege la privacidad, contrasta bulos (fake news) y nunca participa ni mira hacia otro lado ante el ciberacoso.',
      keyPoints: [
        'Huella digital: todo lo que subes, comentas o reenvías puede permanecer en la red.',
        'Netiqueta: mismas normas de respeto online que cara a cara.',
        'Ciberacoso (ciberbullying): reenviar burlas o excluir a alguien en un grupo también es acoso. El testigo activo corta la cadena y avisa a una persona adulta.',
        'Pensamiento crítico: verifica fuente, fecha y autor antes de creer o compartir una noticia viral.',
      ],
      examples: [
        {
          highlight: 'Testigo activo',
          content: 'Si en un grupo se burlan de un compañero, no te ríes ni reenvías: le apoyas en privado y avisas a tutoría o familia.',
          note: 'Pedir ayuda nunca es «chivarse»: es proteger a alguien.',
        },
        {
          highlight: 'Privacidad',
          content: 'Nunca publiques tu dirección, tu instituto o fotos de otras personas sin su consentimiento.',
          note: 'Protege tus datos personales y los ajenos.',
        },
      ],
      trick:
        'Regla del tablón: antes de publicar algo, pregúntate «¿me daría igual verlo colgado en la entrada del instituto?».',
      examTrap: {
        wrong: 'Si solo reenvío un meme cruel que creó otro, yo no tengo ninguna responsabilidad.',
        right: 'Reenviar y amplificar contenido hiriente te convierte en partícipe del ciberacoso.',
        why: 'Sin personas que compartan y rían el acoso, el agresor pierde su poder.',
      },
    },
    {
      id: 've-t4',
      number: 'BLOQUE 4',
      title: 'Ética ecosocial, límites del planeta y desarrollo sostenible',
      summary:
        'Vivimos en un planeta con recursos finitos (eco-dependencia). El currículo vasco destaca el consumo responsable, las 5R (Rechazar, Reducir, Reutilizar, Reparar, Reciclar) y los Objetivos de Desarrollo Sostenible (ODS).',
      keyPoints: [
        'Huella ecológica: superficie del planeta necesaria para producir lo que consumimos y absorber nuestros residuos.',
        'Economía circular frente a «usar y tirar»: alargar la vida útil reparando, compartiendo y reciclando.',
        'Movilidad sostenible: caminar, bicicleta y transporte público (metro, Euskotren, autobús) reducen el CO₂.',
        'Consumo responsable: preguntarnos si realmente necesitamos algo antes de comprarlo.',
      ],
      examples: [
        {
          highlight: 'Jerarquía de las 5R',
          content: 'Mejor usar botella reutilizable (Reducir) que comprar botellas de plástico aunque luego se reciclen.',
          note: 'El mejor residuo es el que nunca se produce.',
        },
        {
          highlight: 'Producto de cercanía (Km 0)',
          content: 'Comprar manzanas o verduras de temporada de baserris cercanos ahorra miles de kilómetros de transporte.',
          note: 'Cuida el clima y apoya la economía local.',
        },
      ],
      trick:
        'Antes de reciclar, piensa en las R que van delante: Reducir, Reutilizar y Reparar ahorran aún más energía.',
      examTrap: {
        wrong: 'Si tiro todo al contenedor amarillo, puedo consumir sin límite porque el planeta no sufre.',
        right: 'Reciclar ayuda, pero también consume agua y energía; lo más efectivo es reducir y reutilizar.',
        why: 'La primera prioridad ecológica es evitar generar residuos innecesarios.',
      },
    },
  ],
  flashcards: [
    {
      id: 've-f1',
      category: 'Ética personal',
      front: '¿Qué es la autonomía moral?',
      hint: 'Auto = uno mismo',
      back: 'Capacidad de decidir qué es justo con criterio propio y responsabilidad, sin actuar solo por miedo al castigo.',
    },
    {
      id: 've-f2',
      category: 'Comunicación',
      front: '¿Qué significa responder de forma asertiva?',
      hint: 'Ni agresivo ni pasivo',
      back: 'Expresar tus opiniones, sentimientos y límites con claridad y respeto hacia ti y hacia la otra persona.',
    },
    {
      id: 've-f3',
      category: 'Derechos',
      front: '¿En qué año se aprobó la Declaración Universal de los Derechos Humanos?',
      hint: 'Justo después de la II Guerra Mundial (ONU)',
      back: 'En 1948 (10 de diciembre), proclamando que todas las personas nacen libres e iguales en dignidad y derechos.',
    },
    {
      id: 've-f4',
      category: 'Convivencia',
      front: '¿Qué diferencia a la empatía de la lástima?',
      hint: 'Ponerte al mismo nivel',
      back: 'La empatía comprende las emociones del otro de igual a igual para acompañarlo y ayudarlo con respeto.',
    },
    {
      id: 've-f5',
      category: 'Digital',
      front: '¿Qué papel tiene el «testigo activo» frente al ciberacoso?',
      hint: 'No mirar hacia otro lado',
      back: 'No ríe ni reenvía burlas, apoya a la víctima y avisa inmediatamente a un adulto de confianza.',
    },
    {
      id: 've-f6',
      category: 'Sostenibilidad',
      front: '¿Qué mide la huella ecológica?',
      hint: 'Recursos + residuos',
      back: 'El impacto que genera nuestro estilo de vida sobre la naturaleza (tierra y agua necesarias para producir lo que consumimos y absorber residuos).',
    },
    {
      id: 've-f7',
      category: '5R',
      front: '¿Cuál es la R más importante de la economía circular antes de reciclar?',
      hint: 'Evitar generar el residuo',
      back: 'Reducir (y rechazar lo innecesario), seguido de Reutilizar y Reparar.',
    },
    {
      id: 've-f8',
      category: 'ODS',
      front: '¿Qué son los ODS (Objetivos de Desarrollo Sostenible)?',
      hint: 'Agenda 2030 de la ONU',
      back: '17 metas globales para acabar con la pobreza, proteger el planeta y garantizar paz e igualdad.',
    },
  ],
  practices: [
    {
      id: 've-p1',
      topicTitle: 'Autonomía vs Heteronomía',
      prompt: 'Ane recoge un papel del suelo del patio porque quiere cuidar el entorno común, aunque ningún profesor la está mirando. ¿Qué tipo de comportamiento demuestra?',
      hint: 'Nadie la obliga ni la vigila.',
      options: ['Heteronomía moral', 'Autonomía moral', 'Pasividad', 'Agresividad'],
      correctIndex: 1,
      explanation: 'Es autonomía moral porque actúa por convicción propia y responsabilidad, no por obligación externa.',
    },
    {
      id: 've-p2',
      topicTitle: 'Asertividad',
      prompt: 'Un compañero te pide copiar tu trabajo entero cinco minutos antes de entregarlo. ¿Cuál es la respuesta más asertiva?',
      hint: 'Di que no con respeto y ofrece una alternativa justa.',
      options: [
        '«¡Eres un vago, déjame en paz!»',
        'Se lo das entero aunque te moleste mucho.',
        '«No te lo puedo dejar copiar, pero si quieres te explico cómo hice el segundo apartado».',
        'Te escondes en el baño para no contestarle.',
      ],
      correctIndex: 2,
      explanation: 'Pone un límite claro sin agredir ni ceder en contra de sus propios valores.',
    },
    {
      id: 've-p3',
      topicTitle: 'Ciudadanía digital',
      prompt: 'En un chat de clase empiezan a circular un montaje burlándose de un compañero. ¿Qué acción demuestra responsabilidad ética?',
      hint: 'Corta la cadena del daño.',
      options: [
        'Reenviarlo a otro grupo diciendo «mira qué fuerte».',
        'No decir nada pero poner un emoji riéndose.',
        'No difundirlo, mostrar apoyo al compañero y avisar a un adulto o tutoría.',
        'Crear otro montaje para empatar.',
      ],
      correctIndex: 2,
      explanation: 'Un testigo activo frena la difusión, acompaña a la persona afectada y busca ayuda adulta.',
    },
    {
      id: 've-p4',
      topicTitle: 'Derechos e igualdad',
      prompt: '¿Qué es un estereotipo de género?',
      hint: 'Una etiqueta injusta basada solo en ser chico o chica.',
      options: [
        'Un derecho recogido en la ONU.',
        'Una idea simplista y prefijada sobre cómo deben ser o qué deben hacer chicas y chicos.',
        'Un acuerdo democrático de clase.',
        'Una norma de tráfico.',
      ],
      correctIndex: 1,
      explanation: 'Los estereotipos encasillan a las personas por su género y limitan su libertad para elegir sus aficiones o profesiones.',
    },
    {
      id: 've-p5',
      topicTitle: 'Ética ecosocial',
      prompt: '¿Cuál de estas acciones reduce MÁS tu huella ecológica diaria?',
      hint: 'Piensa en evitar residuos y emisiones desde el origen.',
      options: [
        'Comprar una botella de plástico cada mañana y tirarla al contenedor amarillo.',
        'Ir al instituto andando o en transporte público y llevar cantimplora reutilizable.',
        'Dejar las luces encendidas toda la tarde.',
        'Cambiar de móvil cada seis meses aunque funcione bien.',
      ],
      correctIndex: 1,
      explanation: 'Combinar movilidad sostenible y envases reutilizables reduce emisiones de CO₂ y evita fabricar plásticos de un solo uso.',
    },
    {
      id: 've-p6',
      topicTitle: 'Resolución de conflictos',
      prompt: 'Dos amigas discuten porque ambas quieren elegir la música del proyecto. ¿Qué método refleja una convivencia democrática?',
      hint: 'Buscan una solución donde las dos queden contentas.',
      options: [
        'Gana la que grite más fuerte.',
        'Escucharse por turnos y acordar combinar una canción de cada una o turnarse.',
        'Dejar de hablarse todo el trimestre.',
        'Obligar a una tercera persona a hacerlo todo.',
      ],
      correctIndex: 1,
      explanation: 'El diálogo con escucha activa y acuerdos compartidos resuelve el conflicto respetando a ambas partes.',
    },
  ],
  quiz: [
    {
      id: 've-q1',
      prompt: 'Actuar bien solo porque tienes miedo a que te castiguen es un ejemplo de...',
      options: ['Autonomía moral', 'Heteronomía moral', 'Empatía activa', 'Asertividad'],
      correctIndex: 1,
      explanation: 'En la heteronomía la norma viene solo desde fuera (miedo o premio), sin reflexión propia.',
    },
    {
      id: 've-q2',
      prompt: '¿Cuál es el punto equilibrado entre la pasividad y la agresividad al comunicarnos?',
      options: ['La indiferencia', 'La asertividad', 'La heteronomía', 'El anonimato'],
      correctIndex: 1,
      explanation: 'La asertividad permite defender nuestras ideas y límites respetando siempre a los demás.',
    },
    {
      id: 've-q3',
      prompt: '¿Qué documento internacional protege especialmente la educación, el juego y la seguridad de los menores?',
      options: [
        'La Convención sobre los Derechos del Niño',
        'El Código de Circulación',
        'La Ley de Ohm',
        'El Reglamento de Fútbol',
      ],
      correctIndex: 0,
      explanation: 'La Convención de los Derechos del Niño (ONU, 1989) garantiza los derechos específicos de la infancia y adolescencia.',
    },
    {
      id: 've-q4',
      prompt: '¿Qué debemos hacer antes de compartir una noticia impactante que llega por redes sociales?',
      options: [
        'Reenviarla rápido antes de que se borre',
        'Comprobar si la fuente es fiable y contrastarla',
        'Añadirle un título más exagerado',
        'Creerla si tiene muchos "me gusta"',
      ],
      correctIndex: 1,
      explanation: 'El pensamiento crítico digital exige verificar autoría, fecha y medios fiables para frenar bulos.',
    },
    {
      id: 've-q5',
      prompt: '¿Qué significa la economía circular?',
      options: [
        'Comprar y tirar lo más rápido posible',
        'Reducir, reutilizar, reparar y reciclar para alargar la vida de los productos y generar mínimos residuos',
        'Fabricar solo objetos redondos',
        'Usar exclusivamente bolsas de plástico nuevas',
      ],
      correctIndex: 1,
      explanation: 'La economía circular imita a la naturaleza cerrando el ciclo de los materiales para cuidar el planeta.',
    },
    {
      id: 've-q6',
      prompt: 'La huella ecológica mide...',
      options: [
        'El tamaño de nuestras zapatillas',
        'El impacto ambiental de nuestro consumo y residuos sobre el planeta',
        'La distancia en kilómetros hasta la escuela',
        'El número de amigos en redes sociales',
      ],
      correctIndex: 1,
      explanation: 'Expresa cuánta superficie productiva y recursos necesita la Tierra para sostener nuestro estilo de vida.',
    },
  ],
  quickRounds: [
    {
      id: 've-r1',
      statement: 'Ser asertivo significa saber decir «no» con respeto y sin herir a nadie.',
      isTrue: true,
      explanation: '¡Exacto! Asertividad = firmeza + respeto.',
    },
    {
      id: 've-r2',
      statement: 'Avisar a un profesor o a tu familia de un caso de ciberacoso es «chivarse» y está mal.',
      isTrue: false,
      explanation: '¡Falso! Proteger a una persona que sufre acoso es un acto valiente y responsable.',
    },
    {
      id: 've-r3',
      statement: 'El mejor residuo para el planeta es el que no se llega a generar.',
      isTrue: true,
      explanation: '¡Correcto! Por eso Reducir y Reutilizar van antes que Reciclar.',
    },
    {
      id: 've-r4',
      statement: 'Los Derechos Humanos solo valen en los países más ricos.',
      isTrue: false,
      explanation: '¡Trampa! Son universales: pertenecen a toda persona en cualquier lugar del mundo.',
    },
    {
      id: 've-r5',
      statement: 'La empatía consiste en intentar comprender cómo se siente otra persona poniéndonos en su lugar.',
      isTrue: true,
      explanation: '¡Muy bien! Es la base de la convivencia respetuosa.',
    },
    {
      id: 've-r6',
      statement: 'Publicar fotos de tus amigos sin preguntarles está bien si las fotos son divertidas.',
      isTrue: false,
      explanation: '¡Falso! La imagen personal es un derecho; siempre hace falta consentimiento.',
    },
  ],
};
