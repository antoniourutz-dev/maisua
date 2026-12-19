import type { SubjectLessonEnrichment } from '../types/subjects';

export const GEO_VALORES_EF_LESSONS: SubjectLessonEnrichment[] = [
  /* ============================================================
     GEOGRAFÍA E HISTORIA (Castellano — Decreto 77/2023 Euskadi)
     ============================================================ */
  {
    topicId: 'gh-t1',
    objectives: [
      'Comprender los movimientos de rotación y traslación terrestre y su relación con los días, los husos horarios y las estaciones.',
      'Localizar cualquier punto del planeta mediante la red geográfica de paralelos (latitud) y meridianos (longitud).',
      'Calcular distancias reales sobre un mapa utilizando escalas numéricas (1:50.000) y escalas gráficas.',
    ],
    sections: [
      {
        heading: '1. La Tierra en movimiento: rotación y traslación',
        paragraphs: [
          'La Tierra no está quieta: realiza dos movimientos simultáneos. En la rotación gira sobre su propio eje de oeste a este en 24 horas exactas, provocando la sucesión del día y la noche y los 24 husos horarios (cada 15° de longitud cambia una hora).',
          'En la traslación gira alrededor del Sol durante 365 días y 6 horas (esas 6 horas sobrantes se acumulan cada cuatro años en el 29 de febrero del año bisiesto). Gracias a que el eje terrestre está inclinado 23,5°, los rayos solares inciden con distinta inclinación a lo largo del año y originan las cuatro estaciones, siempre opuestas en el hemisferio norte y el sur.',
        ],
      },
      {
        heading: '2. Coordenadas geográficas: latitud y longitud',
        paragraphs: [
          'Para situar con precisión un barco, una montaña o tu ciudad, la Geografía divide la esfera en dos familias de líneas imaginarias. Los paralelos son círculos horizontales paralelos al Ecuador (0°), que divide la Tierra en hemisferio Norte y Sur. La distancia desde cualquier punto al Ecuador se llama LATITUD (de 0° a 90° N o S).',
          'Los meridianos son semicírculos verticales que unen el Polo Norte con el Polo Sur. El meridiano de referencia es el meridiano de Greenwich (0°), que divide el globo en hemisferio Este y Oeste. La distancia hasta Greenwich se llama LONGITUD (de 0° a 180° E u O). Por ejemplo, Bilbao está aproximadamente a 43° N, 3° O.',
        ],
        callout: {
          label: 'Truco infalible para no confundir latitud y longitud',
          text: 'PARALELOS = pisos horizontales (como peldaños de una escalera) → miden LATITUD (Norte / Sur). MERIDIANOS = gajos verticales de naranja → miden LONGITUD (Este / Oeste).',
        },
      },
      {
        heading: '3. Representar la Tierra: proyecciones y escala',
        paragraphs: [
          'Pasar una esfera 3D a un papel plano 2D siempre genera alguna distorsión (en forma o en tamaño), por lo que existen distintas proyecciones cartográficas (cilíndrica, cónica, acimutal). Además, ningún mapa es tan grande como la realidad: la ESCALA indica cuántas veces se ha reducido el terreno.',
          'Una escala numérica 1:50.000 significa que 1 cm en el mapa equivale a 50.000 cm en la realidad. Para pasarlo a kilómetros, quita cinco ceros (divides entre 100.000): 50.000 cm = 500 m = 0,5 km. Cuanto menor es el denominador (1:10.000), más detalle muestra el mapa.',
        ],
      },
    ],
    referenceTable: {
      title: 'Elementos clave de la red geográfica y escalas',
      caption: 'Usa esta tabla para interpretar cualquier mapa topográfico o atlas.',
      headers: ['Elemento', 'Línea de referencia (0°)', 'Dirección que mide', 'Valor máximo / Ejemplo'],
      rows: [
        ['Latitud (paralelos)', 'Ecuador (0°)', 'Norte (N) o Sur (S)', '0° a 90° (Donostia ≈ 43° N)'],
        ['Longitud (meridianos)', 'Meridiano de Greenwich (0°)', 'Este (E) u Oeste (O/W)', '0° a 180° (Donostia ≈ 2° O)'],
        ['Escala 1:100.000', '1 cm = 100.000 cm reales', 'Distancia horizontal', '1 cm en mapa = 1 km real'],
        ['Escala 1:50.000', '1 cm = 50.000 cm reales', 'Mapa topográfico detallado', '1 cm en mapa = 0,5 km (500 m)'],
        ['Trópicos y Círculos', 'Cáncer (23,5° N) / Capricornio (23,5° S)', 'Zonas climáticas térmicas', 'Círculos Polares a 66,5° N y S'],
      ],
    },
    workedExample: {
      title: 'Calcular una distancia real con escala 1:250.000',
      problem:
        'En un mapa de Euskadi a escala 1:250.000, la distancia en línea recta entre dos localidades mide 6 cm. ¿Cuántos kilómetros las separan en la realidad?',
      steps: [
        {
          label: 'Paso 1 — Interpretar la escala',
          explanation: '1:250.000 quiere decir que 1 cm en el mapa equivale a 250.000 cm en el terreno.',
          result: '1 cm = 250.000 cm',
        },
        {
          label: 'Paso 2 — Pasar centímetros a kilómetros (quitar 5 ceros)',
          explanation: 'Como 1 km = 100.000 cm, dividimos 250.000 : 100.000.',
          result: '1 cm = 2,5 km reales',
        },
        {
          label: 'Paso 3 — Multiplicar por los centímetros medidos',
          explanation: 'Multiplicamos 6 cm × 2,5 km/cm.',
          result: '6 × 2,5 = 15 km',
        },
      ],
      finalAnswer: 'Las dos localidades están separadas por 15 km en la realidad.',
    },
    glossary: [
      {
        term: 'Paralelo',
        definition: 'Círculo imaginario horizontal paralelo al Ecuador que permite medir la latitud.',
      },
      {
        term: 'Meridiano',
        definition: 'Semicírculo imaginario de polo a polo que permite medir la longitud y fijar la hora.',
      },
      {
        term: 'Escala cartográfica',
        definition: 'Proporción matemática entre una distancia medida en el mapa y su distancia real.',
      },
      {
        term: 'Solsticio / Equinoccio',
        definition: 'Fechas astronómicas que marcan el inicio de verano/invierno (solsticios) y primavera/otoño (equinoccios).',
      },
    ],
    quickCheck: {
      question: 'En un mapa a escala 1:100.000, dos pueblos están a 4 cm. ¿Cuál es la distancia real?',
      options: ['400 metros', '4 kilómetros', '40 kilómetros', '400 kilómetros'],
      correctIndex: 1,
      explanation:
        '100.000 cm equivalen exactamente a 1 km (100.000 : 100.000 = 1). Por tanto, 4 cm × 1 km = 4 km reales.',
    },
  },
  {
    topicId: 'gh-t2',
    objectives: [
      'Identificar las grandes formas del relieve continental y costero y los agentes que lo modelan.',
      'Diferenciar tiempo atmosférico de clima e interpretar correctamente un climograma (temperaturas y precipitaciones).',
      'Distinguir las tres grandes zonas climáticas de Euskadi (oceánica atlántica, transición y mediterránea de Rioja Alavesa) y sus ríos.',
    ],
    sections: [
      {
        heading: '1. El relieve terrestre y los grandes accidentes',
        paragraphs: [
          'La corteza terrestre cambia lentamente por dos tipos de fuerzas. Las fuerzas INTERNAS (placas tectónicas, terremotos y volcanes) levantan cordilleras y crean relieve nuevo. Las fuerzas EXTERNAS (agua de ríos y mar, viento, hielo, cambios de temperatura y acción humana) erosionan, transportan y sedimentan los materiales, rebajando las montañas y rellenando llanuras.',
          'En el relieve continental destacan llanuras, mesetas (llanuras elevadas), cordilleras y depresiones o valles. En el relieve costero encontramos cabos (salientes de tierra al mar, como Matxitxako), golfos o bahías (entrantes del mar, como La Concha), penínsulas, islas y rías (como la ría del Nervión-Ibaizabal o Urdaibai).',
        ],
      },
      {
        heading: '2. Tiempo vs. Clima y lectura de climogramas',
        paragraphs: [
          'No es lo mismo el TIEMPO atmosférico (estado de la atmósfera en un lugar y día concretos: "hoy llueve en Gasteiz") que el CLIMA (valores medios de temperatura y lluvia registrados durante al menos 30 años).',
          'Para estudiar un clima usamos el CLIMOGRAMA: una gráfica doble donde las barras azules muestran las precipitaciones mensuales (en mm o l/m²) y la línea roja muestra la temperatura media de cada mes (en °C). Si en algún mes la barra azul queda por debajo de la línea roja (con escala P = 2T), ese mes es árido o seco.',
        ],
      },
      {
        heading: '3. Relieve, ríos y climas de Euskadi',
        paragraphs: [
          'En el País Vasco, los Montes Vascos (Aizkorri, Gorbeia, Anboto) actúan como una divisoria de aguas natural. Al norte está la VERTIENTE CANTÁBRICA (Bizkaia y Gipuzkoa), con ríos cortos, rápidos y caudalosos todo el año (Nervión-Ibaizabal, Bidasoa, Oria, Urola, Deba) y clima OCEÁNICO: temperaturas suaves y lluvias abundantes todo el año.',
          'En el centro de Araba (Llanada Alavesa) aparece un clima de TRANSICIÓN más frío en invierno y menos lluvioso. Al sur de la Sierra de Toloño-Cantabria, en la Rioja Alavesa, domina el clima MEDITERRÁNEO de interior (veranos calurosos y secos) y sus aguas vierten a la VERTIENTE MEDITERRÁNEA a través del río Ebro y sus afluentes (Zadorra, Bayas).',
        ],
        callout: {
          label: 'Clima oceánico vs. mediterráneo en Euskadi',
          text: 'Bilbao o Donostia superan los 1.000 mm de lluvia anual sin meses secos; Laguardia (Rioja Alavesa) ronda los 450–500 mm y presenta clara sequía estival en julio y agosto.',
        },
      },
    ],
    referenceTable: {
      title: 'Climas y vertientes hidrográficas de Euskadi',
      caption: 'Compara el norte atlántico, el centro alavés y el sur junto al Ebro.',
      headers: ['Zona de Euskadi', 'Clima', 'Lluvias y temperaturas', 'Vertiente y ríos principales'],
      rows: [
        ['Bizkaia y Gipuzkoa', 'Oceánico (atlántico)', 'Muy abundantes (>1.000 mm), suaves todo el año', 'Cantábrica: Nervión, Oria, Deba, Urola, Bidasoa'],
        ['Llanada Alavesa (Vitoria-Gasteiz)', 'Transición oceánico-mediterráneo', 'Moderadas (~750 mm), inviernos fríos con heladas', 'Mediterránea: Zadorra, Bayas (afluentes del Ebro)'],
        ['Rioja Alavesa (Laguardia)', 'Mediterráneo interior', 'Escasas (~450 mm), veranos secos y calurosos', 'Mediterránea: río Ebro'],
      ],
    },
    workedExample: {
      title: 'Identificar un clima a partir de los datos de un climograma',
      problem:
        'Un climograma registra una temperatura media anual de 14 °C, oscilación térmica baja (invierno 9 °C, verano 20 °C) y 1.250 mm de lluvia repartidos durante los 12 meses sin ningún mes seco. ¿Qué clima es y qué paisaje natural le corresponde?',
      steps: [
        {
          label: 'Paso 1 — Analizar las temperaturas',
          explanation: 'Inviernos suaves (9 °C) y veranos frescos (20 °C) dan una amplitud térmica pequeña (11 °C), típica de zonas cercanas al mar.',
        },
        {
          label: 'Paso 2 — Analizar las precipitaciones',
          explanation: 'Más de 1.000 mm anuales sin estación seca descartan el clima mediterráneo o el desértico.',
        },
        {
          label: 'Paso 3 — Asociar clima y vegetación',
          explanation: 'Es un clima oceánico (como Donostia o Bilbao), con bosques caducifolios de robles y hayas y prados verdes.',
          result: 'Clima oceánico · Bosque atlántico (robledales, hayedos) y landas.',
        },
      ],
      finalAnswer: 'Clima oceánico (atlántico), con bosque caducifolio de robles y hayas y prados permanentes.',
    },
    glossary: [
      {
        term: 'Climograma',
        definition: 'Gráfico combinado de temperaturas medias mensuales (línea) y precipitaciones (barras).',
      },
      {
        term: 'Amplitud térmica',
        definition: 'Diferencia entre la temperatura media del mes más cálido y la del mes más frío.',
      },
      {
        term: 'Vertiente hidrográfica',
        definition: 'Conjunto de cuencas cuyos ríos desembocan en un mismo mar u océano.',
      },
      {
        term: 'Erosión',
        definition: 'Desgaste progresivo de las rocas y el relieve por acción del agua, el viento o el hielo.',
      },
    ],
    quickCheck: {
      question: '¿Por qué los ríos cantábricos de Euskadi (Oria, Deba, Nervión) son cortos y de caudal regular?',
      options: [
        'Porque nacen muy lejos del mar y apenas llueve en invierno.',
        'Porque nacen en montañas cercanas al mar Cantábrico y reciben lluvias abundantes todo el año.',
        'Porque desembocan en el río Ebro al sur de Álava.',
        'Porque se secan totalmente durante los meses de verano.',
      ],
      correctIndex: 1,
      explanation:
        'Los Montes Vascos están muy próximos a la costa cantábrica (recorrido corto con fuerte pendiente) y el clima oceánico aporta lluvias regulares los 12 meses.',
    },
  },
  {
    topicId: 'gh-t3',
    objectives: [
      'Situar cronológicamente las tres etapas de la Prehistoria (Paleolítico, Neolítico y Edad de los Metales) y el hito que da paso a la Historia.',
      'Explicar la Revolución Neolítica y cómo la agricultura y la ganadería transformaron las sociedades nómadas en sedentarias.',
      'Reconocer el patrimonio prehistórico de Euskadi (cuevas de Santimamiñe y Ekain, y monumentos megalíticos como Sorginetxe).',
    ],
    sections: [
      {
        heading: '1. ¿Cuándo empieza y cuándo acaba la Prehistoria?',
        paragraphs: [
          'La Prehistoria es la etapa más larga de la humanidad: comienza hace más de 2,5 millones de años con la aparición de los primeros homínidos capaces de fabricar herramientas de piedra, y termina hacia el 3.500–3.000 a. C. con la INVENCIÓN DE LA ESCRITURA en Mesopotamia y Egipto.',
          'Como no existen textos escritos de esa época, conocemos la Prehistoria gracias a la Arqueología, que excava y analiza restos materiales (huesos fósiles, utensilios de sílex, cerámicas, pinturas rupestres y tumbas).',
        ],
      },
      {
        heading: '2. Del Paleolítico nómada a la Revolución Neolítica',
        paragraphs: [
          'En el PALEOLÍTICO ("piedra tallada") los grupos humanos eran NÓMADAS: vivían de la caza, la pesca y la recolección (economía depredadora), se refugiaban en cuevas o cabañas temporales y dominaron un avance decisivo: el FUEGO, que permitió cocinar, calentarse, iluminar y ahuyentar fieras.',
          'Hacia el 8.000 a. C. estalló la REVOLUCIÓN NEOLÍTICA ("piedra pulimentada"): los seres humanos aprendieron a cultivar plantas (agricultura) y domesticar animales (ganadería). Al producir su propio alimento, ya no necesitaban desplazarse continuamente: se volvieron SEDENTARIOS, fundaron los primeros poblados estables e inventaron la cerámica (para almacenar grano y agua) y el tejido.',
        ],
        callout: {
          label: 'Clave de examen: el gran cambio del Neolítico',
          text: 'Paleolítico = piedra tallada + nómadas + cazadores-recolectores. Neolítico = piedra pulida + sedentarios + agricultura, ganadería, poblados y cerámica.',
        },
      },
      {
        heading: '3. Edad de los Metales y huella prehistórica en Euskadi',
        paragraphs: [
          'En la EDAD DE LOS METALES aprendieron a fundir primero el cobre, luego el bronce (aleación más dura de cobre y estaño) y finalmente el hierro. Nacieron la rueda, la vela, el arado, el comercio a larga distancia y las primeras diferencias sociales dentro de poblados amurallados. También se levantaron grandes construcciones de piedra llamadas MEGALITOS (menhires, dólmenes y crómlechs).',
          'Euskadi conserva un patrimonio prehistórico extraordinario: las cuevas paleolíticas de Ekain (Deba, con célebres caballos pintados) y Santimamiñe (Kortezubi, Urdaibai), declaradas Patrimonio de la Humanidad por la UNESCO, además de impresionantes dólmenes megalíticos como Sorginetxe y Aizkomendi en Araba, o los crómlechs pirenaicos de Oiartzun.',
        ],
      },
    ],
    referenceTable: {
      title: 'Comparativa completa de las tres etapas de la Prehistoria',
      caption: 'Repasa economía, vivienda, tecnología y ejemplos reales de Euskadi.',
      headers: ['Etapa', 'Economía y modo de vida', 'Inventos y técnica', 'Arte y patrimonio en Euskadi'],
      rows: [
        ['Paleolítico', 'Caza, pesca y recolección · Nómadas', 'Piedra tallada (bifaces), hueso, fuego', 'Pintura rupestre naturalista: Ekain y Santimamiñe'],
        ['Neolítico', 'Agricultura y ganadería · Sedentarios', 'Piedra pulida, cerámica, telar, hoz', 'Pintura esquemática · Primeros poblados'],
        ['Edad de los Metales', 'Comercio y especialización · Poblados fortificados', 'Metalurgia (cobre, bronce, hierro), rueda, vela, arado', 'Megalitismo: dólmenes de Sorginetxe, Aizkomendi y Chabola de la Hechicera'],
      ],
    },
    workedExample: {
      title: 'Clasificar un yacimiento arqueológico por sus restos',
      problem:
        'Un equipo de arqueología encuentra en una excavación restos de trigo carbonizado, vasijas de barro cocido, una hoz de piedra pulimentada y cimientos circulares de casas estables, pero ningún objeto de metal ni textos escritos. ¿A qué etapa pertenece?',
      steps: [
        {
          label: 'Paso 1 — Descartar la Edad Antigua y los Metales',
          explanation: 'No hay escritura (luego es Prehistoria) ni objetos metálicos (no es Edad de los Metales).',
        },
        {
          label: 'Paso 2 — Analizar los indicios decisivos',
          explanation: 'Trigo + hoz = agricultura; casas estables = sedentarismo; barro cocido = cerámica; piedra pulida = técnica neolítica.',
        },
        {
          label: 'Paso 3 — Emitir la conclusión justificada',
          explanation: 'Todos los rasgos corresponden de lleno a la etapa productora de la Prehistoria.',
          result: 'Pertenece al Neolítico.',
        },
      ],
      finalAnswer: 'El yacimiento pertenece al Neolítico porque muestra agricultura, sedentarismo, cerámica y piedra pulimentada sin metalurgia.',
    },
    glossary: [
      {
        term: 'Nómada / Sedentario',
        definition: 'Nómada: se desplaza siguiendo caza y frutos. Sedentario: vive permanentemente en un poblado fijo.',
      },
      {
        term: 'Arte rupestre',
        definition: 'Pinturas y grabados realizados sobre paredes y techos de cuevas prehistóricas (Ekain, Santimamiñe).',
      },
      {
        term: 'Dolmen',
        definition: 'Monumento megalítico funerario formado por grandes losas verticales cubiertas por una losa horizontal.',
      },
      {
        term: 'Arqueología',
        definition: 'Ciencia que estudia el pasado humano excavando e interpretando restos materiales.',
      },
    ],
    quickCheck: {
      question: '¿Qué acontecimiento histórico marca el final de la Prehistoria y el inicio de la Historia?',
      options: [
        'El descubrimiento del fuego en el Paleolítico.',
        'La construcción de los primeros dólmenes megalíticos.',
        'La invención de la escritura hacia el 3.500–3.000 a. C.',
        'La caída del Imperio romano en el año 476 d. C.',
      ],
      correctIndex: 2,
      explanation:
        'La aparición de los primeros sistemas de escritura (cuneiforme en Mesopotamia y jeroglífica en Egipto) permite estudiar la historia con fuentes escritas.',
    },
  },
  {
    topicId: 'gh-t4',
    objectives: [
      'Comprender el nacimiento de las primeras civilizaciones fluviales en Mesopotamia (Tigris y Éufrates) y Egipto (Nilo).',
      'Reconocer las grandes aportaciones culturales y políticas de la Grecia clásica (polis, democracia, teatro, Juegos Olímpicos).',
      'Identificar la evolución de Roma y sus principales restos arqueológicos en Euskadi (Iruña-Veleia y Oiasso).',
    ],
    sections: [
      {
        heading: '1. Civilizaciones fluviales: Mesopotamia y Egipto',
        paragraphs: [
          'Las primeras grandes civilizaciones de la Edad Antigua surgieron junto a ríos fértiles que permitían enormes cosechas mediante canales de regadío. En MESOPOTAMIA ("tierra entre ríos", entre el Tigris y el Éufrates) nacieron las primeras ciudades-Estado (Ur, Babilonia), la escritura cuneiforme sobre tablillas de arcilla y el Código de Hammurabi, uno de los primeros códigos de leyes escritas.',
          'En el valle del Nilo floreció EGIPTO, gobernado por el faraón (rey considerado un dios viviente), con una sociedad muy jerarquizada, escritura jeroglífica sobre papiro y monumentales templos y tumbas (pirámides de Keops, Kefrén y Micerinos) ligadas a la creencia en la vida tras la muerte y la momificación.',
        ],
      },
      {
        heading: '2. Grecia clásica: polis, democracia y pensamiento racional',
        paragraphs: [
          'La antigua Grecia no era un único reino unido, sino un conjunto de ciudades-Estado independientes llamadas POLIS (como Atenas y Esparta) que compartían lengua, dioses olímpicos y celebraciones comunes como los Juegos Olímpicos.',
          'En Atenas (siglo V a. C.) nació la DEMOCRACIA ("gobierno del pueblo"), donde los ciudadanos varones libres debatían y votaban leyes en la Asamblea (aunque mujeres, extranjeros y esclavos quedaban excluidos). Grecia nos legó además la filosofía, el teatro, la historia científica y los órdenes arquitectónicos (dórico, jónico y corintio) visibles en el Partenón.',
        ],
      },
      {
        heading: '3. Roma y la romanización de Euskadi',
        paragraphs: [
          'Roma pasó por tres etapas políticas: Monarquía (753–509 a. C.), República (509–27 a. C., con el Senado y expansión por el Mediterráneo) e Imperio (27 a. C.–476 d. C., iniciado por Augusto). Su legado transformó Europa entera: el latín (del que proceden el castellano y el francés), el Derecho romano, las calzadas, acueductos, puentes, termas y teatros.',
          'El actual territorio vasco también vivió la ROMANIZACIÓN. Destacan dos yacimientos fundamentales: OIASSO (actual Irun), un activo puerto marítimo y centro minero con termas romanas, e IRUÑA-VELEIA (cerca de Vitoria-Gasteiz), gran ciudad amurallada situada junto a la calzada romana Astorga-Burdeos.',
        ],
        callout: {
          label: 'Dato clave del Decreto 77/2023 en Euskadi',
          text: 'A pesar de la intensa romanización (calzadas, comercio, ciudades como Oiasso e Iruña-Veleia), el euskera sobrevivió como lengua prerromana única en Europa Occidental.',
        },
      },
    ],
    referenceTable: {
      title: 'Grandes civilizaciones de la Edad Antigua',
      caption: 'Sintetiza ubicación, gobierno, escritura y legado cultural de cada civilización.',
      headers: ['Civilización', 'Río / Espacio', 'Organización política', 'Legado imprescindible'],
      rows: [
        ['Mesopotamia', 'Tigris y Éufrates', 'Ciudades-Estado e imperios', 'Escritura cuneiforme, leyes de Hammurabi, zigurats'],
        ['Egipto', 'Río Nilo', 'Monarquía teocrática (Faraón)', 'Jeroglíficos, pirámides, calendario solar, medicina'],
        ['Grecia', 'Mar Egeo y Mediterráneo', 'Polis (democracia en Atenas)', 'Democracia, filosofía, teatro, Partenón, JJ. OO.'],
        ['Roma', 'Península Itálica → Imperio', 'Monarquía → República → Imperio', 'Latín, Derecho, calzadas, acueductos · Oiasso e Iruña-Veleia'],
      ],
    },
    workedExample: {
      title: 'Ordenar hitos de la Edad Antigua en una línea del tiempo (a. C. vs. d. C.)',
      problem:
        'Ordena del más antiguo al más reciente: (A) Nacimiento del Imperio romano con Augusto (27 a. C.), (B) Democracia de Pericles en Atenas (450 a. C.), (C) Caída del Imperio romano de Occidente (476 d. C.), (D) Fundación tradicional de Roma (753 a. C.).',
      steps: [
        {
          label: 'Paso 1 — Recordar la regla de los años a. C.',
          explanation: 'En las fechas anteriores al año 1 (a. C.), los números se cuentan hacia atrás: cuanto MAYOR es el número, MÁS ANTIGUO es el hecho.',
        },
        {
          label: 'Paso 2 — Ordenar los años a. C. de mayor a menor',
          explanation: '753 a. C. (D) es anterior a 450 a. C. (B), que es anterior a 27 a. C. (A).',
          result: 'D (753 a. C.) → B (450 a. C.) → A (27 a. C.)',
        },
        {
          label: 'Paso 3 — Añadir los años d. C. en orden creciente',
          explanation: 'El único año d. C. es 476 d. C. (C), que marca el fin de la Edad Antigua.',
          result: 'D → B → A → C',
        },
      ],
      finalAnswer: 'Orden cronológico correcto: D (753 a. C.) → B (450 a. C.) → A (27 a. C.) → C (476 d. C.).',
    },
    glossary: [
      {
        term: 'Polis',
        definition: 'Ciudad-Estado independiente de la antigua Grecia con gobierno, leyes y ejército propios.',
      },
      {
        term: 'Romanización',
        definition: 'Proceso por el cual los pueblos conquistados adoptaron el latín, las leyes y costumbres romanas.',
      },
      {
        term: 'Faraón',
        definition: 'Rey absoluto del antiguo Egipto, considerado representante divino en la Tierra.',
      },
      {
        term: 'Oiasso / Iruña-Veleia',
        definition: 'Principales yacimientos urbanos romanos de Euskadi (puerto de Irun y ciudad en Araba).',
      },
    ],
    quickCheck: {
      question: '¿Cuál de estos yacimientos fue un importante puerto romano en el actual territorio de Gipuzkoa?',
      options: ['Santimamiñe', 'Oiasso (Irun)', 'Sorginetxe', 'Ekain'],
      correctIndex: 1,
      explanation:
        'Oiasso (bajo la actual Irun) fue un gran puerto romano con termas y actividad minera. Santimamiñe y Ekain son cuevas paleolíticas y Sorginetxe un dolmen.',
    },
  },

  /* ============================================================
     VALORES CÍVICOS Y ÉTICOS (Castellano — Decreto 77/2023)
     ============================================================ */
  {
    topicId: 've-t1',
    objectives: [
      'Comprender qué es la autonomía moral frente a la presión de grupo y cómo tomar decisiones responsables.',
      'Identificar emociones básicas y aplicar técnicas de regulación emocional y comunicación asertiva.',
      'Construir una autoestima sana basada en el respeto propio y la aceptación de los errores como aprendizaje.',
    ],
    sections: [
      {
        heading: '1. Heteronomía vs. Autonomía moral',
        paragraphs: [
          'Cuando somos muy pequeños seguimos normas solo por miedo al castigo o por conseguir un premio: eso se llama HETERONOMÍA (las reglas vienen únicamente de fuera). Al entrar en la adolescencia desarrollamos la AUTONOMÍA MORAL: la capacidad de reflexionar por nosotros mismos, entender por qué una acción es justa o injusta y elegir hacer lo correcto aunque nadie nos mire.',
          'Ser autónomo no significa "hacer lo que me dé la gana sin pensar en nadie", sino pensar con criterio propio, resistir la presión de grupo cuando te empujan a dañar a alguien y asumir las consecuencias de tus decisiones.',
        ],
      },
      {
        heading: '2. Inteligencia emocional y comunicación asertiva',
        paragraphs: [
          'Todas las emociones (alegría, tristeza, miedo, enfado, sorpresa) son naturales y útiles porque nos dan información. El problema nunca es SENTIR enfado, sino qué haces con él. La regulación emocional consiste en hacer una pausa (respirar, contar hasta diez, nombrar lo que sientes) antes de reaccionar.',
          'Al comunicarnos ante un conflicto existen tres estilos: el PASIVO (callo lo que necesito y me dejo pisar), el AGRESIVO (grito, insulto o impongo sin respetar al otro) y el ASERTIVO (expreso con calma lo que siento y necesito respetando también al otro). La fórmula mágica del mensaje "yo" dice: "Cuando pasa X, yo me siento Y, y necesito Z."',
        ],
        callout: {
          label: 'Fórmula de la comunicación asertiva',
          text: '«Cuando me interrumpes mientras explico (hecho), me siento frustrado (emoción); por favor, déjame terminar y luego te escucho (petición respetuosa).»',
        },
      },
    ],
    referenceTable: {
      title: 'Los 3 estilos de comunicación ante un conflicto',
      caption: 'Compara cómo responde cada estilo cuando alguien se cuela o te molesta.',
      headers: ['Estilo', 'Actitud hacia uno mismo', 'Actitud hacia los demás', 'Ejemplo de respuesta'],
      rows: [
        ['Pasivo', 'No defiende sus derechos', 'Cede siempre para evitar roces', '«Bueno, da igual, pasa tú...» (pero se queda mal)'],
        ['Agresivo', 'Impone su voluntad', 'Falta al respeto, grita o amenaza', '«¡Quítate de en medio, egoísta!»'],
        ['Asertivo (ideal)', 'Defiende sus derechos con firmeza', 'Escucha y respeta a la otra persona', '«Perdona, yo estaba primero en la fila; por favor, ponte detrás.»'],
      ],
    },
    workedExample: {
      title: 'Resolver un dilema de presión de grupo con autonomía y asertividad',
      problem:
        'En el patio, dos compañeros te insisten para que te rías de un alumno nuevo y escondas su mochila "porque es solo una broma". ¿Cómo aplicas la autonomía moral paso a paso?',
      steps: [
        {
          label: 'Paso 1 — Detectar el dilema y las emociones',
          explanation: 'Reconoces la presión de grupo (miedo a quedar mal) frente a la empatía (sabes que al alumno nuevo le hará daño).',
        },
        {
          label: 'Paso 2 — Aplicar la regla de oro ética',
          explanation: 'Te preguntas: "¿Me gustaría que me hicieran esto a mí el primer día en un instituto nuevo?". La respuesta es no.',
        },
        {
          label: 'Paso 3 — Responder con asertividad (sin agredir ni ceder)',
          explanation: 'Dices un "no" claro y tranquilo sin insultar a nadie, y cortas la situación.',
          result: '«No me hace gracia y no voy a participar. Dejadle su mochila, que acaba de llegar.»',
        },
      ],
      finalAnswer: 'Elegir con criterio propio, rechazar el daño con calma asertiva y apoyar a quien está en situación vulnerable.',
    },
    glossary: [
      {
        term: 'Autonomía moral',
        definition: 'Capacidad de decidir qué es justo con criterio propio y responsabilidad, sin ceder ciegamente a presiones.',
      },
      {
        term: 'Asertividad',
        definition: 'Estilo de comunicación claro, firme y respetuoso que defiende tus derechos sin herir a los demás.',
      },
      {
        term: 'Empatía',
        definition: 'Capacidad de ponerse en el lugar de otra persona para comprender sus emociones y punto de vista.',
      },
      {
        term: 'Autoestima',
        definition: 'Valoración equilibrada y realista de uno mismo, reconociendo fortalezas y aspectos que mejorar.',
      },
    ],
    quickCheck: {
      question: '¿Cuál de estas respuestas refleja una comunicación verdaderamente asertiva?',
      options: [
        'No decir nada cuando te cogen el estuche sin permiso aunque te moleste muchísimo.',
        'Empujar al compañero y quitarle sus cosas para que aprenda.',
        'Decirle con calma: «Me molesta que cojas mi estuche sin avisar; pídemelo antes, por favor.»',
        'Hablar mal de él a sus espaldas en el grupo de clase.',
      ],
      correctIndex: 2,
      explanation:
        '«Pídemelo antes, por favor» expresa el límite con claridad y respeto, sin sumisión pasiva ni agresividad.',
    },
  },
  {
    topicId: 've-t2',
    objectives: [
      'Conocer el origen y significado de la Declaración Universal de los Derechos Humanos (1948) y los Derechos de la Infancia.',
      'Diferenciar estereotipo, prejuicio y discriminación, promoviendo la igualdad real de género y cultural.',
      'Aplicar los principios de la convivencia democrática: diálogo, participación, respeto a las minorías y mediación escolar.',
    ],
    sections: [
      {
        heading: '1. Dignidad humana y Derechos Humanos',
        paragraphs: [
          'En 1948, tras los horrores de la Segunda Guerra Mundial, la ONU aprobó la Declaración Universal de los Derechos Humanos. Su idea central es la DIGNIDAD: toda persona, por el mero hecho de nacer humana, tiene derechos universales (valen para todos sin excepción), inalienables (nadie puede quitártelos) e indivisibles (todos están conectados: educación, salud, libertad de expresión, igualdad ante la ley).',
          'Además, en 1989 se aprobó la Convención sobre los Derechos del Niño, que protege específicamente a los menores de 18 años: derecho a la educación, al juego, a ser escuchados, a crecer en familia y a estar protegidos frente a cualquier forma de violencia o explotación.',
        ],
      },
      {
        heading: '2. Desmontar estereotipos, prejuicios y discriminación',
        paragraphs: [
          'La desigualdad suele avanzar en tres escalones peligrosos. Primero nace el ESTEREOTIPO (una idea simplificada y generalizada sobre un grupo: "los chicos no lloran" o "las chicas no juegan al fútbol"). Después aparece el PREJUICIO (juzgar mal a una persona concreta antes de conocerla solo por ese estereotipo). Por último llega la DISCRIMINACIÓN (tratarla de forma injusta o excluirla de derechos u oportunidades).',
          'En una democracia justa, las normas protegen la igualdad de derechos entre mujeres y hombres y respetan la diversidad cultural, lingüística y familiar de toda la sociedad.',
        ],
        callout: {
          label: 'Cadena de la discriminación (¡corta el primer eslabón!)',
          text: 'Estereotipo (idea fija) → Prejuicio (juicio negativo previo) → Discriminación (acto injusto). Conocer a cada persona como individuo rompe los tres.',
        },
      },
    ],
    referenceTable: {
      title: 'Derechos, deberes y herramientas democráticas en el centro escolar',
      caption: 'Todo derecho propio implica respetar el mismo derecho en los demás.',
      headers: ['Derecho reconocido', 'Deber corresponsable', 'Ejemplo en 1º de ESO'],
      rows: [
        ['Derecho a la educación', 'Respetar el clima de clase y el material', 'Escuchar en el turno de palabra y cuidar los ordenadores'],
        ['Libertad de expresión', 'Opinar sin insultar ni difundir odio', 'Debatir ideas en asamblea atacando argumentos, no personas'],
        ['Igualdad y no discriminación', 'Incluir a todo el mundo sin burlas', 'Formar equipos mixtos y acoger a alumnado recién llegado'],
        ['Participación democrática', 'Cumplir los acuerdos aprobados', 'Elegir delegados de clase y proponer mejoras realistas'],
      ],
    },
    workedExample: {
      title: 'Diferenciar estereotipo, prejuicio y discriminación en un caso real',
      problem:
        'En un club deportivo escolar se escuchan tres cosas: (1) «Las chicas corren más lento». (2) «Seguro que Irati no aguanta el entrenamiento». (3) «No dejamos apuntarse a Irati al equipo». Identifica cada escalón.',
      steps: [
        {
          label: 'Paso 1 — Frase 1 (idea generalizada sobre todo un grupo)',
          explanation: 'Atribuye una característica fija a todas las chicas por igual.',
          result: 'Estereotipo',
        },
        {
          label: 'Paso 2 — Frase 2 (juzgar a una persona concreta sin verla)',
          explanation: 'Desconfía de Irati antes de conocer su nivel real.',
          result: 'Prejuicio',
        },
        {
          label: 'Paso 3 — Frase 3 (acción concreta que niega un derecho)',
          explanation: 'Impide su participación real por razón de género.',
          result: 'Discriminación',
        },
      ],
      finalAnswer: '(1) Estereotipo · (2) Prejuicio · (3) Discriminación (contraria a la igualdad de derechos).',
    },
    glossary: [
      {
        term: 'Dignidad humana',
        definition: 'Valor único e incondicional que posee toda persona y que fundamenta los Derechos Humanos.',
      },
      {
        term: 'Estereotipo',
        definition: 'Imagen mental simplificada y generalizada que se atribuye a todo un colectivo.',
      },
      {
        term: 'Mediación escolar',
        definition: 'Proceso voluntario y dialogado donde una tercera persona neutral ayuda a dos partes a pactar una solución.',
      },
      {
        term: 'Coeducación',
        definition: 'Educación basada en la igualdad real de oportunidades y derechos entre chicas y chicos.',
      },
    ],
    quickCheck: {
      question: '¿Qué significa que los Derechos Humanos sean "universales e inalienables"?',
      options: [
        'Que solo se aplican a los adultos que votan en elecciones.',
        'Que pertenecen a todas las personas del mundo y nadie puede arrebatárselos.',
        'Que dependen del país donde nazcas o de tu nivel económico.',
        'Que permiten hacer cualquier cosa aunque perjudique a otros.',
      ],
      correctIndex: 1,
      explanation:
        'Universales significa que son para toda la humanidad sin distinción, e inalienables que no pueden quitarse ni venderse.',
    },
  },
  {
    topicId: 've-t3',
    objectives: [
      'Identificar los riesgos del entorno digital: huella digital, sobreexposición de privacidad, bulos (fake news) y ciberacoso.',
      'Aplicar normas de netiqueta y el protocolo correcto ante una situación de ciberacoso (no reenviar, guardar pruebas y avisar).',
      'Verificar la fiabilidad de una noticia o mensaje viral antes de compartirlo.',
    ],
    sections: [
      {
        heading: '1. Huella digital, privacidad y consentimiento',
        paragraphs: [
          'Cada foto que subes, comentario que escribes o vídeo que compartes deja un rastro permanente llamado HUELLA DIGITAL. Aunque borres una publicación minutos después, alguien ya ha podido hacer una captura de pantalla.',
          'Una regla ética y legal fundamental es el CONSENTIMIENTO: nunca publiques fotos, vídeos ni datos personales (teléfono, dirección, instituto) de un compañero o familiar sin su permiso expreso. Tus contraseñas son privadas y nunca deben compartirse ni siquiera con tu mejor amigo.',
        ],
      },
      {
        heading: '2. Frenar el ciberacoso y los bulos (fake news)',
        paragraphs: [
          'El CIBERACOSO consiste en humillar, amenazar, excluir deliberadamente o difundir rumores o fotos de alguien a través de móviles, redes o videojuegos de forma repetida. Quien reenvía una burla o se ríe en el chat no es "solo un espectador": amplifica el daño. La respuesta valiente es NO reenviar, apoyar a la víctima, guardar capturas como prueba, bloquear al agresor y avisar de inmediato a un adulto de confianza (familia o profesorado).',
          'Frente a las FAKE NEWS (noticias falsas diseñadas para provocar miedo o enfado rápido), aplica la regla de los 3 filtros antes de reenviar: (1) ¿Quién firma la noticia y es un medio fiable? (2) ¿Aparece confirmada en al menos dos fuentes serias? (3) ¿Busca informarme o manipular mi emoción con titulares exagerados?',
        ],
        callout: {
          label: 'Protocolo STOP ante el ciberacoso',
          text: '1. NO respondas con insultos ni reenvíes · 2. GUARDA capturas de pantalla · 3. BLOQUEA y denuncia en la app · 4. CUÉNTALO a un adulto (familia, tutor/a o teléfono 900 018 018).',
        },
      },
    ],
    referenceTable: {
      title: 'Manual rápido de ciudadanía digital responsable',
      caption: 'Comprueba cómo actuar en los cuatro escenarios digitales más frecuentes.',
      headers: ['Situación digital', 'Error peligroso', 'Conducta responsable'],
      rows: [
        ['Te llega un meme humillando a alguien de clase', 'Reírte o reenviarlo a otro grupo', 'No compartirlo, mostrar apoyo y avisar a un adulto'],
        ['Vas a subir una foto grupal a redes', 'Etiquetar a todos sin preguntar', 'Pedir permiso previo a quienes salen en la foto'],
        ['Recibes una noticia alarmista por chat', 'Reenviarla al instante "por si acaso"', 'Contrastar autor, fecha y dos medios fiables primero'],
        ['Un desconocido pide fotos o quedar en un juego', 'Darle tu Instagram, edad o colegio', 'No compartir datos privados, bloquear y avisar en casa'],
      ],
    },
    workedExample: {
      title: 'Detectar un bulo viral antes de reenviarlo',
      problem:
        'Te llega un mensaje reenviado muchas veces en un grupo: «¡URGENTE! Mañana cierran todos los institutos de Euskadi por una tormenta solar gigante, pásalo a todos tus contactos ya!!». Sin fecha, sin enlace oficial y con faltas de ortografía. ¿Qué haces?',
      steps: [
        {
          label: 'Paso 1 — Detectar señales de alerta',
          explanation: 'Mayúsculas alarmistas ("¡URGENTE!"), petición urgente de reenviar ("pásalo ya"), falta de fecha y ausencia de organismo oficial.',
        },
        {
          label: 'Paso 2 — Contrastar en fuente oficial',
          explanation: 'Comprobar la web del Departamento de Educación del Gobierno Vasco, Euskalmet o medios contrastados.',
        },
        {
          label: 'Paso 3 — Cortar la cadena',
          explanation: 'Al no existir confirmación oficial, no reenvías el mensaje y avisas educadamente en el grupo de que es un bulo.',
          result: 'No reenviar y romper la cadena de desinformación.',
        },
      ],
      finalAnswer: 'Identificar las señales de alarma, comprobar fuentes oficiales y NO reenviar el bulo.',
    },
    glossary: [
      {
        term: 'Huella digital',
        definition: 'Rastro permanente de datos, imágenes y comentarios que dejamos al usar internet.',
      },
      {
        term: 'Netiqueta',
        definition: 'Conjunto de normas de respeto y buena educación para convivir en internet y chats.',
      },
      {
        term: 'Ciberacoso',
        definition: 'Acoso repetido entre iguales usando medios digitales (mensajería, redes sociales, videojuegos).',
      },
      {
        term: 'Fake news (bulo)',
        definition: 'Información falsa o manipulada creada para engañar, generar polémica o viralizarse.',
      },
    ],
    quickCheck: {
      question: 'Si presencias un caso de ciberacoso en un grupo de chat escolar, ¿cuál es el paso MÁS eficaz?',
      options: [
        'Reenviar las capturas a todo el colegio para que vean qué pasa.',
        'Guardar pruebas, no difundir la burla, apoyar a la víctima y avisar a familia o profesorado.',
        'Insultar al agresor con otra cuenta anónima.',
        'Salir del grupo sin decir nada a nadie para evitar problemas.',
      ],
      correctIndex: 1,
      explanation:
        'El silencio prolonga el acoso y responder con insultos empeora el conflicto. Guardar pruebas, apoyar y acudir a un adulto corta el problema de raíz.',
    },
  },
  {
    topicId: 've-t4',
    objectives: [
      'Comprender el concepto de desarrollo sostenible, los límites ecológicos del planeta y la huella ecológica.',
      'Conocer los Objetivos de Desarrollo Sostenible (Agenda 2030) y la jerarquía de la economía circular (Reducir, Reutilizar, Reciclar).',
      'Proponer acciones cotidianas reales de consumo responsable y cuidado del entorno cercano en Euskadi.',
    ],
    sections: [
      {
        heading: '1. Desarrollo sostenible y huella ecológica',
        paragraphs: [
          'El DESARROLLO SOSTENIBLE consiste en satisfacer las necesidades de las personas que vivimos hoy sin agotar los recursos ni destruir los ecosistemas que necesitarán las generaciones futuras. Se apoya en tres pilares unidos: cuidado ambiental, bienestar social y economía justa.',
          'Nuestra HUELLA ECOLÓGICA mide cuánta superficie de tierra y mar necesitamos para producir lo que consumimos (comida, ropa, energía, tecnología) y absorber nuestros residuos y emisiones de CO₂. Hoy la humanidad consume recursos a un ritmo superior al que la Tierra puede regenerar en un año.',
        ],
      },
      {
        heading: '2. Economía circular y consumo responsable',
        paragraphs: [
          'El modelo antiguo de "extraer → fabricar → usar → tirar" (economía lineal) llena el planeta de residuos. La ECONOMÍA CIRCULAR imita a la naturaleza para alargar la vida útil de los objetos reparando, compartiendo y reaprovechando materiales.',
          'El orden de las famosas 3R importa muchísimo: (1) REDUCIR es lo más eficaz (no comprar cosas innecesarias ni envases de un solo uso), (2) REUTILIZAR y REPARAR (botellas rellenables, ropa de segunda mano, arreglar la bici), y (3) RECICLAR correctamente en cada contenedor cuando el objeto ya no sirve.',
        ],
        callout: {
          label: 'El orden de oro de las R',
          text: 'El mejor residuo es el que NO se genera: primero REDUCE, luego REUTILIZA/REPARA y por último RECICLA en el contenedor correcto.',
        },
      },
    ],
    referenceTable: {
      title: 'Guía práctica de separación de residuos y consumo responsable',
      caption: 'Conocer cada contenedor y reducir el consumo diario suma un impacto enorme.',
      headers: ['Contenedor', 'Qué depositar', 'Error frecuente que evitar'],
      rows: [
        ['Amarillo', 'Envases de plástico, latas y briks', 'No echar juguetes ni sartenes (no son envases)'],
        ['Azul', 'Papel y cartón limpio y plegado', 'No echar servilletas manchadas de aceite ni briks'],
        ['Verde (iglú)', 'Botellas, frascos y tarros de vidrio sin tapa', 'No echar bombillas, espejos ni cerámica'],
        ['Marrón (orgánico)', 'Restos de fruta, verdura, comida, posos de café', 'Usar bolsa compostable, nunca plástico normal'],
        ['Punto limpio (Garbigune)', 'Pilas, móviles viejos, aceite usado, muebles', 'Nunca tirar pilas ni aceite por el fregadero'],
      ],
    },
    workedExample: {
      title: 'Reducir la huella ecológica en el almuerzo escolar',
      problem:
        'Un alumno lleva cada día el bocadillo envuelto en papel de aluminio desechable y compra una botella de agua de plástico nueva cada mañana (175 días de clase al año). ¿Cómo aplicar la economía circular?',
      steps: [
        {
          label: 'Paso 1 — Medir el residuo anual actual',
          explanation: '175 hojas de aluminio + 175 botellas de plástico al año por un solo estudiante.',
        },
        {
          label: 'Paso 2 — Aplicar Reducir y Reutilizar',
          explanation: 'Cambiar el aluminio por una funda reutilizable lavable (tipo boc’n’roll o fiambrera) y la botella desechable por una cantimplora de acero inoxidable rellenable.',
        },
        {
          label: 'Paso 3 — Calcular el impacto positivo',
          explanation: 'En un curso completo el ahorro es de 350 envases desechables menos por alumno (más de 8.000 envases menos en una clase de 25 estudiantes).',
          result: 'Fiambrera + cantimplora reutilizable = residuo cero en el recreo.',
        },
      ],
      finalAnswer: 'Sustituir envases de un solo uso por fiambrera y cantimplora reutilizables reduce a cero 350 residuos anuales por persona.',
    },
    glossary: [
      {
        term: 'Desarrollo sostenible',
        definition: 'Modelo que cubre las necesidades actuales sin comprometer los recursos de las generaciones futuras.',
      },
      {
        term: 'Huella ecológica',
        definition: 'Indicador del impacto ambiental total generado por nuestro estilo de vida y consumo.',
      },
      {
        term: 'Economía circular',
        definition: 'Sistema productivo orientado a reducir residuos, reparar, reutilizar y reciclar materiales.',
      },
      {
        term: 'Agenda 2030 (ODS)',
        definition: 'Plan mundial de la ONU con 17 Objetivos de Desarrollo Sostenible contra la pobreza y el cambio climático.',
      },
    ],
    quickCheck: {
      question: 'Según la jerarquía de las 3R de la economía circular, ¿qué acción es la más eficaz para cuidar el planeta?',
      options: [
        'Comprar envases de plástico nuevos cada día y tirarlos al contenedor amarillo.',
        'Reducir el consumo innecesario y elegir productos reutilizables antes de generar residuo.',
        'Tirar las pilas usadas en el contenedor de resto general.',
        'Cambiar de móvil cada año aunque el actual funcione bien.',
      ],
      correctIndex: 1,
      explanation:
        'Reciclar ayuda, pero reducir y reutilizar evitan desde el principio la extracción de materias primas y el gasto energético de fabricar y reciclar.',
    },
  },

  /* ============================================================
     EDUCACIÓN FÍSICA (Castellano — Decreto 77/2023 Euskadi)
     ============================================================ */
  {
    topicId: 'ef-t1',
    objectives: [
      'Diseñar y realizar un calentamiento completo en tres fases para prevenir lesiones y preparar el organismo.',
      'Diferenciar las cuatro capacidades físicas básicas (resistencia, fuerza, velocidad y flexibilidad) y cómo se entrenan.',
      'Calcular la frecuencia cardíaca máxima (FCmáx = 220 − edad) y tomarse el pulso correctamente.',
    ],
    sections: [
      {
        heading: '1. El calentamiento: el motor necesita entrar en calor',
        paragraphs: [
          'Nunca debemos pasar del reposo absoluto a un esprint o un salto máximo. El CALENTAMIENTO prepara músculos, articulaciones, corazón y mente de forma progresiva: eleva la temperatura corporal, aumenta la llegada de oxígeno a los músculos y reduce drásticamente el riesgo de esguinces y roturas musculares.',
          'Un buen calentamiento dura entre 8 y 12 minutos y sigue tres fases ordenadas: (1) Movilidad articular suave (tobillos, rodillas, cadera, hombros y cuello), (2) Activación cardiovascular progresiva (trote suave, desplazamientos, skipping) y (3) Estiramientos dinámicos y ejercicios específicos del deporte que vamos a practicar.',
        ],
      },
      {
        heading: '2. Las 4 capacidades físicas básicas (CFB)',
        paragraphs: [
          'Todo movimiento deportivo combina cuatro capacidades físicas básicas: la RESISTENCIA (mantener un esfuerzo durante mucho tiempo sin agotarse, como correr 20 minutos o subir al monte), la FUERZA (vencer una resistencia o levantar un peso, como hacer flexiones o remar), la VELOCIDAD (realizar un movimiento o recorrer una distancia en el menor tiempo posible, como un esprint de 50 m) y la FLEXIBILIDAD (amplitud máxima de movimiento de las articulaciones, clave para evitar sobrecargas).',
        ],
      },
      {
        heading: '3. Pulso y Frecuencia Cardíaca Máxima',
        paragraphs: [
          'La frecuencia cardíaca (FC) indica cuántas veces late tu corazón por minuto (ppm o lpm). Se mide colocando los dedos índice y corazón (NUNCA el pulgar, porque tiene pulso propio) en el cuello (arteria carótida) o en la muñeca (arteria radial). Un truco rápido es contar latidos durante 15 segundos y multiplicar por 4.',
          'La fórmula orientativa de Frecuencia Cardíaca Máxima es FCmáx = 220 − edad. Para un estudiante de 12 años, FCmáx = 220 − 12 = 208 ppm. La zona saludable de ejercicio aeróbico (resistencia moderada) se sitúa entre el 60 % y el 80 % de esa FCmáx.',
        ],
        callout: {
          label: 'Nunca uses el pulgar para tomar el pulso',
          text: 'Usa siempre las yemas de los dedos índice y corazón en la muñeca o el cuello. Cuenta 15 segundos × 4 = pulsaciones por minuto (ppm).',
        },
      },
    ],
    referenceTable: {
      title: 'Las 4 Capacidades Físicas Básicas y ejemplos en 1º ESO',
      caption: 'Identifica qué capacidad predomina en cada actividad física.',
      headers: ['Capacidad', 'Definición clara', 'Ejemplo cotidiano / deportivo', 'Cómo mejora'],
      rows: [
        ['Resistencia', 'Aguantar un esfuerzo prolongado', 'Carrera continua, natación, senderismo', 'Actividad aeróbica suave y regular'],
        ['Fuerza', 'Vencer una resistencia o carga', 'Sentadillas, trepar, lanzamiento de balón', 'Ejercicios con propio peso corporal'],
        ['Velocidad', 'Actuar o desplazarse lo más rápido posible', 'Salida de tacos, esprint de 40 m, reacción', 'Series cortas máximas con descanso total'],
        ['Flexibilidad', 'Amplitud máxima de articulaciones', 'Gimnasia, estiramientos tras el ejercicio', 'Estiramientos suaves mantenidos 15–20 s'],
      ],
    },
    workedExample: {
      title: 'Calcular tu pulso y tu zona saludable de resistencia (12 años)',
      problem:
        'Un alumno de 12 años cuenta 38 latidos en 15 segundos justo después de trotar. (1) ¿Cuál es su pulso actual en ppm? (2) ¿Cuál es su FCmáx y está dentro de la zona aeróbica saludable (60 %–80 %)?',
      steps: [
        {
          label: 'Paso 1 — Convertir los 15 segundos a pulsaciones por minuto',
          explanation: 'Como 1 minuto tiene cuatro bloques de 15 segundos, multiplicamos 38 × 4.',
          result: '38 × 4 = 152 ppm',
        },
        {
          label: 'Paso 2 — Calcular la FCmáx para 12 años',
          explanation: 'Aplicamos FCmáx = 220 − edad = 220 − 12.',
          result: 'FCmáx = 208 ppm',
        },
        {
          label: 'Paso 3 — Comprobar el intervalo saludable (60 % a 80 %)',
          explanation: '60 % de 208 ≈ 125 ppm; 80 % de 208 ≈ 166 ppm. Como 152 está entre 125 y 166, el ritmo es ideal.',
          result: '152 ppm está dentro de la zona aeróbica saludable (125–166 ppm).',
        },
      ],
      finalAnswer: 'Pulso actual: 152 ppm · FCmáx: 208 ppm · Sí, trabaja en zona aeróbica saludable.',
    },
    glossary: [
      {
        term: 'Calentamiento',
        definition: 'Conjunto de ejercicios progresivos previos a la actividad principal para preparar el cuerpo y evitar lesiones.',
      },
      {
        term: 'Vuelta a la calma',
        definition: 'Fase final suave (caminar y estirar) que ayuda al corazón y músculos a recuperar el estado de reposo.',
      },
      {
        term: 'Frecuencia cardíaca',
        definition: 'Número de latidos del corazón en un minuto (ppm o lpm).',
      },
      {
        term: 'Resistencia aeróbica',
        definition: 'Capacidad de mantener un esfuerzo moderado largo con aporte suficiente de oxígeno.',
      },
    ],
    quickCheck: {
      question: 'Si cuentas 30 latidos durante 15 segundos en la muñeca, ¿cuál es tu frecuencia cardíaca por minuto?',
      options: ['60 ppm', '90 ppm', '120 ppm', '150 ppm'],
      correctIndex: 2,
      explanation: '60 segundos ÷ 15 segundos = 4. Por tanto, 30 latidos × 4 = 120 pulsaciones por minuto (ppm).',
    },
  },
  {
    topicId: 'ef-t2',
    objectives: [
      'Adoptar hábitos de higiene postural correctos al cargar la mochila, sentarse y levantar pesos.',
      'Comprender la importancia de la hidratación, el descanso y una alimentación equilibrada para el rendimiento físico y mental.',
      'Aplicar paso a paso el protocolo de primeros auxilios PAS (Proteger, Avisar al 112, Socorrer).',
    ],
    sections: [
      {
        heading: '1. Salud postural y cuidado de la espalda',
        paragraphs: [
          'En 1º de ESO la columna vertebral está en pleno crecimiento. Llevar la mochila colgada de un solo hombro o demasiado cargada provoca dolores lumbares y desviaciones. Regla de oro: la mochila debe llevarse con las DOS asas ajustadas, pegada a la zona dorsal y nunca superar el 10 %–15 % de tu peso corporal.',
          'Al sentarte a estudiar, apoya la espalda en el respaldo, mantén las plantas de los pies en el suelo y la pantalla a la altura de los ojos para evitar el "cuello de texto". Si tienes que levantar una caja del suelo, DOBLA LAS RODILLAS y mantén la espalda recta en lugar de curvar la zona lumbar.',
        ],
      },
      {
        heading: '2. Hidratación, descanso y Protocolo PAS (112)',
        paragraphs: [
          'Durante el ejercicio perdemos agua y sales minerales mediante el sudor. Hay que beber agua antes, durante y después de hacer deporte sin esperar a tener mucha sed (la sed indica que ya ha empezado la deshidratación). Además, a los 12 años se necesitan entre 9 y 10 horas de sueño diarias para consolidar la memoria y recuperar los músculos.',
          'Ante un accidente en clase, en el parque o en la calle, recuerda siempre las tres letras del PROTOCOLO PAS en orden estricto: (1) PROTEGER el lugar y a ti mismo para evitar nuevos accidentes, (2) AVISAR al teléfono único europeo de emergencias 112 explicando qué ocurre, dónde estás y cuántas personas necesitan ayuda, y (3) SOCORRER al herido tranquilizándolo y sin moverlo si sospechas golpe en cabeza o espalda.',
        ],
        callout: {
          label: 'Orden inalterable: P → A → S',
          text: 'Primero PROTEGE (seguridad), segundo AVISA (112), tercero SOCORRE. Nunca te pongas en peligro ni muevas a un herido grave.',
        },
      },
    ],
    referenceTable: {
      title: 'Protocolo PAS y actuaciones básicas de primeros auxilios',
      caption: 'Saber qué hacer (y qué NO hacer) evita agravar una lesión.',
      headers: ['Situación', 'Actuación correcta', 'Qué NO hacer jamás'],
      rows: [
        ['Accidente en la calle o patio', '1. Proteger · 2. Avisar (112) · 3. Socorrer', 'Mover al herido si hay golpe fuerte o lanzarse sin mirar'],
        ['Esguince de tobillo leve', 'Reposo, hielo envuelto en tela, compresión suave y elevación', 'Aplicar calor directo o forzar a seguir corriendo'],
        ['Hemorragia nasal', 'Cabeza ligeramente hacia delante y presionar aletas nasales', 'Echar la cabeza hacia atrás (se traga sangre)'],
        ['Herida superficial', 'Lavar con agua y jabón limpio y cubrir con gasa estéril', 'Soplar sobre la herida o usar algodón que deja fibras'],
      ],
    },
    workedExample: {
      title: 'Aplicar el protocolo PAS ante una caída en bicicleta',
      problem:
        'En un bidegorri (carril bici), un ciclista derrapa, cae al suelo y se queja de un dolor fuerte en la espalda en mitad de una curva con tráfico de bicicletas. ¿Cómo actúas paso a paso?',
      steps: [
        {
          label: 'Paso 1 — P de PROTEGER',
          explanation: 'Señalizas el carril bici antes de la curva para que otros ciclistas frenen y no haya un segundo atropello.',
        },
        {
          label: 'Paso 2 — A de AVISAR',
          explanation: 'Llamas al 112 indicando ubicación exacta del bidegorri, que el ciclista está consciente y tiene dolor de espalda.',
        },
        {
          label: 'Paso 3 — S de SOCORRER',
          explanation: 'Le hablas con calma, le abrigas si hace frío y le pides que NO se mueva hasta que lleguen los sanitarios.',
          result: 'Lugar seguro + 112 en camino + herido tranquilo e inmovilizado.',
        },
      ],
      finalAnswer: 'Proteger el bidegorri, avisar al 112 con ubicación exacta y tranquilizar al ciclista sin moverlo ni quitarle el casco.',
    },
    glossary: [
      {
        term: 'Protocolo PAS',
        definition: 'Secuencia internacional de actuación en emergencias: Proteger, Avisar (112) y Socorrer.',
      },
      {
        term: 'Higiene postural',
        definition: 'Conjunto de hábitos y posturas correctas que protegen la columna vertebral y las articulaciones.',
      },
      {
        term: 'Deshidratación',
        definition: 'Pérdida excesiva de agua corporal que reduce la concentración, provoca fatiga y calambres.',
      },
      {
        term: 'Teléfono 112',
        definition: 'Número gratuito y único de emergencias en toda la Unión Europea (funciona incluso sin saldo).',
      },
    ],
    quickCheck: {
      question: '¿Cuál es el orden correcto del protocolo de primeros auxilios PAS?',
      options: [
        'Preguntar, Ayudar, Salir',
        'Proteger, Avisar (112), Socorrer',
        'Presionar, Aliviar, Sentar',
        'Poner hielo, Avisar, Saltar',
      ],
      correctIndex: 1,
      explanation:
        'Primero se garantiza la seguridad del lugar (Proteger), luego se activa a emergencias (Avisar al 112) y finalmente se atiende al herido (Socorrer).',
    },
  },
  {
    topicId: 'ef-t3',
    objectives: [
      'Clasificar los juegos y deportes según su dominio de acción motriz (cooperación, oposición, cooperación-oposición e individuales).',
      'Diferenciar los conceptos tradicionales vascos de JOLASA (juego lúdico) y JOKOA (competición reglada) y conocer deportes rurales (Herri Kirolak).',
      'Practicar el juego limpio (fair play), la inclusión y la resolución pacífica de conflictos deportivos.',
    ],
    sections: [
      {
        heading: '1. Los dominios de acción motriz',
        paragraphs: [
          'En el currículo de Euskadi los deportes se agrupan según cómo interactúas con los demás y con el entorno. Existen actividades INDIVIDUALES (atletismo, natación), de COOPERACIÓN (acrosport, relevos o malabares en grupo donde todos ganan juntos), de OPOSICIÓN uno contra uno (esku-pilota individual, bádminton, judo) y de COOPERACIÓN-OPOSICIÓN (baloncesto, fútbol, balonmano o sokatira, donde colaboras con tu equipo frente a un equipo rival).',
        ],
      },
      {
        heading: '2. Cultura motriz vasca: Jolasa vs. Jokoa y Herri Kirolak',
        paragraphs: [
          'En la cultura vasca existe una distinción preciosa que recoge el currículo oficial. JOLASA es el juego libre, cooperativo y recreativo cuyo objetivo es disfrutar y compartir sin que importe un marcador final. JOKOA, en cambio, implica reto, reglamento cerrado y competición para medir quién logra la mejor marca o victoria (como una apuesta o torneo).',
          'Los HERRI KIROLAK (deportes rurales vascos) nacieron de antiguos trabajos tradicionales del caserío y el mar: la sokatira (tiro de cuerda en equipo), la esku-pilota o cesta punta en el frontón, el lokotx-biltzea (recogida rápida de mazorcas), el txinga-eroatea (transporte de pesas) o el estropada/remo en traineras.',
        ],
        callout: {
          label: 'Fair Play (Juego Limpio)',
          text: 'Ganar haciendo trampas o insultando al árbitro no es una victoria. El juego limpio incluye respetar normas, saludar al rival y aceptar tanto el triunfo como la derrota con deportividad.',
        },
      },
    ],
    referenceTable: {
      title: 'Mapa de dominios motrices y deportes en Euskadi',
      caption: 'Comprueba la lógica interna de cada actividad física.',
      headers: ['Dominio motriz', 'Compañeros', 'Rivales directos', 'Ejemplos (incluyendo Euskadi)'],
      rows: [
        ['Individual (entorno estable)', 'No', 'No (solo marca/tiempo)', 'Atletismo, natación, lokotx-biltzea individual'],
        ['Cooperación', 'Sí', 'No', 'Acrosport, juegos cooperativos (jolasa), patinaje en grupo'],
        ['Oposición (1 vs 1)', 'No', 'Sí', 'Esku-pilota mano a mano, bádminton, tenis, judo'],
        ['Cooperación-Oposición', 'Sí', 'Sí', 'Baloncesto, balonmano, sokatira, pelota por parejas'],
      ],
    },
    workedExample: {
      title: 'Clasificar un partido de pelota vasca por parejas',
      problem:
        'En el frontón del instituto jugáis un partido de pelota mano por parejas (2 contra 2) con marcador a 18 tantos. ¿A qué dominio motriz pertenece y es "jolasa" o "jokoa"?',
      steps: [
        {
          label: 'Paso 1 — Identificar si hay compañeros y rivales',
          explanation: 'Colaboras con tu pareja (delantero + zaguero = cooperación) para superar a la pareja contraria (= oposición).',
          result: 'Dominio de cooperación-oposición.',
        },
        {
          label: 'Paso 2 — Evaluar la finalidad competitiva',
          explanation: 'Al haber tanteo oficial hasta 18 y ganadores del partido, tiene estructura competitiva reglada.',
          result: 'Corresponde a JOKOA (competición reglada).',
        },
      ],
      finalAnswer: 'Pertenece al dominio de cooperación-oposición y, al disputarse a tantos con ganador, es un JOKOA.',
    },
    glossary: [
      {
        term: 'Jolasa',
        definition: 'Término vasco para el juego lúdico y recreativo centrado en disfrutar sin marcador competitivo.',
      },
      {
        term: 'Jokoa',
        definition: 'Término vasco para el juego o deporte reglado con reto, tanteo o competición.',
      },
      {
        term: 'Herri Kirolak',
        definition: 'Deportes rurales tradicionales de Euskadi nacidos de oficios del caserío y la costa (sokatira, lokotxak, remo...).',
      },
      {
        term: 'Fair play',
        definition: 'Juego limpio: respeto activo a las reglas, al rival, al arbitraje y a los compañeros.',
      },
    ],
    quickCheck: {
      question: '¿A qué dominio de acción motriz pertenece la sokatira (dos equipos de 8 personas tirando de la cuerda)?',
      options: [
        'Actividad individual en entorno incierto',
        'Cooperación sin oposición',
        'Oposición individual 1 contra 1',
        'Cooperación-oposición (equipos que colaboran frente a un rival)',
      ],
      correctIndex: 3,
      explanation:
        'En la sokatira los integrantes de cada equipo coordinan su fuerza (cooperación) para vencer al equipo rival (oposición).',
    },
  },
  {
    topicId: 'ef-t4',
    objectives: [
      'Orientarse en un parque o entorno natural utilizando el plano, la leyenda, la brújula y el principio de mapa orientado.',
      'Respetar la regla "No Dejar Huella" al realizar actividad física en el medio natural.',
      'Comunicar emociones e historias mediante los elementos de la expresión corporal (cuerpo, espacio, tiempo e intensidad).',
    ],
    sections: [
      {
        heading: '1. Orientación: mapa, leyenda y brújula',
        paragraphs: [
          'En una carrera de orientación debes localizar una serie de puntos de control llamados BALIZAS siguiendo el orden indicado en un mapa específico. Para no perderte nunca, aplica la regla número uno: ORIENTA SIEMPRE EL MAPA, es decir, gira el plano en tus manos hasta que el norte del mapa coincida con el norte real (marcado por la aguja roja de la brújula) y los caminos del papel queden paralelos a los caminos reales que tienes delante.',
          'Los mapas de orientación usan colores universales en su LEYENDA: blanco para bosque fácil de correr, verde para vegetación densa, amarillo para prados abiertos, azul para agua (ríos, fuentes), negro para caminos y construcciones, y marrón para las curvas de nivel que indican subidas y bajadas.',
        ],
        callout: {
          label: 'Regla del pulgar en orientación',
          text: 'Coloca el pulgar sobre el punto exacto donde estás en el mapa y ve moviéndolo según avanzas. Así nunca pierdes tu posición al volver a mirar el plano.',
        },
      },
      {
        heading: '2. Expresión corporal y ritmo',
        paragraphs: [
          'El cuerpo también comunica sin palabras. En la EXPRESIÓN CORPORAL (mimo, danza, teatro físico, coreografías) combinamos cuatro elementos: el CUERPO (postura, gestos faciales, equilibrio), el ESPACIO (niveles alto/medio/bajo, trayectorias rectas o curvas), el TIEMPO (ritmo rápido, lento, pausas) y la INTENSIDAD o energía (movimientos suaves y fluidos frente a fuertes y cortados).',
          'Expresar ideas en grupo fomenta la creatividad, vence la vergüenza y refuerza la escucha corporal entre compañeros.',
        ],
      },
    ],
    referenceTable: {
      title: 'Código de colores de un mapa de orientación y elementos expresivos',
      caption: 'Aprende a leer un mapa de orientación en segundos.',
      headers: ['Color en mapa de orientación', 'Qué representa en el terreno', 'Consejo de ruta'],
      rows: [
        ['Negro', 'Caminos, senderos, muros, edificios, rocas', 'Usa los caminos como "pasamanos" seguros'],
        ['Amarillo', 'Campos abiertos, prados sin árboles', 'Visibilidad alta y desplazamiento rápido'],
        ['Blanco / Verde', 'Bosque limpio (blanco) vs. maleza densa (verde oscuro)', 'Evita el verde oscuro: frena mucho el paso'],
        ['Azul', 'Ríos, arroyos, lagos, fuentes', 'Excelente referencia lineal para situarte'],
        ['Marrón', 'Curvas de nivel (relieve y altura)', 'Líneas muy juntas = cuesta muy empinada'],
      ],
    },
    workedExample: {
      title: 'Elegir la ruta más rápida entre la baliza 3 y la baliza 4',
      problem:
        'Para ir de la baliza 3 a la 4 tienes dos opciones en el mapa: Ruta A en línea recta atravesando una zona verde muy oscura con curvas de nivel muy juntas; Ruta B bordeando por un sendero negro y un prado amarillo un poco más largo. ¿Cuál eliges?',
      steps: [
        {
          label: 'Paso 1 — Leer el significado de la Ruta A',
          explanation: 'Verde oscuro = vegetación espesa difícil de cruzar; curvas marrones muy juntas = pendiente durísima.',
        },
        {
          label: 'Paso 2 — Leer el significado de la Ruta B',
          explanation: 'Sendero negro + prado amarillo permiten correr cómodamente, con visibilidad clara y menor desnivel.',
        },
        {
          label: 'Paso 3 — Tomar la decisión táctica',
          explanation: 'En orientación la ruta más rápida suele ser rodear obstáculos difíciles usando caminos seguros.',
          result: 'Elegir la Ruta B (más segura, legible y veloz).',
        },
      ],
      finalAnswer: 'La Ruta B es mejor porque evita maleza densa y pendientes fuertes, garantizando velocidad y precisión.',
    },
    glossary: [
      {
        term: 'Baliza',
        definition: 'Prisma naranja y blanco que marca cada punto de control en una prueba de orientación.',
      },
      {
        term: 'Orientar el mapa',
        definition: 'Girar el plano hasta hacer coincidir el norte del mapa con el norte magnético de la brújula.',
      },
      {
        term: 'Curvas de nivel',
        definition: 'Líneas marrones que unen puntos de igual altitud; cuanto más juntas están, mayor es la pendiente.',
      },
      {
        term: 'Expresión corporal',
        definition: 'Lenguaje artístico que comunica emociones e ideas mediante el movimiento, el gesto y el ritmo.',
      },
    ],
    quickCheck: {
      question: 'En un mapa de orientación, ¿qué indican unas curvas de nivel marrones dibujadas muy juntas entre sí?',
      options: [
        'Una zona completamente llana y fácil de correr.',
        'Un lago o río ancho que no se puede cruzar.',
        'Una cuesta o ladera con pendiente muy empinada.',
        'Un edificio escolar o polideportivo.',
      ],
      correctIndex: 2,
      explanation:
        'Cuando las curvas de nivel están muy pegadas significa que la altura cambia muy rápido en poca distancia: hay una pendiente fuerte.',
    },
  },
];
