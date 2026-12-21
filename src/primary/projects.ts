import type { Area, Grade } from './course';
function project(id: string, area: Area, title: string, ...steps: [string, string, string]) {
  return { id, area, title, steps };
}
export function projectsFor(grade: Grade) {
  const base =
    grade === 3
      ? [
          project(
            'charca',
            'natur-zientziak',
            'Cuaderno de la charca|Putzuaren koadernoa',
            'Dibuja una charca con dos seres vivos y una roca.|Marraztu putzu bat bi bizidunekin eta harri batekin.',
            'Escribe dos diferencias entre la rana y la roca.|Idatzi bi alde igelaren eta harriaren artean.',
            'Pon tres etiquetas en euskera y explica qué observaste.|Jarri hiru etiketa euskaraz eta azaldu zer behatu duzun.',
          ),
          project(
            'puesto',
            'matematicas',
            'Mi puesto en la azoka|Nire postua azokan',
            'Pon precio a tres frutas y dibuja el puesto.|Jarri prezioa hiru frutari eta marraztu postua.',
            'Elige dos productos y calcula el cambio de 20 €.|Aukeratu bi produktu eta kalkulatu 20 €-ren kanbioa.',
            'Comprueba tu cuenta sumando coste y cambio.|Egiaztatu kontua kostua eta kanbioa batuz.',
          ),
          project(
            'ritmo',
            'plastica',
            'Orquesta de papel|Paperezko orkestra',
            'Escribe un motivo de cuatro pulsos con una pausa.|Idatzi lau pultsuko motiboa etenaldi batekin.',
            'Repite el motivo tres veces y cuenta los golpes.|Errepikatu motiboa hiru aldiz eta zenbatu kolpeak.',
            'Inventa una leyenda para que otra persona lo toque.|Asmatu legenda beste batek jotzeko.',
          ),
          project(
            'picnic',
            'english',
            'Picnic en el parque|Piknika parkean',
            'Prepara una lista en inglés para cuatro personas.|Prestatu lau lagunentzako zerrenda ingelesez.',
            'Reparte 14 fresas y explica qué sobra.|Banatu 14 marrubi eta azaldu zer geratu den.',
            'Escribe un diálogo con una petición y un agradecimiento.|Idatzi eskaera eta esker ona dituen elkarrizketa.',
          ),
          project(
            'patio',
            'educacion-fisica',
            'Un patio para compartir|Guztiontzako patioa',
            'Dibuja dos zonas de juego y un paso libre.|Marraztu bi jolas gune eta pasabide libre bat.',
            'Organiza tres turnos iguales en media hora.|Antolatu hiru txanda berdin ordu erdian.',
            'Añade una regla para incluir a todo el grupo.|Gehitu arau bat denek parte hartzeko.',
          ),
          project(
            'ipuin',
            'euskara',
            'Ipuina oholtzan',
            'Asmatu pertsonaia bat eta azaldu haren arazoa.',
            'Idatzi konponbidea eta hiru keinuko eszena bat.',
            'Antzeztu ipuina eta jaso ikuslearen iritzia.',
          ),
        ]
      : [
          project(
            'aves',
            'natur-zientziak',
            'Guía de Urdaibai|Urdaibaiko gida',
            'Dibuja una cadena con un productor y dos consumidores.|Marraztu ekoizle bat eta bi kontsumitzaile dituen katea.',
            'Explica con flechas quién se come a quién.|Azaldu gezien bidez nork nor jaten duen.',
            'Añade una predicción si escasean los insectos y justifícala.|Iragarri zer gertatuko den intsektu gutxiago badago eta arrazoitu.',
          ),
          project(
            'fair',
            'plastica',
            'Feria de experimentos|Esperimentuen azoka',
            'Diseña un cartel para una prueba de absorción de papel.|Egin paperaren xurgatze proba baterako kartela.',
            'Incluye pregunta, condición fija y tabla de resultados.|Sartu galdera, baldintza finkoa eta emaitzen taula.',
            'Comprueba que se lee a distancia y distingue hipótesis de resultados.|Egiaztatu urrutitik irakurtzen dela eta bereizi hipotesia eta emaitzak.',
          ),
          project(
            'town',
            'english',
            'Welcome to my town',
            'Dibuja una ruta con tres paradas y una referencia.|Marraztu bidea hiru geldialdi eta erreferentzia batekin.',
            'Escribe las instrucciones en inglés con dos giros.|Idatzi argibideak ingelesez bi birarekin.',
            'Lee la ruta y comprueba en el plano dónde termina.|Irakurri bidea eta egiaztatu planoan non amaitzen den.',
          ),
          project(
            'redaccion',
            'lengua',
            'Redacción en marcha|Erredakzioa martxan',
            'Elige un lugar de Euskadi y escribe un titular.|Aukeratu Euskadiko leku bat eta idatzi izenburua.',
            'Redacta cuatro líneas con dos datos y una opinión señalada.|Idatzi lau lerro bi daturekin eta iritzia markatuta.',
            'Añade una versión breve en euskera y cita tu fuente.|Gehitu euskarazko bertsio laburra eta aipatu iturria.',
          ),
          project(
            'mosaico',
            'matematicas',
            'Mosaico del museo|Museoko mosaikoa',
            'Crea dos salas rectangulares de la misma área.|Sortu azalera bereko bi gela laukizuzen.',
            'Compara cuánta cinta necesita el borde de cada una.|Alderatu zenbat zinta behar duen bakoitzaren ertzak.',
            'Sitúa una pieza antigua en cada sala y escribe su ficha.|Kokatu antzinako pieza bana eta idatzi fitxa.',
          ),
          project(
            'bidea',
            'educacion-fisica',
            'La ruta de la clase|Gelako ibilbidea',
            'Diseña una ruta con controles y una alternativa accesible.|Diseinatu bidea kontrolekin eta aukera irisgarriarekin.',
            'Inventa una encuesta de preferencias y representa las frecuencias.|Asmatu lehentasunen inkesta bat eta irudikatu maiztasunak.',
            'Explica cómo los datos orientan tu elección y qué falta comprobar.|Azaldu nola laguntzen duten datuek eta zer falta den egiaztatzeko.',
          ),
        ];
  return base
    .flatMap((p, i) => [p, extensions[grade][i]])
    .map((p, i) => ({ ...p, term: Math.floor(i / 4) + 1, index: i + 1 }));
}

