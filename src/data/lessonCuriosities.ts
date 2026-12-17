export interface LessonCuriosity {
  topicId: string;
  didYouKnow: string;
  inRealLife: string;
  miniChallengeQuestion: string;
  miniChallengeAnswer: string;
}

export const LESSON_CURIOSITIES: Record<string, LessonCuriosity> = {
  // === MATEMÁTICAS (Castellano) ===
  'mat-t1': {
    topicId: 'mat-t1',
    didYouKnow:
      'En el universo de Minecraft o en el termómetro de Gorbeia en invierno, los números negativos (−12 °C o altura Y = −54 para diamantes) funcionan exactamente como los enteros de 1º ESO.',
    inRealLife:
      'Cuando ves un garaje en planta −3, el saldo de una tarjeta o la diferencia de goles (−4) en la liga, estás operando con números enteros.',
    miniChallengeQuestion:
      'Estás en la planta −2 de un centro comercial y subes 5 plantas hasta el cine. ¿En qué planta bajas?',
    miniChallengeAnswer: 'En la planta +3, porque −2 + 5 = +3 (pasas por la planta 0).',
  },
  'mat-t2': {
    topicId: 'mat-t2',
    didYouKnow:
      'Un descuento del 20% seguido de otro del 20% NO es un 40% de rebaja: en realidad pagas 0,8 × 0,8 = 0,64 (un 36% menos). ¡Las tiendas juegan con este truco!',
    inRealLife:
      'Comparar precios por kilo en el súper, calcular rebajas en zapatillas o repartir una pizza en porciones exactas usa fracciones y porcentajes.',
    miniChallengeQuestion:
      'Un videojuego de 60 € tiene un 25% de descuento. ¿Cuánto pagas exactamente?',
    miniChallengeAnswer: '45 €. El 25% es la cuarta parte (60 ÷ 4 = 15 € de ahorro), así que 60 − 15 = 45 €.',
  },
  'mat-t3': {
    topicId: 'mat-t3',
    didYouKnow:
      'Cada vez que un motor de videojuegos calcula la vida restante de tu personaje tras un golpe o el daño crítico (2x + 15), está resolviendo expresiones algebraicas millones de veces por segundo.',
    inRealLife:
      'Cuando ahorras una cantidad fija cada semana para comprarte una bici o unos cascos, tu fórmula de ahorro es una ecuación lineal.',
    miniChallengeQuestion:
      'Tienes 14 € ahorrados y te dan 6 € cada semana. ¿En cuántas semanas juntas 50 €?',
    miniChallengeAnswer: 'En 6 semanas: 6x + 14 = 50 → 6x = 36 → x = 6.',
  },
  'mat-t4': {
    topicId: 'mat-t4',
    didYouKnow:
      'Los antiguos constructores egipcios usaban una cuerda con 12 nudos iguales formando un triángulo 3-4-5 para trazar ángulos rectos perfectos de 90° sin escuadra.',
    inRealLife:
      'El tamaño de las pantallas de móvil o TV (6,1 pulgadas o 55 pulgadas) siempre se mide por la diagonal usando el Teorema de Pitágoras.',
    miniChallengeQuestion:
      'Una pista de skate tiene una rampa de 6 m de base y 8 m de altura. ¿Cuánto mide la diagonal por donde bajas?',
    miniChallengeAnswer: '10 metros exactos, porque √(6² + 8²) = √(36 + 64) = √100 = 10.',
  },
  'mat-t5': {
    topicId: 'mat-t5',
    didYouKnow:
      'En 1999 la NASA perdió una sonda en Marte valorada en 125 millones de dólares simplemente porque un equipo programó en metros y otro en pulgadas.',
    inRealLife:
      'Saber convertir m/s a km/h o minutos a horas te ayuda a entender la velocidad de un sprint, el ritmo de una carrera o la duración de una película.',
    miniChallengeQuestion:
      'Un vídeo de YouTube dura 1 h 25 min. ¿Cuántos minutos son en total?',
    miniChallengeAnswer: '85 minutos (60 + 25 = 85 min).',
  },

  // === SCIENCE CLIL (100% English) ===
  'sci-t1': {
    topicId: 'sci-t1',
    didYouKnow:
      'In a fair test, changing TWO things at once ruins the result — that is why Formula 1 engineers test only one wing tweak at a time in the wind tunnel!',
    inRealLife:
      'Whenever you test if a new study playlist or a different pair of football boots actually improves your performance, you are running a mini-experiment.',
    miniChallengeQuestion:
      'You want to test if plants grow faster with music. What MUST stay the same for both plants?',
    miniChallengeAnswer:
      'Water, sunlight, soil, pot size, and plant species (control variables) — only the music changes!',
  },
  'sci-t2': {
    topicId: 'sci-t2',
    didYouKnow:
      'Water is one of the rarest substances in the universe: its solid form (ice) is LESS dense than its liquid form, which is why ice cubes float in your drink and fish survive under frozen lakes!',
    inRealLife:
      'Your mirror fogs up after a hot shower because invisible water vapour cools down on the cold glass and condenses into tiny liquid droplets.',
    miniChallengeQuestion:
      'Does a pot of boiling water get hotter than 100 °C if you turn the stove up to maximum?',
    miniChallengeAnswer:
      'No! While boiling, liquid water stays at 100 °C; extra heat just turns it into steam faster.',
  },
  'sci-t3': {
    topicId: 'sci-t3',
    didYouKnow:
      'Astronauts on the Moon feel super light not because they lost weight on a diet, but because the Moon pulls with only 1/6 of Earth’s gravity. Their MASS in kg never changed!',
    inRealLife:
      'Car seatbelts exist because of Newton’s First Law (inertia): if a car brakes suddenly, your body wants to keep moving forward at the same speed.',
    miniChallengeQuestion:
      'A 40 kg teenager travels to Mars (g = 3.7 m/s²). What is their MASS on Mars?',
    miniChallengeAnswer:
      'Still 40 kg! Mass never changes in space — only Weight (W = m · g ≈ 148 N) gets smaller.',
  },
  'sci-t4': {
    topicId: 'sci-t4',
    didYouKnow:
      'A day on Venus (one full spin) is LONGER than a year on Venus (one full orbit around the Sun), and Venus spins backwards compared to almost every other planet!',
    inRealLife:
      'GPS satellites orbiting Earth use exact orbital physics every second so Google Maps knows which street you are walking down.',
    miniChallengeQuestion:
      'Why is Saturn able to float in a giant imaginary bathtub while Earth would sink immediately?',
    miniChallengeAnswer:
      'Because Saturn is a gas giant whose average density (0.69 g/cm³) is lower than liquid water (1.0 g/cm³)!',
  },

  // === EUSKARA ETA LITERATURA (100% Euskera) ===
  'eus-t1': {
    topicId: 'eus-t1',
    didYouKnow:
      'Munduko hizkuntzen % 25 inguruk soilik dute kasu ergatiboa (-K), eta Europako mendebaldean euskara da sistema hau gordetzen duen hizkuntza bakarra!',
    inRealLife:
      'WhatsApp edo Instagramen «Maddi ikusi dut» vs «Maddik ikusi nau» idaztean, -K txiki horrek esaldiaren esanahia guztiz aldatzen du.',
    miniChallengeQuestion:
      'Nola esango zenuke zuzen: «Ane sagarra jaten du» ala «Anek sagarra jaten du»?',
    miniChallengeAnswer:
      '«Anek sagarra jaten du»! «Sagarra» objektua dagoenez (NOR-NORK), subjektuak -K behar du.',
  },
  'eus-t2': {
    topicId: 'eus-t2',
    didYouKnow:
      'Euskaraz zenbatzaile zehaztuekin (hiru, bost, zenbat) izena MUGAGABEAN doa beti: ez dugu «hiru lagunak» esaten, «hiru lagun» baizik!',
    inRealLife:
      'Kirolean edo erosketetan «bi gol sartu ditugu» edo «zenbat euro da?» esatean, mugagabea erabiltzen duzu ia konturatu gabe.',
    miniChallengeQuestion:
      'Zein da zuzena: «Zenbat urteak dituzu?» ala «Zenbat urte dituzu?»',
    miniChallengeAnswer:
      '«Zenbat urte dituzu?» — «zenbat» galdetzaileak beti mugagabea eskatzen duelako.',
  },
  'eus-t3': {
    topicId: 'eus-t3',
    didYouKnow:
      '«H» letra mutua da Hegoaldeko euskalki gehienetan, baina Iparraldean (Lapurdin, Nafarroa Beherean eta Zuberoan) oraindik argi ahoskatzen dute!',
    inRealLife:
      '«Bizia» (life) eta «bizi» edo «gauza» (a itsatsia!) bereizteak akats ohikoenak kentzen ditu idazlanetan eta azterketetan.',
    miniChallengeQuestion:
      'Nola esaten da «la cultura» mugatuan: «kultura» ala «kulturaa»?',
    miniChallengeAnswer:
      '«Kultura»! «Kultura» hitzak A itsatsia duenez, artikulua gehitzean ez da bikoizten.',
  },
  'eus-t4': {
    topicId: 'eus-t4',
    didYouKnow:
      '1545ean Bernart Etxeparek «Linguae Vasconum Primitiae» argitaratu zuenean, bere ametsa zen euskara «plazara» eta «mundu guztira» ateratzea — eta gaur egun interneten eta bideo-jokoetan dago!',
    inRealLife:
      'Bertsolaritzan eta euskal musika modernoan (Zetak, Huntza, Izaro, ETS) ahozko tradizioa eta euskalkien aberastasuna bizi-bizi daude.',
    miniChallengeQuestion:
      'Zertarako sortu zen Euskara Batua 1968an Arantzazun, euskalkiak kentzeko?',
    miniChallengeAnswer:
      'Ez! Euskalki guztietako hiztunak elkar ulertzeko, eskolan ikasteko eta hedabideetan erabiltzeko zubi komuna izateko.',
  },

  // === NATUR ZIENTZIAK (100% Euskera) ===
  'nat-t1': {
    topicId: 'nat-t1',
    didYouKnow:
      'Gure gorputzak 37 bilioi zelula inguru ditu, eta segundoero milioika zelula berri sortzen dira azalean eta odolean zu ohartu gabe!',
    inRealLife:
      'Kirola egitean izerdia botatzea eta ur gehiago edatea harreman- eta nutrizio-funtzioen adibide zuzenak dira.',
    miniChallengeQuestion:
      'Zelula eukarioto batek badu nukleorik? Eta bakterio batek (prokariotoa)?',
    miniChallengeAnswer:
      'Bai, eukariotoak DNA nukleoaren barruan du; bakterio prokariotoak, berriz, DNA aske du zitoplasman.',
  },
  'nat-t2': {
    topicId: 'nat-t2',
    didYouKnow:
      'Onddoak ez dira landareak! Genetikoki perretxiko bat gertuago dago gizaki batetik haritz batetik baino, ezin duelako fotosintesirik egin.',
    inRealLife:
      'Jogurta egiteko bakterio onuragarriak erabiltzen dira, eta ogia harrotzeko legamiak (onddo zelulabakarrak).',
    miniChallengeQuestion:
      'Zergatik ezin dute onddoek landareen erreinuan egon?',
    miniChallengeAnswer:
      'Heterotrofoak direlako: ez dute klorofilarik eta beste izaki batzuen materia organikotik elikatzen dira.',
  },
  'nat-t3': {
    topicId: 'nat-t3',
    didYouKnow:
      'Zumaiako Flysch-ean (Gipuzkoa) ikusten diren arroka-geruzek 60 milioi urteko Lurraren historia gordetzen dute, baita dinosauroak desagerrarazi zituen meteoritoaren hauts-geruza ere!',
    inRealLife:
      'Urdaibaiko mareak, Nerbioi ibaia eta eguneroko eguraldia hidrosferaren eta atmosferaren arteko elkarrekintza dira.',
    miniChallengeQuestion:
      'Atmosferako zein gas dago kopuru handienean arnasten dugun airean: oxigenoa ala nitrogenoa?',
    miniChallengeAnswer:
      'Nitrogenoa (% 78)! Oxigenoa % 21 inguru da soilik.',
  },
  'nat-t4': {
    topicId: 'nat-t4',
    didYouKnow:
      'Elika-katean maila batetik bestera energiaren % 10 inguru bakarrik pasatzen da; horregatik beti daude askoz haritz eta belar gehiago azeriak edo arranoak baino.',
    inRealLife:
      'Urkiolan edo Gorbeian hondakinak mendian ez uzteak eta espezie inbaditzaileak saihesteak biozenosi osoa babesten du.',
    miniChallengeQuestion:
      'Zer gertatuko litzateke baso bateko deskonposatzaile guztiak (bakterioak eta onddoak) desagertuko balira?',
    miniChallengeAnswer:
      'Hosto eta hondakin hilak pilatuko lirateke eta lurzorua mantenugairik gabe geratuko litzateke landareentzat.',
  },

  // === ENGLISH (100% English) ===
  'eng-t1': {
    topicId: 'eng-t1',
    didYouKnow:
      'Over 80% of online gaming chats, coding tutorials, and YouTube science channels use Present Simple to explain rules and how things work!',
    inRealLife:
      'Talking about your daily routine, sports training schedule, or favourite streamers always uses Present Simple + adverbs of frequency.',
    miniChallengeQuestion:
      'Spot the mistake: "My brother don’t plays football on Fridays." How do you fix it?',
    miniChallengeAnswer:
      '"My brother DOESN’T PLAY football on Fridays." (Doesn’t takes the -s, so play stays in base form!)',
  },
  'eng-t2': {
    topicId: 'eng-t2',
    didYouKnow:
      'The top 10 most common verbs in English (be, have, do, say, go, get, make, know, think, take) are ALL irregular — master those 10 and you unlock half of everyday past stories!',
    inRealLife:
      'Telling your friends what happened at the weekend, in a match, or in a movie plot is pure Past Simple.',
    miniChallengeQuestion:
      'Which question is 100% correct: "Did you went to the cinema?" or "Did you go to the cinema?"',
    miniChallengeAnswer:
      '"Did you go to the cinema?" — after DID, the main verb ALWAYS resets to base form.',
  },
  'eng-t3': {
    topicId: 'eng-t3',
    didYouKnow:
      'In English, "good" and "bad" never take -er or -est! Saying "gooder" sounds funny — it jumps straight to BETTER / THE BEST and WORSE / THE WORST.',
    inRealLife:
      'Comparing smartphones, sneakers, video game stats, or mountain heights uses comparatives and superlatives constantly.',
    miniChallengeQuestion:
      'Complete the sentence: "Mount Gorbeia is ___ (high) than Mount Pagasarri."',
    miniChallengeAnswer:
      '"higher" — short 1-syllable adjectives add -er + than!',
  },
  'eng-t4': {
    topicId: 'eng-t4',
    didYouKnow:
      'Native speakers almost always say "be going to" (often pronounced "gonna" in songs and films) for plans, and save "will" for quick decisions on the spot!',
    inRealLife:
      'Planning a weekend trip with friends ("We are going to visit San Sebastián") vs. reacting instantly ("Wait, I’ll help you!").',
    miniChallengeQuestion:
      'Your friend drops their books in the corridor. Do you say "I’m going to pick them up" or "I’ll pick them up"?',
    miniChallengeAnswer:
      '"I’ll pick them up!" — because it is a spontaneous decision made right at that moment.',
  },

  // === FRANÇAIS (100% Français) ===
  'fra-t1': {
    topicId: 'fra-t1',
    didYouKnow:
      'Juste au nord de Donostia, à moins de 30 minutes en voiture (Hendaye, Biarritz, Bayonne), des milliers de jeunes de ton âge parlent français tous les jours !',
    inRealLife:
      'Choisir entre « tu » (amis, camarades) et « vous » (professeurs, adultes inconnus) est la première clé pour être super poli en France.',
    miniChallengeQuestion:
      'Tu rencontres le proviseur de ton collège pour la première fois. Tu dis « Salut, ça va ? » ou « Bonjour, comment allez-vous ? »',
    miniChallengeAnswer:
      '« Bonjour, comment allez-vous ? » — on utilise toujours « vous » et « Bonjour » avec un adulte !',
  },
  'fra-t2': {
    topicId: 'fra-t2',
    didYouKnow:
      'En français, on n’« EST » pas 12 ans comme en anglais (« I am 12 ») : on « A » 12 ans (« J’ai douze ans »), exactement comme en espagnol !',
    inRealLife:
      'Avec seulement ÊTRE et AVOIR, tu peux déjà te présenter, dire ton âge, ta nationalité, tes animaux et ta passion.',
    miniChallengeQuestion:
      'Corrige cette phrase piège : « Je suis treize ans et j’ai sportif. »',
    miniChallengeAnswer:
      '« J’ai treize ans et je suis sportif. » (Âge = AVOIR ; adjectif = ÊTRE !)',
  },
  'fra-t3': {
    topicId: 'fra-t3',
    didYouKnow:
      'En français, le « -s » du pluriel à la fin des noms est presque toujours MUET ! C’est l’article (« les / des ») qui te dit à l’oreille que c’est au pluriel.',
    inRealLife:
      'Lire les menus, les panneaux de transport ou l’heure d’un match à Biarritz devient super facile quand tu maîtrises les articles et l’horloge.',
    miniChallengeQuestion:
      'Comment dit-on « 12:00 » en français : « Il est douze heures » ou « Il est midi » ?',
    miniChallengeAnswer:
      '« Il est midi » (et à 00:00, « Il est minuit ») !',
  },
  'fra-t4': {
    topicId: 'fra-t4',
    didYouKnow:
      'Les Français ne disent JAMAIS « à le » ni « à les » : ces deux mots fusionnent comme des Pokémon pour devenir « au » et « aux » !',
    inRealLife:
      'Organiser une sortie du week-end (« On va au cinéma, à la plage ou aux magasins ? ») utilise cette règle dans presque chaque phrase.',
    miniChallengeQuestion:
      'Comment dit-on « Voy al estadio (le stade) » en français ?',
    miniChallengeAnswer:
      '« Je vais au stade. » (à + le = au !)',
  },

  // === GEOGRAFÍA E HISTORIA (Castellano) ===
  'gh-t1': {
    topicId: 'gh-t1',
    didYouKnow:
      'Las estaciones NO ocurren porque la Tierra esté más cerca del Sol en verano: ¡de hecho, en enero la Tierra está más cerca del Sol! Todo se debe a la inclinación de 23,5° del eje terrestre.',
    inRealLife:
      'Cuando sigues un partido de la NBA de madrugada o juegas online con gente de Latinoamérica, las diferencias horarias nacen de la rotación de 15° cada hora.',
    miniChallengeQuestion:
      'Si en Bilbao (hemisferio norte) es julio y hace calor de verano, ¿qué estación tienen en Argentina?',
    miniChallengeAnswer: '¡Invierno! Los hemisferios norte y sur siempre tienen estaciones opuestas.',
  },
  'gh-t2': {
    topicId: 'gh-t2',
    didYouKnow:
      'El Monte Everest sigue creciendo unos 4 milímetros cada año porque la placa tectónica de la India sigue empujando contra Asia.',
    inRealLife:
      'En Euskadi pasas en menos de una hora del relieve costero (acantilados de Bakio o Zumaia) a montañas de más de 1.500 m (Aitxuri en Aizkorri).',
    miniChallengeQuestion:
      '¿Qué diferencia hay entre una península y una isla?',
    miniChallengeAnswer:
      'Una isla está rodeada de agua por todas partes; una península queda unida al continente por una franja llamada istmo.',
  },
  'gh-t3': {
    topicId: 'gh-t3',
    didYouKnow:
      'En las cuevas de Santimamiñe (Bizkaia) y Ekain (Gipuzkoa) hay pinturas rupestres de caballos y bisontes hechas hace más de 14.000 años con carbón y óxido de hierro.',
    inRealLife:
      'La domesticación de plantas y animales en el Neolítico inventó algo que seguimos usando cada día: vivir en pueblos y ciudades estables.',
    miniChallengeQuestion:
      '¿Qué gran invento marca el final de la Prehistoria y el comienzo de la Historia?',
    miniChallengeAnswer: 'La invención de la escritura (hacia el 3.500 a. C. en Mesopotamia).',
  },
  'gh-t4': {
    topicId: 'gh-t4',
    didYouKnow:
      'Los antiguos egipcios ya jugaban a juegos de mesa hace 5.000 años (como el Senet), usaban pasta de dientes y dividieron el año en 365 días observando las crecidas del Nilo.',
    inRealLife:
      'Cada vez que miras un reloj de 60 minutos o cuentas 360° en un círculo, estás usando el sistema sexagesimal inventado en Mesopotamia.',
    miniChallengeQuestion:
      '¿Por qué Mesopotamia y Egipto nacieron junto a grandes ríos (Tigris, Éufrates y Nilo)?',
    miniChallengeAnswer:
      'Porque el agua y el limo fértil permitían cosechas abundantes, agua potable y transporte en barco.',
  },

  // === VALORES CÍVICOS Y ÉTICOS (Castellano) ===
  've-t1': {
    topicId: 've-t1',
    didYouKnow:
      'En psicología, la adolescencia (12–14 años) es el momento exacto en que el cerebro pasa de obedecer normas solo por miedo al castigo (heteronomía) a razonar por qué una norma es justa (autonomía).',
    inRealLife:
      'Decidir no reírte de un compañero en un grupo de WhatsApp aunque otros lo hagan es el mejor ejemplo de autonomía moral y valentía.',
    miniChallengeQuestion:
      '¿Recoger tu basura del patio solo porque te mira un profesor es heteronomía o autonomía?',
    miniChallengeAnswer: 'Heteronomía (actúas por vigilancia externa, no por convicción propia).',
  },
  've-t2': {
    topicId: 've-t2',
    didYouKnow:
      'La Declaración Universal de los Derechos Humanos (1948) es el documento más traducido de la historia de la humanidad: existe en más de 500 idiomas, incluido el euskera.',
    inRealLife:
      'Respetar las normas de convivencia en clase, la igualdad de oportunidades en el deporte y el derecho a la educación son derechos humanos en acción.',
    miniChallengeQuestion:
      '¿Puede alguien quitarte tus Derechos Humanos por ser menor de edad?',
    miniChallengeAnswer:
      'No: son universales e inalienables, y además la infancia tiene protección reforzada por la Convención de los Derechos del Niño.',
  },
  've-t3': {
    topicId: 've-t3',
    didYouKnow:
      'Una noticia falsa (bulo) se comparte hasta 6 veces más rápido en redes sociales que una noticia verdadera porque está diseñada para provocar enfado o sorpresa inmediata.',
    inRealLife:
      'Antes de subir una foto de un amigo a TikTok o Instagram, pedir permiso protege su derecho a la imagen y evita problemas de huella digital.',
    miniChallengeQuestion:
      'Si borras una foto pública 10 minutos después de subirla, ¿desaparece seguro de internet?',
    miniChallengeAnswer:
      'No siempre: alguien pudo hacer captura de pantalla o reenviarla. ¡Piensa siempre antes de publicar!',
  },
  've-t4': {
    topicId: 've-t4',
    didYouKnow:
      'Fabricar unos solos pantalones vaqueros consume unos 7.500 litros de agua, equivalente a lo que bebe una persona durante 7 años. Reutilizar y reparar ropa ahorra una barbaridad.',
    inRealLife:
      'Ir andando o en transporte público al instituto, llevar botella reutilizable y apagar luces reduce directamente tu huella ecológica diaria.',
    miniChallengeQuestion:
      'Entre Reducir, Reutilizar y Reciclar, ¿cuál es la primera y más eficaz para el planeta?',
    miniChallengeAnswer:
      'REDUCIR: el mejor residuo es el que nunca llega a producirse.',
  },

  // === EDUCACIÓN FÍSICA (Castellano) ===
  'ef-t1': {
    topicId: 'ef-t1',
    didYouKnow:
      'Un músculo caliente es hasta un 20% más elástico que uno frío: por eso incluso los futbolistas de élite calientan 25 minutos antes de tocar un balón en partido oficial.',
    inRealLife:
      'Saber tomarte el pulso en 15 segundos y multiplicar por 4 te permite controlar tu esfuerzo al correr, montar en bici o subir al monte.',
    miniChallengeQuestion:
      'Si cuentas 35 latidos en 15 segundos tras trotar, ¿cuántas pulsaciones por minuto (ppm) tienes?',
    miniChallengeAnswer: '140 ppm (35 × 4 = 140), justo en la zona aeróbica ideal.',
  },
  'ef-t2': {
    topicId: 'ef-t2',
    didYouKnow:
      'Cuando inclinas la cabeza 60° para mirar el móvil, tu cuello soporta una presión equivalente a llevar ¡27 kilos (como un niño de 8 años) colgado de las cervicales!',
    inRealLife:
      'Subir el móvil a la altura de los ojos, sentarte apoyando la zona lumbar y no superar el 10% de tu peso en la mochila evita dolores de espalda.',
    miniChallengeQuestion:
      'Un alumno pesa 48 kg. ¿Cuál es el peso máximo saludable recomendado para su mochila (10%)?',
    miniChallengeAnswer: '4,8 kg (como máximo absoluto puntual, 7,2 kg al 15%).',
  },
  'ef-t3': {
    topicId: 'ef-t3',
    didYouKnow:
      'En Euskadi la pelota vasca (esku pilota, pala, cesta punta) combina velocidad, coordinación óculo-manual y cooperación-oposición en parejas a más de 100 km/h.',
    inRealLife:
      'No todos los deportes exigen lo mismo: nadar (acción individual), baloncesto (cooperación-oposición) o escalada (entorno incierto) entrenan habilidades distintas.',
    miniChallengeQuestion:
      '¿A qué dominio motor pertenece un partido de bádminton 1 contra 1?',
    miniChallengeAnswer: 'Deporte de oposición directa (sin compañeros, pero con adversario).',
  },
  'ef-t4': {
    topicId: 'ef-t4',
    didYouKnow:
      'La aguja imantada de una brújula no apunta a una estrella, sino al campo magnético gigante que genera el núcleo metálico giratorio de la Tierra.',
    inRealLife:
      'En carreras de orientación escolar o excursiones por montes vascos, orientar bien el mapa con el Norte evita perderte incluso sin cobertura móvil.',
    miniChallengeQuestion:
      'En un mapa topográfico, ¿qué significa que las curvas de nivel estén muy juntas?',
    miniChallengeAnswer: 'Que la pendiente es muy empinada (subida o bajada fuerte).',
  },

  // === PLÁSTICA, VISUAL Y AUDIOVISUAL (Castellano) ===
  'pl-t1': {
    topicId: 'pl-t1',
    didYouKnow:
      'Si te acercas con una lupa a la pantalla de tu móvil o consola, descubrirás que toda la imagen es en realidad un mosaico de millones de PUNTOS diminutos (píxeles).',
    inRealLife:
      'Los artistas de manga y cómics usan líneas diagonales (líneas cinéticas) para engañar a tu ojo y hacerte sentir velocidad extrema en un dibujo quieto.',
    miniChallengeQuestion:
      '¿Qué sensación transmite mejor una línea horizontal frente a una línea diagonal?',
    miniChallengeAnswer:
      'La horizontal transmite calma y estabilidad; la diagonal transmite acción, movimiento o tensión.',
  },
  'pl-t2': {
    topicId: 'pl-t2',
    didYouKnow:
      'Tu pantalla NO tiene píxeles amarillos: para mostrarte un plátano amarillo enciende a la vez luz ROJA + luz VERDE, y tu cerebro fabrica el amarillo!',
    inRealLife:
      'Al editar vídeos o diseñar posters usas RGB (luz en pantalla), mientras que al imprimir un trabajo la impresora usa cartuchos CMYK (pigmento sobre papel).',
    miniChallengeQuestion:
      'En el modelo de color luz (RGB), ¿qué color aparece al sumar Rojo + Verde + Azul al 100%?',
    miniChallengeAnswer: '¡Blanco puro! (En pigmento/témperas, en cambio, mezclarlos tiende a oscuro).',
  },
  'pl-t3': {
    topicId: 'pl-t3',
    didYouKnow:
      'Con solo una regla y un compás, arquitectos e ingenieros diseñan desde el Museo Guggenheim de Bilbao hasta las pistas de atletismo y logos famosos.',
    inRealLife:
      'Usar bien la escuadra y el cartabón sin mover la regla base te permite trazar planos, perspectivas y cómics con precisión profesional.',
    miniChallengeQuestion:
      '¿Cuánto suman los tres ángulos interiores de cualquier escuadra o cartabón?',
    miniChallengeAnswer: '180° siempre (escuadra: 90°+45°+45°; cartabón: 90°+60°+30°).',
  },
  'pl-t4': {
    topicId: 'pl-t4',
    didYouKnow:
      'En películas de superhéroes y anime, cuando el héroe entra en escena la cámara se coloca abajo mirando hacia arriba (contrapicado) para que parezca más poderoso e invencible.',
    inRealLife:
      'La próxima vez que grabes un vídeo o hagas fotos con amigos, aplica la regla de los tercios y verás cómo cambia al instante el resultado.',
    miniChallengeQuestion:
      '¿Qué plano elegirías para mostrar solo una lágrima o un anillo misterioso en una película?',
    miniChallengeAnswer: 'Un Plano Detalle (PD) o un Primerísimo Primer Plano (PPP).',
  },

  // === MÚSICA (Castellano) ===
  'mu-t1': {
    topicId: 'mu-t1',
    didYouKnow:
      'En el espacio exterior las explosiones de películas de ciencia ficción serían 100% silenciosas: sin aire ni materia que vibre, el sonido no puede viajar.',
    inRealLife:
      'Escuchar Spotify con auriculares por encima de 85 dB durante mucho rato daña células del oído interno que no se regeneran. ¡El volumen seguro importa!',
    miniChallengeQuestion:
      'Si una cuerda vibra más rápido (más hercios, Hz), ¿el sonido suena más grave o más agudo?',
    miniChallengeAnswer: 'Más AGUDO (a mayor frecuencia en Hz, mayor altura del sonido).',
  },
  'mu-t2': {
    topicId: 'mu-t2',
    didYouKnow:
      'Los nombres de las notas (Do, Re, Mi, Fa, Sol, La, Si) los inventó hace casi 1.000 años el monje Guido de Arezzo usando la primera sílaba de cada verso de un himno.',
    inRealLife:
      'Las partituras funcionan como una «app universal»: un músico en Bilbao y otro en Japón leen exactamente el mismo ritmo y melodía sin hablar el mismo idioma.',
    miniChallengeQuestion:
      'En un compás de 4/4, ¿cuántas corcheas caben exactamente en un solo compás?',
    miniChallengeAnswer: '8 corcheas (cada corchea vale medio tiempo: 8 × 0,5 = 4 tiempos).',
  },
  'mu-t3': {
    topicId: 'mu-t3',
    didYouKnow:
      'La txalaparta vasca y el txistu son instrumentos tradicionales únicos: en la txalaparta dos personas (txalapartaris) improvisan el ritmo dialogando sobre tablas de madera.',
    inRealLife:
      'Cada banda sonora de película o videojuego combina familias: cuerda para emoción, viento-metal para batallas épicas y percusión para la adrenalina.',
    miniChallengeQuestion:
      '¿Por qué el saxofón pertenece a la familia de viento-MADERA aunque su cuerpo sea de latón dorado?',
    miniChallengeAnswer:
      'Porque el sonido se produce al vibrar una lengüeta de caña (madera) en su boquilla.',
  },
  'mu-t4': {
    topicId: 'mu-t4',
    didYouKnow:
      'Las cuerdas vocales no son hilos: son dos pliegues musculares diminutos (1,5–2 cm) que vibran entre 100 y 1.000 veces por segundo cuando hablas o cantas.',
    inRealLife:
      'Respirar con el diafragma (respiración abdominal) no solo te ayuda a cantar mejor: también reduce los nervios antes de exponer un trabajo en clase.',
    miniChallengeQuestion:
      '¿Cuál es la voz femenina más aguda y cuál es la voz masculina más grave?',
    miniChallengeAnswer: 'Soprano (femenina más aguda) y Bajo (masculina más grave).',
  },

  // === TECNOLOGÍA Y DIGITALIZACIÓN (Castellano) ===
  'te-t1': {
    topicId: 'te-t1',
    didYouKnow:
      'El velcro se inventó observando con microscopio cómo se pegaban unas semillas espinosas (bardana) al pelo de un perro durante un paseo por el campo.',
    inRealLife:
      'Antes de construir un prototipo, un vídeo o un proyecto en el taller, hacer un boceto y lista de materiales evita perder la mitad del tiempo.',
    miniChallengeQuestion:
      '¿En qué orden van estas 3 fases: Construir, Evaluar, Diseñar?',
    miniChallengeAnswer: '1º Diseñar → 2º Construir → 3º Evaluar (y mejorar si hace falta).',
  },
  'te-t2': {
    topicId: 'te-t2',
    didYouKnow:
      'Las luces antiguas de árbol de Navidad iban en SERIE: si se fundía una sola bombilla, se apagaba toda la guirnalda y había que buscar cuál fallaba una por una.',
    inRealLife:
      'Todas las luces y enchufes de tu casa están conectados en PARALELO para que puedas apagar la luz de tu cuarto sin apagar la nevera.',
    miniChallengeQuestion:
      'Según la Ley de Ohm (I = V / R), si conectas una pila de 12 V a una resistencia de 4 Ω, ¿cuántos amperios circulan?',
    miniChallengeAnswer: '3 amperios (I = 12 / 4 = 3 A).',
  },
  'te-t3': {
    topicId: 'te-t3',
    didYouKnow:
      'Cualquier videojuego, desde Minecraft hasta Zelda, está hecho combinando solo 3 bloques de pensamiento computacional: secuencias, condicionales (SI... ENTONCES) y bucles (REPETIR).',
    inRealLife:
      'Seguir una receta de cocina o explicar cómo llegar al metro paso a paso es escribir un algoritmo en lenguaje humano.',
    miniChallengeQuestion:
      '¿Qué estructura usarías en Scratch para que un personaje salte SOLO cuando pulsas la barra espaciadora?',
    miniChallengeAnswer: 'Un condicional: SI <tecla espacio pulsada> ENTONCES <saltar>.',
  },
  'te-t4': {
    topicId: 'te-t4',
    didYouKnow:
      'Tu teléfono móvil actual tiene más de 100.000 veces más potencia de cálculo que el ordenador completo que llevó al Apolo 11 hasta la Luna en 1969.',
    inRealLife:
      'Entender la diferencia entre RAM (mesa de trabajo rápida que se borra al apagar) y SSD (armario permanente) te ayuda a elegir bien cualquier ordenador o tablet.',
    miniChallengeQuestion:
      '¿El sistema operativo (Android, Windows, Linux) es Hardware o Software?',
    miniChallengeAnswer:
      'Software: son programas e instrucciones lógicas que no puedes tocar físicamente.',
  },
};

export function getLessonCuriosity(topicId: string): LessonCuriosity | undefined {
  return LESSON_CURIOSITIES[topicId];
}
