interface Brief {
  title: string;
  task: string;
  hint: string;
  model: string;
  criteria: [string, string, string];
}
export interface Project {
  id: string;
  lessons: string[];
  tag: string;
  minutes: number;
  es: Brief;
  eu: Brief;
}
export const projects: Project[] = [
  {
    id: 'costa',
    lessons: ['gh-t1', 'mat-t2', 'nat-t4'],
    tag: 'Geografía · Matemáticas',
    minutes: 15,
    es: {
      title: 'Rumbo al faro',
      task: 'Preparas una ruta por la costa vasca. En un mapa a escala 1:25 000, el camino hasta el faro mide 8 cm. Tu grupo recorre 4 km por hora. Escribe una ficha con la distancia de ida y vuelta, la duración con una parada de 15 minutos y una norma para proteger las dunas.',
      hint: 'Cada centímetro equivale a 25 000 cm reales. Pasa a metros antes de duplicar el recorrido. Divide la distancia total entre la velocidad.',
      model:
        '8 × 25 000 = 200 000 cm = 2 km. Al volver por el mismo camino andamos 4 km. A 4 km/h tardamos 1 h. Con la parada son 75 min. Seguimos la pasarela para evitar pisar las plantas que sujetan la arena.',
      criteria: [
        'He convertido la escala a kilómetros',
        'He incluido la vuelta y la parada',
        'He explicado cómo proteger las dunas',
      ],
    },
    eu: {
      title: 'Itsasargirantz',
      task: 'Euskal kostaldean ibilaldi bat antolatu behar duzu. 1:25 000 eskalako mapan, itsasargirako bideak 8 cm ditu. Taldeak 4 km egiten ditu orduko. Idatzi fitxa batean joan-etorriko distantzia, iraupena (15 minutuko geldialdia barne) eta dunak babesteko arau bat.',
      hint: 'Mapako zentimetro bakoitza 25 000 cm da errealitatean. Bihurtu metrotara eta biderkatu biz. Zatitu distantzia osoa abiaduraz.',
      model:
        '8 × 25 000 = 200 000 cm = 2 km. Bide beretik itzulita, 4 km egingo ditugu. 4 km/h-ko abiaduran ordubete beharko dugu. Geldialdiarekin, 75 minutu. Pasabidetik joango gara hondarrari eusten dioten landareak ez zapaltzeko.',
      criteria: [
        'Eskala kilometrotara bihurtu dut',
        'Itzulera eta geldialdia kontuan hartu ditut',
        'Dunak nola babestu azaldu dut',
      ],
    },
  },
  {
    id: 'azoka',
    lessons: ['mat-t3', 'mat-t2', 'eus-t2'],
    tag: 'Matemáticas · Euskara',
    minutes: 15,
    es: {
      title: 'Un puesto en la azoka',
      task: 'En la feria del cole, tres cuadernos iguales y una bolsa de 2 € cuestan 14 €. Calcula el precio de cada cuaderno y el total si hacen un 25 % de descuento solo en los cuadernos. Escribe el recibo y una frase para el cliente en euskera.',
      hint: 'Llama x al precio de un cuaderno. La bolsa se paga una sola vez. Para descontar el 25 %, multiplica por 0,75.',
      model:
        '3x + 2 = 14. Restando 2 y dividiendo entre 3, x = 4 €. Cuadernos con descuento, 12 × 0,75 = 9 €. Bolsa, 2 €. Guztira, hamaika euro dira.',
      criteria: [
        'He escrito una ecuación',
        'He aplicado el descuento solo a los cuadernos',
        'He dado el total en euskera',
      ],
    },
    eu: {
      title: 'Postu bat azokan',
      task: 'Eskolako azokan hiru koaderno berdinek eta 2 euroko poltsa batek 14 € balio dute guztira. Zenbat balio du koaderno bakoitzak? Eta erosketa osoak, koadernoetan bakarrik % 25eko deskontua eginez gero? Idatzi ordainagiria eta esan bezeroari zenbat ordaindu behar duen.',
      hint: 'Deitu x koaderno baten prezioari. Poltsa behin bakarrik ordaintzen da. % 25 kentzeko, biderkatu 0,75ez.',
      model:
        '3x + 2 = 14. Kendu 2 eta zatitu hiruz. Koaderno bakoitzak 4 € balio du. Deskontuarekin, 12 × 0,75 = 9 €. Poltsak 2 €. Guztira, hamaika euro dira.',
      criteria: [
        'Ekuazioa idatzi dut',
        'Deskontua koadernoei bakarrik egin diet',
        'Guztizko prezioa euskaraz eman dut',
      ],
    },
  },
  {
    id: 'radio',
    lessons: ['u6', 've-t3', 'eus-t3'],
    tag: 'Lengua · Valores',
    minutes: 20,
    es: {
      title: '¿Lo contamos en la radio?',
      task: 'Llega un mensaje sin firma que dice «Mañana cierran todos los centros de Gasteiz». Una nota fechada de tu instituto anuncia que mañana cerrará solo su biblioteca por obras. Escribe un boletín de tres frases. Distingue lo confirmado del rumor y explica dónde comprobar posibles cambios.',
      hint: 'Compara quién publica, la fecha y el alcance de cada afirmación. No conviertas una ausencia de pruebas en una certeza.',
      model:
        'Según la dirección, mañana cerrará la biblioteca por obras. No tenemos confirmación del supuesto cierre de todos los centros. Antes de compartir mensajes, consultad el canal del instituto y los avisos de Educación.',
      criteria: [
        'He citado una fuente identificable',
        'He limitado el aviso a lo comprobado',
        'He propuesto una verificación',
      ],
    },
    eu: {
      title: 'Irratian kontatuko dugu?',
      task: 'Sinadurarik gabeko mezu batek dio bihar Gasteizko ikastetxe guztiak itxiko dituztela. Zure institutuko ohar batek data du eta obrak direla eta bihar liburutegia bakarrik itxiko dutela dio. Idatzi hiru esaldiko albistea. Bereizi zurrumurrua eta egiaztatutakoa.',
      hint: 'Begiratu nork eta noiz argitaratu duen mezu bakoitza eta zer lekuri buruz ari den. Non egiaztatuko zenuke?',
      model:
        'Zuzendaritzaren arabera, bihar liburutegia itxiko dute obrak direla eta. Ez dugu ikastetxe guztiak itxiko dituzten baieztapenik. Mezuak zabaldu aurretik, begiratu institutuko kanala eta Hezkuntza Sailaren oharrak.',
      criteria: [
        'Iturria aipatu dut',
        'Egiaztatutako informazioa bereizi dut',
        'Egiaztatzeko bide bat proposatu dut',
      ],
    },
  },
  {
    id: 'salburua',
    lessons: ['nat-t4', 'sci-t1', 'mat-t4'],
    tag: 'Ciencias de la Naturaleza',
    minutes: 20,
    es: {
      title: 'Aves de Salburua',
      task: 'En tres recuentos simulados de diez minutos se observaron 8, 12 y 10 aves cerca del sendero y 14, 16 y 12 lejos de él. Compara las medias. ¿Demuestra esto que el ruido aleja a las aves? Diseña una observación que mejore las pruebas sin molestarlas.',
      hint: 'Divide cada suma entre tres. Busca otra diferencia entre los puntos que pueda influir en el resultado.',
      model:
        'Se vieron 10 aves de media cerca y 14 lejos. Podría haber más alimento lejos del camino. Repetiría a la misma hora y en zonas con vegetación similar, registrando el ruido ambiental sin provocarlo.',
      criteria: [
        'He calculado ambas medias',
        'He considerado otra explicación',
        'He controlado una variable',
      ],
    },
    eu: {
      title: 'Salburuko hegaztiak',
      task: 'Hamar minutuko hiru behaketa simulatuetan 8, 12 eta 10 hegazti ikusi dira bidetik gertu, eta 14, 16 eta 12 urrun. Konparatu batezbestekoak. Frogatzen al du horrek zaratak hegaztiak uxatzen dituela? Hobetu behaketa, hegaztiak gogaitu gabe.',
      hint: 'Zatitu batura bakoitza hiruz. Bilatu emaitzan eragina izan dezakeen beste alde bat.',
      model:
        'Batez beste 10 hegazti ikusi dira gertu eta 14 urrun. Beharbada janari gehiago dago urrun. Ordu berean eta antzeko landaredia duten lekuetan errepikatuko nuke behaketa, giroko zarata neurtuz, zaratarik sortu gabe.',
      criteria: [
        'Bi batezbestekoak kalkulatu ditut',
        'Beste azalpen bat eman dut',
        'Aldagai bat kontrolatu dut',
      ],
    },
  },
  {
    id: 'zia',
    lessons: ['sci-t2', 'nat-t1'],
    tag: 'Science · Natur Zientziak',
    minutes: 15,
    es: {
      title: 'El misterio de la ría',
      task: 'En una simulación tienes arena, sal disuelta y agua. Diseña dos pasos para recuperar por separado la arena y la sal. Explica qué ocurre con el agua y cómo la recuperarías también.',
      hint: 'El tamaño de las partículas importa en la filtración. La disolución atraviesa el filtro. ¿Qué cambio de estado permite separar el disolvente?',
      model:
        'Filtro la mezcla y queda arena en el papel. Evaporo el agua del filtrado y queda sal sólida. Para recoger también el agua, usaría destilación, enfriando el vapor para condensarlo en otro recipiente.',
      criteria: [
        'He identificado lo que queda en el filtro',
        'He explicado la separación de la sal',
        'He explicado la condensación',
      ],
    },
    eu: {
      title: 'Itsasadarraren misterioa',
      task: 'Simulazio batean harea, gatz disolbatua eta ura dituzu. Diseinatu bi urrats harea eta gatza bereizita berreskuratzeko. Zer gertatzen zaio urari? Nola berreskuratuko zenuke?',
      hint: 'Iragaztean partikulen tamaina garrantzitsua da. Disoluzioa iragazkitik pasatzen da. Zer egoera-aldaketa erabiliko zenuke?',
      model:
        'Nahastea iragazi eta harea paperean geratuko da. Iragazitako ura lurrundu eta gatz solidoa geratuko da. Ura ere biltzeko, destilazioa erabiliko nuke, lurruna hoztuz beste ontzi batean kondentsatzeko.',
      criteria: [
        'Iragazkian zer geratzen den esan dut',
        'Gatza nola bereizi azaldu dut',
        'Kondentsazioa azaldu dut',
      ],
    },
  },
  {
    id: 'ekain',
    lessons: ['gh-t3', 'pl-t1', 'u1'],
    tag: 'Historia · Plástica',
    minutes: 20,
    es: {
      title: 'Cartela para un museo',
      task: 'Imagina un panel inspirado en Ekain con dos caballos trazados en negro y una línea roja bajo ellos. Escribe una cartela con dos observaciones, una hipótesis sobre su significado y una pregunta de investigación.',
      hint: 'Una observación se puede señalar en el panel. Para interpretar, usa «quizá» o «es posible».',
      model:
        'Dos caballos de contorno negro ocupan el centro. Debajo aparece una línea roja. Quizá representa el suelo. ¿Encontramos la misma línea bajo otros animales de la zona?',
      criteria: [
        'He descrito dos rasgos visibles',
        'He marcado la hipótesis como incierta',
        'He propuesto una comparación',
      ],
    },
    eu: {
      title: 'Museorako azalpena',
      task: 'Imajinatu Ekainen inspiratutako irudi bat. Bi zaldi beltzez marraztuta daude eta azpian marra gorri bat dago. Idatzi bi behaketa, esanahiari buruzko hipotesi bat eta ikertzeko galdera bat.',
      hint: 'Irudian seinala dezakezuna behaketa da. Interpretatzeko, erabili «agian» edo «baliteke».',
      model:
        'Erdian bi zaldiren ingerada beltzak daude. Azpian marra gorri bat dago. Agian lurra irudikatzen du. Ba al dago halako marrarik inguruko beste animalien azpian?',
      criteria: [
        'Bi ezaugarri deskribatu ditut',
        'Hipotesia zalantzazkoa dela adierazi dut',
        'Konparazio bat proposatu dut',
      ],
    },
  },
  {
    id: 'bilbao',
    lessons: ['eng-t2', 'eng-t4', 'gh-t2'],
    tag: 'English · Geografía',
    minutes: 15,
    es: {
      title: 'A weekend in Bilbao',
      task: 'Envía una postal ficticia en inglés. Cuenta dos cosas que hiciste ayer junto a la ría, una que vas a hacer mañana y una pregunta para tu visitante.',
      hint: 'Con yesterday usa el pasado. Para un plan decidido usa be going to. Tras did el verbo vuelve a su forma base.',
      model:
        'Yesterday I walked along the river and saw a big ship. Tomorrow I am going to visit a museum. Did you like the old town?',
      criteria: [
        'He usado un pasado regular y otro irregular',
        'He incluido un plan',
        'He escrito una pregunta en inglés',
      ],
    },
    eu: {
      title: 'A weekend in Bilbao',
      task: 'Idatzi asmatutako postal bat ingelesez. Kontatu atzo itsasadarraren ondoan egindako bi gauza eta biharko plan bat. Egin galdera bat bisitariari.',
      hint: 'Yesterday hitzarekin erabili iragana. Plan baterako, be going to. Did ondoren erabili aditzaren oinarrizko forma.',
      model:
        'Yesterday I walked along the river and saw a big ship. Tomorrow I am going to visit a museum. Did you like the old town?',
      criteria: [
        'Iragan erregularra eta irregularra erabili ditut',
        'Plan bat sartu dut',
        'Galdera bat egin dut ingelesez',
      ],
    },
  },
  {
    id: 'donostia',
    lessons: ['fra-t3', 'fra-t4'],
    tag: 'Francés · Segunda lengua',
    minutes: 15,
    es: {
      title: 'Rendez-vous à Donostia',
      task: 'Escribe un diálogo en francés para quedar a las 16:30 en la biblioteca y después ir al parque. Incluye una propuesta, una pregunta y una respuesta.',
      hint: 'Aller se combina con à la ante un nombre femenino y con au ante uno masculino que empieza por consonante.',
      model:
        '— On va à la bibliothèque ? — Oui, à quelle heure ? — À seize heures trente. Après, on va au parc. — D’accord !',
      criteria: ['He escrito la hora', 'He usado à la y au', 'He cerrado el diálogo'],
    },
    eu: {
      title: 'Rendez-vous à Donostia',
      task: 'Idatzi elkarrizketa bat frantsesez liburutegian 16:30ean elkartzeko eta gero parkera joateko. Sartu proposamen bat, galdera bat eta erantzun bat.',
      hint: 'Aller aditzarekin erabili à la izen femeninoaren aurrean eta au kontsonantez hasten den izen maskulinoaren aurrean.',
      model:
        '— On va à la bibliothèque ? — Oui, à quelle heure ? — À seize heures trente. Après, on va au parc. — D’accord !',
      criteria: ['Ordua idatzi dut', 'À la eta au erabili ditut', 'Elkarrizketa amaitu dut'],
    },
  },
  {
    id: 'ritmo',
    lessons: ['mu-t2', 'mu-t3', 'mat-t2'],
    tag: 'Música · Matemáticas',
    minutes: 15,
    es: {
      title: 'Ritmo a dos voces',
      task: 'Crea dos compases de 4/4 para dos personas que se turnan como en un diálogo de txalaparta. Escribe A o B para cada golpe y usa al menos un silencio. Comprueba los tiempos de cada compás.',
      hint: 'Una negra dura un pulso y dos corcheas suman un pulso. Un silencio de negra también cuenta como un pulso.',
      model:
        'Compás 1 con A negra, B negra, A dos corcheas y silencio de negra. Compás 2 con B dos corcheas, A negra, B negra y A negra. En ambos hay 1 + 1 + 1 + 1 pulsos.',
      criteria: [
        'He distinguido a los intérpretes',
        'He incluido un silencio medido',
        'Cada compás suma cuatro pulsos',
      ],
    },
    eu: {
      title: 'Bi ahotseko erritmoa',
      task: 'Sortu 4/4ko bi konpas bi lagunentzat. Txandakatu kolpeak txalaparta elkarrizketa batean bezala. Idatzi A edo B kolpe bakoitzean eta sartu isilune bat gutxienez. Egiaztatu konpas bakoitzeko aldiak.',
      hint: 'Beltz batek pultsu bat irauten du, bi kortxeak bezala. Beltzaren isiluneak ere pultsu bat irauten du.',
      model:
        'Lehen konpasean A beltza, B beltza, A bi kortxea eta beltzaren isilunea. Bigarrenean B bi kortxea, A beltza, B beltza eta A beltza. Biek 1 + 1 + 1 + 1 pultsu dituzte.',
      criteria: [
        'Jotzaileak bereizi ditut',
        'Isilune bat sartu dut',
        'Konpas bakoitzak lau pultsu ditu',
      ],
    },
  },
  {
    id: 'ipuina',
    lessons: ['eus-t1', 'eus-t3', 'u7'],
    tag: 'Euskara · Literatura',
    minutes: 20,
    es: {
      title: 'La llave del bosque',
      task: '«Ane basoan sartu da. Zuhaitz baten azpian giltza bat aurkitu du». Continúa en euskera con tres frases. Incluye un problema y una solución. Señala quién hace cada acción.',
      hint: 'Con sartu da preguntas nor. Con aurkitu du preguntas nork y zer. Fíjate en la -k de Anek.',
      model:
        'Anek ate txiki bat ikusi du. Atea itxita dago. Anek giltzarekin ireki du atea. Ane entra y Anek es quien encuentra, ve y abre.',
      criteria: ['He continuado en euskera', 'He usado NOR y NOR-NORK', 'He resuelto el problema'],
    },
    eu: {
      title: 'Basoko giltza',
      task: '«Ane basoan sartu da. Zuhaitz baten azpian giltza bat aurkitu du». Jarraitu ipuina hiru esaldirekin. Sartu arazo bat eta irtenbide bat. Adierazi nork egiten duen ekintza bakoitza.',
      hint: 'Sartu da esatean, galdetu nor. Aurkitu du esatean, galdetu nork eta zer. Begiratu Anek hitzaren amaierako -k hori.',
      model:
        'Anek ate txiki bat ikusi du. Atea itxita dago. Anek giltzarekin ireki du atea. Ane sartu da eta Anek aurkitu, ikusi eta ireki du.',
      criteria: [
        'Ipuina euskaraz jarraitu dut',
        'NOR eta NOR-NORK erabili ditut',
        'Arazoa konpondu dut',
      ],
    },
  },
  {
    id: 'robot',
    lessons: ['te-t3', 'mat-t5'],
    tag: 'Tecnología · Matemáticas',
    minutes: 15,
    es: {
      title: 'Un robot en el patio',
      task: 'El robot sale de (0,0) mirando al este. Debe llegar a (3,2) sin pasar por (2,0). Solo entiende AVANZA, GIRA 90° y REPITE. Escribe un programa y compruébalo con coordenadas.',
      hint: 'El este aumenta x y el norte aumenta y. Puedes cambiar de fila antes de acercarte al obstáculo.',
      model:
        'Gira a la izquierda. Repite 2 veces AVANZA. Gira a la derecha. Repite 3 veces AVANZA. Pasa por (0,1), (0,2), (1,2), (2,2) y (3,2).',
      criteria: [
        'He indicado el sentido de los giros',
        'He usado un bucle',
        'He comprobado que evito el obstáculo',
      ],
    },
    eu: {
      title: 'Robot bat patioan',
      task: 'Robota (0,0) puntutik abiatu da ekialdera begira. (3,2) puntura iritsi behar du (2,0) puntutik igaro gabe. AURRERA, BIRATU 90° eta ERREPIKATU ulertzen ditu. Idatzi programa eta egiaztatu koordenatuak.',
      hint: 'Ekialderantz x handitzen da eta iparralderantz y. Aldatu ilaraz oztopora hurbildu aurretik.',
      model:
        'Biratu ezkerrera. Errepikatu AURRERA 2 aldiz. Biratu eskuinera. Errepikatu AURRERA 3 aldiz. Ibilbidea (0,1), (0,2), (1,2), (2,2) eta (3,2) da.',
      criteria: [
        'Biren noranzkoa adierazi dut',
        'Begizta bat erabili dut',
        'Oztopoa saihestu dudala egiaztatu dut',
      ],
    },
  },
  {
    id: 'jolas',
    lessons: ['ef-t3', 've-t2'],
    tag: 'Educación Física · Valores',
    minutes: 15,
    es: {
      title: 'Un juego para todo el grupo',
      task: 'En un juego de pases siempre participan las mismas tres personas. Diseña dos reglas para que todos puedan intervenir de formas distintas. Propón un indicador para saber si mejora la participación.',
      hint: 'Piensa en el espacio, el tiempo, el material o el reparto de roles. Mide algo observable sin publicar nombres.',
      model:
        'Antes de puntuar, la pelota debe pasar por todo el equipo. Se puede pasar rodando o por el aire. Compararemos el número de participantes distintos por ronda antes y después del cambio.',
      criteria: [
        'He propuesto dos reglas concretas',
        'He previsto distintas formas de participar',
        'He elegido un indicador observable',
      ],
    },
    eu: {
      title: 'Talde osoarentzako jolasa',
      task: 'Paseen jokoan hiru lagun berberek hartzen dute parte beti. Proposatu bi arau denek modu desberdinetan parte hartzeko. Nola jakingo duzu parte-hartzea hobetu den?',
      hint: 'Pentsatu espazioan, denboran, materialean edo roletan. Neurtu ikus daitekeen zerbait, izenik argitaratu gabe.',
      model:
        'Puntua lortu aurretik, taldekide guztiek ukitu behar dute baloia. Paseak lurretik edo airetik egin daitezke. Aldaketaren aurretik eta ondoren txanda bakoitzean zenbat lagunek parte hartu duten alderatuko dugu.',
      criteria: [
        'Bi arau zehatz eman ditut',
        'Parte hartzeko modu desberdinak aurreikusi ditut',
        'Adierazle bat aukeratu dut',
      ],
    },
  },
  {
    id: 'bienestar',
    lessons: ['ve-t1', 'ef-t4'],
    tag: 'Bienestar físico y emocional',
    minutes: 15,
    es: {
      title: 'Una pausa antes de exponer',
      task: 'Un personaje ficticio piensa «si me equivoco, todos se reirán». Distingue lo que sabe de lo que imagina, pon nombre a una emoción posible y diseña un pequeño ensayo con una pausa y una petición de ayuda.',
      hint: 'Algo que podría pasar es una predicción. Piensa qué respuesta de otra persona sería útil. Usa una situación inventada.',
      model:
        'Sabe que mañana expone. Imagina la reacción del grupo y puede sentir nervios. Ensaya la primera frase, hace una pausa y pregunta a su pareja si se entiende la idea principal.',
      criteria: [
        'He separado hecho y predicción',
        'He nombrado una emoción sin juzgarla',
        'He incluido una pausa y una petición concreta',
      ],
    },
    eu: {
      title: 'Aurkezpenaren aurreko tartea',
      task: 'Asmatutako pertsonaia batek pentsatu du «oker banago, denek barre egingo dute». Bereizi dakiena eta irudikatzen duena. Aipatu emozio bat eta antolatu entsegu labur bat, atsedenaldia eta laguntza eskaera barne.',
      hint: 'Gerta daitekeen zerbait aurreikuspena da. Zer erantzun lagungarri jaso dezake? Erabili asmatutako egoera bat.',
      model:
        'Badaki bihar aurkezpena duela. Taldearen erreakzioa irudikatu du eta urduri egon daiteke. Lehen esaldia entseatu, etenaldi bat egin eta ikaskideari ideia nagusia ulertzen den galdetu dio.',
      criteria: [
        'Gertakaria eta aurreikuspena bereizi ditut',
        'Emozio bat aipatu dut epaitu gabe',
        'Etenaldia eta laguntza eskaera sartu ditut',
      ],
    },
  },
  {
    id: 'zinema',
    lessons: ['pl-t4', 'u7', 'mu-t1'],
    tag: 'Plástica · Lengua · Música',
    minutes: 20,
    es: {
      title: 'Cine en tres planos',
      task: 'Imagina un cortometraje sin diálogo en una estación de tren. Una persona pierde algo y otra lo encuentra. Escribe un guion de tres planos. Indica qué se ve, qué se oye y qué información aporta cada plano.',
      hint: 'Un plano general sitúa al público. Un plano detalle dirige la atención. El sonido puede anticipar lo que aún no vemos.',
      model:
        'Plano general del andén con un silbato que anuncia la salida. Plano detalle de unas llaves cayendo con un tintineo que revela la pérdida. Primer plano de una viajera que sonríe al oír el mismo sonido y ver las llaves recuperadas.',
      criteria: [
        'He elegido tres encuadres',
        'He relacionado imagen y sonido',
        'Se entiende la historia sin diálogo',
      ],
    },
    eu: {
      title: 'Zinema hiru planotan',
      task: 'Imajinatu elkarrizketarik gabeko film labur bat tren geltoki batean. Norbaitek zerbait galdu du eta beste batek aurkitu du. Idatzi hiru planoko gidoia. Zer ikusten eta entzuten da? Zer informazio ematen du plano bakoitzak?',
      hint: 'Plano orokorrak lekua erakusten du. Xehetasun-planoak arreta bideratzen du. Soinuak oraindik ikusten ez duguna iragar dezake.',
      model:
        'Nasaren plano orokorra eta irteera iragartzen duen txistua. Erortzen diren giltzen xehetasun-planoa eta galera adierazten duen hotsa. Bidaiari baten lehen planoa, hots bera entzun eta giltzak berreskuratu dituela ikusita irribarrez.',
      criteria: [
        'Hiru enkoadraketa aukeratu ditut',
        'Irudia eta soinua lotu ditut',
        'Istorioa elkarrizketarik gabe ulertzen da',
      ],
    },
  },
  {
    id: 'edicion',
    lessons: ['u2', 'u3', 'u4'],
    tag: 'Lengua · Escritura',
    minutes: 15,
    es: {
      title: 'La mesa de edición',
      task: 'Revisa esta crónica para el periódico escolar. «Ayer los equipos de la clase preparo una exposicion. Mañana la presento en el salon». La segunda oración debe tener el mismo sujeto y expresar futuro simple. Reescribe y explica dos cambios.',
      hint: 'Localiza el núcleo del sujeto. ¿Es clase o equipos? Comprueba la persona y el número de cada verbo. Busca palabras agudas.',
      model:
        'Ayer los equipos de la clase prepararon una exposición. Mañana la presentarán en el salón. Equipos exige plural y mañana sitúa la presentación en el futuro. Exposición y salón son agudas terminadas en n.',
      criteria: [
        'He mantenido el sujeto plural',
        'He distinguido pasado y futuro',
        'He justificado las tildes',
      ],
    },
    eu: {
      title: 'Eskolako egunkaria',
      task: 'Zuzendu gaztelaniazko kronika hau. «Ayer los equipos de la clase preparo una exposicion. Mañana la presento en el salon». Bigarren esaldian mantendu subjektua eta erabili etorkizun sinplea. Azaldu bi aldaketa.',
      hint: 'Zein da subjektuaren ardatza, clase ala equipos? Begiratu aditz bakoitzaren pertsona eta numeroa. Bilatu azken silaban azentua duten hitzak.',
      model:
        'Ayer los equipos de la clase prepararon una exposición. Mañana la presentarán en el salón. Equipos plurala da. Mañana hitzak etorkizuna eskatzen du hemen. Exposición eta salón hitzek azken silaban dute azentua eta n letraz amaitzen dira.',
      criteria: [
        'Subjektu plurala mantendu dut',
        'Iragana eta etorkizuna bereizi ditut',
        'Tildak azaldu ditut',
      ],
    },
  },
  {
    id: 'ahotsak',
    lessons: ['u5', 'eus-t4', 'mu-t4'],
    tag: 'Euskara · Música',
    minutes: 20,
    es: {
      title: 'Dos voces en el aula',
      task: 'Un cartel recoge «zelan?» y «nola?». Prepara una presentación para un recital. Explica qué tienen en común, evita jerarquizar las variantes y añade dos versos propios en euskera que se puedan cantar a una voz y luego en grupo.',
      hint: 'Ambas formas sirven para preguntar cómo. En el canto al unísono varias personas interpretan la misma melodía.',
      model:
        'Zelan y nola son formas de preguntar cómo. La elección puede variar entre hablantes y lugares. Una voz canta «Nola zaude, laguna?» y el grupo responde al unísono «Gurekin dator eguna».',
      criteria: [
        'He explicado el significado',
        'He respetado la diversidad',
        'He distinguido voz solista y unísono',
      ],
    },
    eu: {
      title: 'Bi ahots ikasgelan',
      task: 'Kartel batean «zelan?» eta «nola?» ageri dira. Prestatu errezitaldi baten sarrera. Azaldu zer duten komunean, bata bestearen gainetik jarri gabe. Sortu bi lerro euskaraz, bakarka eta taldean kantatzeko.',
      hint: 'Biek moduari buruz galdetzeko balio dute. Unisonoan, hainbat lagunek doinu bera abesten dute.',
      model:
        'Zelan eta nola esanahi bereko bi forma dira. Hiztunaren edo lekuaren arabera alda daiteke aukera. Bakarlariak «Nola zaude, laguna?» kantatu du eta taldeak ahobatez «Gurekin dator eguna» erantzun dio.',
      criteria: [
        'Esanahia azaldu dut',
        'Aniztasuna errespetatu dut',
        'Bakarkako kantua eta unisonoa bereizi ditut',
      ],
    },
  },
  {
    id: 'mendia',
    lessons: ['mat-t1', 'sci-t3'],
    tag: 'Matemáticas · Science',
    minutes: 15,
    es: {
      title: 'Cambios en la montaña',
      task: 'En un refugio se registran −3 °C a las 7 h, 5 °C a las 11 h y −1 °C a las 14 h. Calcula el cambio en cada tramo y el cambio neto. Explica hacia dónde se transfiere calor entre una taza a 40 °C y el aire a 5 °C.',
      hint: 'Resta al valor final el inicial, con sus signos. La temperatura y la energía transferida son magnitudes diferentes.',
      model:
        '5 − (−3) = +8 °C. Después −1 − 5 = −6 °C. El cambio total es +2 °C. La energía se transfiere en forma de calor de la taza más caliente al aire más frío.',
      criteria: [
        'He conservado los signos',
        'He calculado el cambio total',
        'He razonado la dirección del flujo de calor',
      ],
    },
    eu: {
      title: 'Aldaketak mendian',
      task: 'Mendi aterpe batean −3 °C neurtu dituzte 7etan, 5 °C 11etan eta −1 °C 14etan. Kalkulatu tarte bakoitzeko aldaketa eta aldaketa osoa. Azaldu beroaren noranzkoa katilua 40 °C-an eta airea 5 °C-an badaude.',
      hint: 'Kendu hasierako balioa amaierakoari, zeinuak kontuan hartuta. Tenperatura eta transferitutako energia magnitude desberdinak dira.',
      model:
        '5 − (−3) = +8 °C. Ondoren, −1 − 5 = −6 °C. Aldaketa osoa +2 °C da. Energia bero gisa pasatzen da katilu beroagotik aire hotzagora.',
      criteria: [
        'Zeinuak errespetatu ditut',
        'Aldaketa osoa kalkulatu dut',
        'Beroaren noranzkoa azaldu dut',
      ],
    },
  },
  {
    id: 'flysch',
    lessons: ['nat-t2', 'nat-t3'],
    tag: 'Ciencias de la Naturaleza',
    minutes: 20,
    es: {
      title: 'Una roca con historia',
      task: 'En una fotografía ficticia de la costa de Zumaia se aprecia la huella de una concha dentro de una capa de roca y un alga verde viva sobre ella. Compara los dos hallazgos y reconstruye una posible secuencia de formación de la roca.',
      hint: 'Distingue una señal de vida del pasado de un organismo que hoy realiza funciones vitales. Piensa en sedimentos, enterramiento y compactación.',
      model:
        'El alga actual realiza fotosíntesis. La huella fósil es evidencia de un organismo pasado. Una concha quedó sepultada por sedimentos que se compactaron y cementaron. La erosión dejó la huella a la vista.',
      criteria: [
        'He diferenciado organismo y resto fósil',
        'He ordenado tres procesos geológicos',
        'He expresado la interpretación como hipótesis',
      ],
    },
    eu: {
      title: 'Historia duen arroka',
      task: 'Zumaiako kostaldeko asmatutako argazki batean maskor baten aztarna dago arroka geruza baten barruan eta alga berde bizi bat gainean. Alderatu bi aurkikuntzak eta azaldu nola sor zitekeen arroka.',
      hint: 'Bereizi iraganeko biziaren aztarna eta gaur egun bizi-funtzioak betetzen dituen organismoa. Pentsatu sedimentuetan eta trinkotzean.',
      model:
        'Algak fotosintesia egiten du. Aztarna fosilak iraganeko organismo baten berri ematen du. Baliteke sedimentuek maskorra estali eta gero sedimentuak trinkotu eta zementatu izana. Higadurak aztarna agerian utzi zuen.',
      criteria: [
        'Organismoa eta fosila bereizi ditut',
        'Hiru prozesu geologiko ordenatu ditut',
        'Interpretazioa hipotesi gisa aurkeztu dut',
      ],
    },
  },
  {
    id: 'orbit',
    lessons: ['sci-t4', 'eng-t1', 'eng-t3'],
    tag: 'Science · English',
    minutes: 15,
    es: {
      title: 'An English planetarium',
      task: 'Prepara un audio de planetario por escrito en inglés. Explica qué movimiento de la Tierra causa el día y la noche, compara la Tierra con la Luna y describe qué está mostrando ahora tu modelo.',
      hint: 'Usa present simple para hechos habituales, than para comparar y present continuous para lo que ocurre ahora.',
      model:
        'Earth rotates on its axis. This gives us day and night. Earth is larger than the Moon. I am turning the globe in front of a lamp now.',
      criteria: [
        'He identificado la rotación',
        'He usado un comparativo con than',
        'He distinguido las dos formas de presente',
      ],
    },
    eu: {
      title: 'An English planetarium',
      task: 'Idatzi planetario baterako gidoi labur bat ingelesez. Azaldu Lurraren zer mugimenduk eragiten dituen eguna eta gaua. Alderatu Lurra eta Ilargia. Deskribatu une honetan zure ereduarekin egiten ari zarena.',
      hint: 'Erabili present simple gertakari orokorretarako, than konparatzeko eta present continuous une honetako ekintzetarako.',
      model:
        'Earth rotates on its axis. This gives us day and night. Earth is larger than the Moon. I am turning the globe in front of a lamp now.',
      criteria: ['Errotazioa aipatu dut', 'Than erabili dut', 'Orainaldiko bi formak bereizi ditut'],
    },
  },
  {
    id: 'bonjour',
    lessons: ['fra-t1', 'fra-t2'],
    tag: 'Francés · Segunda lengua',
    minutes: 10,
    es: {
      title: 'Bonjour, le club !',
      task: 'Inventa un personaje de 12 años para un club de intercambio. Redacta en francés un saludo, un nombre inventado, su edad, una afición y una pregunta para el grupo.',
      hint: 'En francés la edad se expresa con avoir. Para hablar de gustos puedes usar aimer. Evita usar información personal real.',
      model: 'Bonjour ! Je suis Lou. J’ai douze ans. J’aime dessiner. Et vous, vous aimez la musique ?',
      criteria: [
        'He saludado y presentado al personaje',
        'He expresado la edad con avoir',
        'He conjugado un verbo en -er',
      ],
    },
    eu: {
      title: 'Bonjour, le club !',
      task: 'Asmatu 12 urteko pertsonaia bat truke talde baterako. Idatzi frantsesez agur bat, asmatutako izena, adina, zaletasun bat eta taldearentzako galdera bat.',
      hint: 'Frantsesez adina adierazteko avoir erabiltzen da. Gustuak azaltzeko aimer erabil dezakezu. Ez erabili benetako datu pertsonalik.',
      model: 'Bonjour ! Je suis Lou. J’ai douze ans. J’aime dessiner. Et vous, vous aimez la musique ?',
      criteria: [
        'Pertsonaia aurkeztu dut',
        'Adina avoir erabiliz esan dut',
        '-er amaierako aditz bat jokatu dut',
      ],
    },
  },
  {
    id: 'arco',
    lessons: ['gh-t4', 'te-t1'],
    tag: 'Historia · Tecnología',
    minutes: 20,
    es: {
      title: 'La ingeniería de Roma',
      task: 'Para una exposición, describe cómo un acueducto romano llevaba agua por gravedad y para qué servían los arcos al cruzar un valle. Diseña una prueba con dos hojas de papel iguales para comparar un puente plano y uno plegado.',
      hint: 'El canal necesita una pequeña pendiente descendente. Mantén iguales la distancia entre apoyos y las cargas de prueba.',
      model:
        'El agua bajaba por la pendiente del canal. Los arcos sostenían el canal a la altura adecuada y transmitían las cargas a los pilares. Compararía dos hojas, una lisa y otra plegada en acordeón, entre los mismos libros. Contaría cuántos clips admite cada una antes de doblarse.',
      criteria: [
        'He explicado el papel de la pendiente',
        'He identificado la función del arco',
        'He propuesto una prueba comparable',
      ],
    },
    eu: {
      title: 'Erromako ingeniaritza',
      task: 'Azaldu nola eramaten zuen ura erromatar akueduktu batek grabitateari esker eta zertarako balio zuten arkuek haran bat zeharkatzean. Diseinatu proba bat bi orri berdinekin, zubi laua eta tolestua alderatzeko.',
      hint: 'Ubideak malda txikia behar du. Mantendu euskarrien arteko tartea eta probako kargak berdin.',
      model:
        'Ura maldan behera zihoan. Arkuek ubideari altuera egokian eusten zioten eta kargak zutabeetara eramaten zituzten. Liburu berberen artean orri laua eta akordeoi eran tolestutakoa jarriko nituzke. Bakoitzak okertu aurretik zenbat klip jasaten dituen zenbatuko nuke.',
      criteria: [
        'Maldaren eragina azaldu dut',
        'Arkuaren funtzioa identifikatu dut',
        'Konparatzeko proba proposatu dut',
      ],
    },
  },
  {
    id: 'energia',
    lessons: ['ve-t4', 'te-t2', 'te-t4'],
    tag: 'Valores · Tecnología',
    minutes: 20,
    es: {
      title: 'El consumo invisible',
      task: 'En un modelo ideal, una pantalla en espera equivale a una resistencia de 12 Ω alimentada a 6 V. Calcula la intensidad y la potencia con I = V/R y P = V × I. Estima la energía que ahorran diez pantallas apagadas durante dos horas. Propón un ajuste del equipo.',
      hint: 'Energía en Wh = potencia en W × horas. Supón que cada pantalla apagada consume 0 W. Son datos simulados.',
      model:
        'Cada pantalla consume 6/12 = 0,5 A y 6 × 0,5 = 3 W. Diez pantallas durante dos horas suman 60 Wh. Configuraría el apagado automático tras un periodo sin uso y mediría el consumo real para contrastarlo.',
      criteria: [
        'He distinguido intensidad y potencia',
        'He dado el ahorro en Wh',
        'He propuesto un ajuste que se puede comprobar',
      ],
    },
    eu: {
      title: 'Ikusten ez den kontsumoa',
      task: 'Eredu ideal batean, itxarote moduko pantaila bat 6 V-eko tentsioan dagoen 12 Ω-eko erresistentzia baten baliokidea da. Kalkulatu intentsitatea eta potentzia I = V/R eta P = V × I erabiliz. Zenbat energia aurreztuko dugu hamar pantaila bi orduz itzalita? Proposatu doikuntza bat.',
      hint: 'Energia Wh-tan = potentzia W-etan × orduak. Demagun itzalitako pantailak 0 W kontsumitzen dituela. Datu simulatuak dira.',
      model:
        'Pantaila bakoitzean 6/12 = 0,5 A eta 6 × 0,5 = 3 W ditugu. Hamar pantailak bi orduz 60 Wh kontsumitzen dituzte. Itzaltze automatikoa ezarri eta benetako kontsumoa neurtuko nuke.',
      criteria: [
        'Intentsitatea eta potentzia bereizi ditut',
        'Aurrezpena Wh-tan adierazi dut',
        'Doikuntza egiaztagarria proposatu dut',
      ],
    },
  },
  {
    id: 'patio',
    lessons: ['ef-t1', 'ef-t2', 've-t1'],
    tag: 'Educación Física · Bienestar',
    minutes: 15,
    es: {
      title: 'Un patio que escucha',
      task: 'La clase organiza una jornada de juegos. Diseña un cartel para recordar la preparación, las pausas y el respeto por ritmos diferentes. Propón una alternativa para quien prefiera participar sin correr.',
      hint: 'Ordena el cartel en antes, durante y después. Piensa cómo comunicar la necesidad de parar sin tener que explicar datos personales.',
      model:
        'Antes, recordamos las reglas y el calentamiento guiado por el docente. Durante el juego acordamos una señal para pedir una pausa y dejamos agua accesible. Se puede participar caminando o anotando pases. Después comentamos cómo nos hemos sentido.',
      criteria: [
        'He ordenado las fases',
        'He incluido una señal y una pausa',
        'He ofrecido una alternativa inclusiva',
      ],
    },
    eu: {
      title: 'Entzuten duen patioa',
      task: 'Gelak jolas eguna antolatuko du. Diseinatu kartel bat prestaketa, atsedenaldiak eta bakoitzaren erritmoa errespetatzeko. Proposatu korrika egin nahi ez duenarentzako aukera bat.',
      hint: 'Antolatu kartela hiru unetan. Nola eskatu atsedenaldia datu pertsonalik azaldu gabe?',
      model:
        'Aurretik, arauak gogoratu eta irakasleak gidatutako beroketa egingo dugu. Jolasean, atsedenaldia eskatzeko keinu bat adostuko dugu eta ura eskura utziko dugu. Oinez edo paseak zenbatuz parte har daiteke. Amaieran, nola sentitu garen kontatuko dugu.',
      criteria: [
        'Faseak ordenatu ditut',
        'Keinu bat eta etenaldi bat sartu ditut',
        'Beste modu batean parte hartzeko aukera eman dut',
      ],
    },
  },
  {
    id: 'mosaico',
    lessons: ['pl-t2', 'pl-t3', 'mat-t4'],
    tag: 'Plástica · Matemáticas',
    minutes: 20,
    es: {
      title: 'Mosaico para el aula',
      task: 'Diseña una baldosa cuadrada de 12 cm de lado y traza las dos diagonales. Alterna dos colores complementarios del círculo tradicional. Calcula el área de un triángulo y el área total de cada color. Describe el diseño para que otra persona lo reproduzca.',
      hint: 'Las dos diagonales del cuadrado lo dividen en cuatro triángulos iguales. En el círculo tradicional de pintura puedes combinar azul y naranja.',
      model:
        'Trazo un cuadrado de 12 cm y uno los vértices opuestos. Pinto arriba y abajo de azul, y los laterales de naranja. El área total es 144 cm². Cada triángulo ocupa 36 cm² y cada color 72 cm².',
      criteria: [
        'He descrito el trazado',
        'He elegido una pareja complementaria',
        'He calculado las áreas con unidades cuadradas',
      ],
    },
    eu: {
      title: 'Ikasgelarako mosaikoa',
      task: 'Diseinatu 12 cm-ko aldea duen lauza karratu bat eta marraztu bi diagonalak. Txandakatu ohiko zirkulu kromatikoko bi kolore osagarri. Kalkulatu triangelu baten azalera eta kolore bakoitzaren azalera osoa. Deskribatu diseinua beste norbaitek kopiatzeko.',
      hint: 'Karratuaren bi diagonalek lau triangelu berdin sortzen dituzte. Ohiko pintura zirkuluan urdina eta laranja konbina ditzakezu.',
      model:
        '12 cm-ko karratua marraztu eta aurkako erpinak lotu ditut. Goiko eta beheko triangeluak urdinez margotu ditut eta alboetakoak laranjaz. Guztira 144 cm² dira. Triangelu bakoitzak 36 cm² ditu eta kolore bakoitzak 72 cm².',
      criteria: [
        'Marrazkia nola egin azaldu dut',
        'Kolore osagarriak aukeratu ditut',
        'Azalerak unitate karratutan eman ditut',
      ],
    },
  },
];

export const terms = [
  ['costa', 'mendia', 'bonjour', 'ipuina', 'salburua', 'bienestar', 'mosaico', 'patio'],
  ['edicion', 'azoka', 'zia', 'radio', 'jolas', 'ekain', 'ritmo', 'robot'],
  ['flysch', 'arco', 'ahotsak', 'orbit', 'donostia', 'bilbao', 'energia', 'zinema'],
];