const extensions = {
  3: [
    project(
      'bienvenida',
      'lengua',
      'Una clase que da la bienvenida|Harrera egiten duen gela',
      'Imagina que llegan dos familias de otros lugares. Anota dos motivos posibles para mudarse sin pedir historias personales.|Imajinatu bi familia iritsi direla beste leku batzuetatik. Idatzi mudatzeko bi arrazoi posible inori bere historia eskatu gabe.',
      'Prepara saludos en euskera y castellano y un plano con símbolos. Invita a compartir una palabra sin obligar.|Prestatu agurrak euskaraz eta gaztelaniaz eta plano bat ikurrekin. Gonbidatu hitz bat partekatzera behartu gabe.',
      'En pareja probad el plano. Añadid una aportación cultural que pueda enriquecer al grupo y revisad una señal confusa.|Binaka probatu planoa. Gehitu taldea aberastu dezakeen kultura ekarpena eta berrikusi seinale nahasi bat.',
    ),
    project(
      'equipo',
      'matematicas',
      'Un error que ayuda|Laguntzen duen akatsa',
      'Alguien dice que 302 − 19 son 283 y otra persona obtiene 293. Antes de calcular, anotad cómo os sentís al discrepar.|Norbaitek dio 302 − 19 eginda 283 direla eta beste batek 293 lortu ditu. Idatzi nola sentitzen zareten ados ez egotean.',
      'Una persona dibuja saltos y otra cambia centenas por decenas. Intercambiad los papeles y localizad la diferencia.|Batek jauziak marraztu eta besteak ehunekoak hamarreko bihurtu. Trukatu rolak eta bilatu aldea.',
      'Comprobad sumando 19. Guardad la estrategia que os ayudó y una frase para pedir ayuda sin miedo.|Egiaztatu 19 batuz. Gorde lagundu dizuen estrategia eta beldurrik gabe laguntza eskatzeko esaldi bat.',
    ),
    project(
      'radio',
      'euskara',
      'Eskolako irratia',
      'Prestatu albistegi laburra. Erabili hiru egunetako euri datuak eta aipatu iturria.',
      'Banatu aurkezle, kazetari eta soinu teknikari rolak. Txandakatu rolak eta asmatu hasierako doinua.',
      'Entzun beste taldearen azalpena. Bereizi neurria eta iragarpena. Egokitu albistea entzuleek egindako galdera baten arabera.',
    ),
    project(
      'cotidiano',
      'natur-zientziak',
      'El secreto de la merienda|Askariaren sekretua',
      'Probad dos formas de envolver un cubito con materiales reutilizables. Mantened iguales tamaño, lugar y tiempo.|Probatu izotza biltzeko bi modu material berrerabilgarriekin. Mantendu tamaina, tokia eta denbora berdin.',
      'Registrad el resultado en una tabla. ¿Qué material aisló mejor y cómo lo sabéis?|Jaso emaitza taula batean. Zein materialek isolatu du hobeto eta nola dakizue?',
      'Diseñad una bolsa de merienda reutilizable. Justificad la elección y estimad cuánto material se necesita.|Diseinatu askari poltsa berrerabilgarria. Arrazoitu aukera eta zenbatetsi behar den materiala.',
    ),
    project(
      'paso',
      'natur-zientziak',
      'Una calle que se entiende|Ulertzen den kalea',
      'Dibuja en un plano de ficción una acera, un paso de peatones y un carril bici. Localiza un cruce confuso.|Marraztu asmatutako planoan espaloia, oinezkoen pasabidea eta bidegorria. Aurkitu bidegurutze nahasi bat.',
      'Con señales ilustradas del aula indica qué significan el semáforo peatonal y las marcas del paso. Traza un recorrido acompañado.|Gelako seinale irudiekin azaldu oinezkoen semaforoa eta pasabideko markak. Marraztu helduarekin egiteko bidea.',
      'Intercambiad planos, comprobad que se distinguen los recorridos y proponed una mejora de accesibilidad al ayuntamiento en un borrador.|Trukatu planoak, egiaztatu bideak bereizten direla eta proposatu irisgarritasun hobekuntza udalari zirriborro batean.',
    ),
    project(
      'cuento',
      'plastica',
      'Cine de siluetas|Silueten zinema',
      'Adapta un cuento vasco que conozcas. Cita la versión y explica qué conservas.|Moldatu ezagutzen duzun euskal ipuin bat. Aipatu bertsioa eta azaldu zer gorde duzun.',
      'Dibuja tres encuadres con siluetas. Decide cuándo introducir un silencio o un sonido sin grabar a nadie.|Marraztu siluetadun hiru plano. Erabaki noiz sartu isilunea edo soinua inor grabatu gabe.',
      'Presentad las diapositivas en clase y preguntad qué detalle permitió entender el final. Cambiad uno y volved a probar.|Erakutsi diapositibak gelan eta galdetu zer xehetasunek lagundu duen amaiera ulertzen. Aldatu bat eta probatu berriz.',
    ),
  ],
  4: [
    project(
      'equidad',
      'educacion-fisica',
      'Una liga en igualdad|Berdintasunezko liga',
      'Buscad en dos fuentes del aula referentes de distinto género en deporte adaptado. Citad los materiales utilizados.|Bilatu gelako bi iturritan kirol egokituko genero desberdinetako erreferenteak. Aipatu materialak.',
      'Diseñad una liga de mesa con fichas, sin contacto. Acordad cómo rotar arbitraje y estrategia y cómo detener una burla.|Diseinatu mahai liga fitxekin, ukipenik gabe. Adostu epaile eta estrategia rolak nola aldatu eta iseka nola geldiarazi.',
      'Jugad dos rondas y comprobad si todas las personas pudieron decidir. Revisad la norma menos justa.|Jokatu bi txanda eta egiaztatu denek erabaki ahal izan duten. Berrikusi bidezkoena ez den araua.',
    ),
    project(
      'reto',
      'matematicas',
      'Dos ofertas bajo la lupa|Bi eskaintza aztergai',
      'Se necesitan 15 cuadernos. A ofrece paquetes de 4 por 6 € y B de 5 por 8 €. Solo hay paquetes enteros.|15 koaderno behar dira. A-k lauko sortak 6 €-tan eta B-k bostekoak 8 €-tan eskaintzen ditu. Sorta osoak soilik daude.',
      'Por parejas comparad coste y sobrantes si usáis solo A, solo B o una mezcla. Una persona dibuja y la otra calcula. Intercambiad papeles.|Binaka alderatu kostua eta soberakinak A, B edo biak erabiliz. Batek marraztu eta besteak kalkulatu. Trukatu rolak.',
      'Defended una decisión. Anotad un error útil, cómo os sentisteis y qué pregunta os ayudó a revisarlo.|Defendatu erabaki bat. Idatzi akats baliagarri bat, nola sentitu zareten eta zer galderak lagundu dizuen berrikusten.',
    ),
    project(
      'puente',
      'natur-zientziak',
      'Un puente para el barrio|Auzorako zubia',
      'Diseñad un puente de papel para un río de 15 cm de ancho. Elegid una forma, haced un boceto y repartid funciones.|Diseinatu paperezko zubi bat 15 cm zabal den ibairako. Aukeratu forma, egin zirriborroa eta banatu lanak.',
      'Construid dos prototipos con la misma cantidad de papel. Comprobad cuántas gomas soportan.|Eraiki bi prototipo paper kopuru berarekin. Egiaztatu zenbat borragoma eusten dituzten.',
      'Programad en Correo a vela una ruta cercana al puente imaginario. Explicad en una presentación una mejora y un límite de la prueba.|Programatu Belaontziko postan irudizko zubitik gertu doan bidea. Azaldu aurkezpenean hobekuntza bat eta probaren muga bat.',
    ),
    project(
      'moverse',
      'lengua',
      'Un barrio en movimiento|Aldatzen ari den auzoa',
      'Caso ficticio. Un barrio tiene 600 habitantes, llegan 45 y se marchan 20. Si nada más cambia, dibuja el antes y el después.|Asmatutako kasua. Auzoan 600 biztanle daude, 45 iritsi eta 20 joan dira. Beste ezer aldatu ez bada, marraztu lehenaldia eta oraina.',
      'Inventa una entrevista respetuosa sobre posibles causas de la migración y aportaciones a la cultura, el empleo y los cuidados. Evita generalizar.|Asmatu migrazioaren balizko arrazoiei eta kulturari, lanari eta zaintzari egindako ekarpenei buruzko elkarrizketa adeitsua. Ez orokortu.',
      'Redacta una noticia con datos, voces inventadas identificadas como tales y una propuesta de acogida. Revisa estereotipos con otra persona.|Idatzi albistea datuekin, asmatutako ahotsak direla adieraziz eta harrera proposamen batekin. Berrikusi estereotipoak beste norbaitekin.',
    ),
    project(
      'lamia',
      'euskara',
      'Lamiaren bi ahotsak',
      'Bilatu lamia bati buruzko kontakizuna eskolako liburutegian. Idatzi egilea edo biltzailea eta non aurkitu duzun.',
      'Alderatu kontakizuna gelako bertsioarekin. Antzeztu pasarte bat lamiaren eta bidaiariaren ikuspegitik.',
      'Idatzi gomendio elebiduna. Alderatu esaldi baten hitz ordena bi hizkuntzetan eta azaldu irakurleek zer ulertu duten.',
    ),
    project(
      'postcard',
      'english',
      'Postcards across the bay',
      'Prepara en inglés una postal ficticia sobre un día de clase. Añade una pregunta y no incluyas datos personales.|Prestatu ingelesez eskola egun bati buruzko asmatutako postala. Gehitu galdera eta ez eman datu pertsonalik.',
      'Intercambiad postales en clase. Explicad una semejanza y una diferencia sin atribuirla a todo un país.|Trukatu postalak gelan. Azaldu antzekotasun bat eta alde bat herrialde osoari egotzi gabe.',
      'Responded en inglés. Comparad dos expresiones con euskera o castellano y anotad una estrategia que os ayudó a comprender.|Erantzun ingelesez. Konparatu bi esamolde euskararekin edo gaztelaniarekin eta idatzi ulertzen lagundu dizuen estrategia bat.',
    ),
  ],
};

export const projectLessons: Record<Grade, string[][]> = {
  3: [
    ['life', 'line', 'motxila'],
    ['voces', 'agurra', 'plaza'],
    ['market', 'paint', 'lunch'],
    ['canje', 'linea', 'places'],
    ['pulse', 'rows', 'dance'],
    ['meteo', 'entzun', 'families'],
    ['lunch', 'share', 'gutuna'],
    ['heat', 'medir', 'water'],
    ['fair', 'time', 'map'],
    ['camino', 'town', 'coexist'],
    ['ipuina', 'stage', 'relato'],
    ['planes', 'puppet', 'kopla'],
  ],
  4: [
    ['chain', 'depth', 'animals'],
    ['interview', 'finta', 'plan'],
    ['investigation', 'poster', 'tilde'],
    ['budget', 'partir', 'dialogo'],
    ['directions', 'territory', 'azalpena'],
    ['prototype', 'loops', 'animar'],
    ['noticia', 'albiste', 'media'],
    ['atlas', 'edicion', 'territory'],
    ['tiles', 'history', 'sculpture'],
    ['lamia', 'iritzi', 'escena'],
    ['route', 'data', 'inclusion'],
    ['letters', 'lighthouse', 'fuentes'],
  ],
};
