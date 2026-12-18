export type Locale = 'en-GB' | 'fr-FR';
export type Prompt = {
  text: string;
  meaning: string;
  focus: string;
  tip: string;
  eu: { meaning: string; tip: string };
};
const sentence = (
  text: string,
  meaning: string,
  focus: string,
  tip: string,
  meaningEu: string,
  tipEu: string,
): Prompt => ({
  text,
  meaning,
  focus,
  tip,
  eu: { meaning: meaningEu, tip: tipEu },
});
export const oralTopics: Record<string, { locale: Locale; prompts: Prompt[] }> = {
  'eng-t1': {
    locale: 'en-GB',
    prompts: [
      sentence(
        'The weather is nice today.',
        'Hoy hace buen tiempo.',
        'weather',
        'En weather, coloca la punta de la lengua entre los dientes para decir th. Deja que vibre la garganta.',
        'Eguraldi ona egiten du gaur.',
        'Weather hitzeko th ahoskatzeko, jarri mihiaren punta hortzen artean. Sentitu dardara eztarrian.',
      ),
      sentence(
        'I walk to school every day.',
        'Voy andando al colegio todos los días.',
        'walk',
        'La l de walk es muda. Alarga la vocal y termina con una k suave.',
        'Egunero oinez joaten naiz eskolara.',
        'Walk hitzean l letra ez da ahoskatzen. Luzatu bokala eta amaitu k leun batekin.',
      ),
      sentence(
        'She watches the birds.',
        'Ella observa los pájaros.',
        'watches',
        'En watches la terminación añade una sílaba. Escucha las dos partes, watch y es.',
        'Txoriei begira dago.',
        'Watches hitzaren amaierak silaba bat gehitzen du. Entzun bi zatiak, watch eta es.',
      ),
      sentence(
        'We are swimming right now.',
        'Estamos nadando ahora mismo.',
        'swimming',
        'Termina el sonido nasal de swimming sin añadir una g fuerte.',
        'Oraintxe igerian ari gara.',
        'Amaitu swimming sudur-soinuarekin, g gogorrik gehitu gabe.',
      ),
      sentence(
        'Does he usually take the bus?',
        '¿Suele ir en autobús?',
        'does',
        'Escucha la vocal corta de does. El final suena como una z sonora.',
        'Autobusez joaten al da normalean?',
        'Entzun does hitzaren bokal laburra. Amaieran, utzi eztarriari dardara egiten.',
      ),
    ],
  },
  'eng-t2': {
    locale: 'en-GB',
    prompts: [
      sentence(
        'We played in the park.',
        'Jugamos en el parque.',
        'played',
        'Played tiene una sola sílaba. Termina con una d sin añadir una vocal.',
        'Parkean jolastu ginen.',
        'Played hitzak silaba bakarra du. Amaitu d batekin, bokalik gehitu gabe.',
      ),
      sentence(
        'I watched a film last night.',
        'Vi una película anoche.',
        'watched',
        'La terminación de watched suena como una t. Prueba a unirla con a.',
        'Bart film bat ikusi nuen.',
        'Watched hitzaren amaierak t soinua du. Lotu ondoko a bokalarekin.',
      ),
      sentence(
        'We visited the museum.',
        'Visitamos el museo.',
        'visited',
        'En visited sí se oye una sílaba más al final. Marca tres sílabas con los dedos.',
        'Museoa bisitatu genuen.',
        'Visited hitzaren amaieran beste silaba bat entzuten da. Markatu hiru silabak hatzekin.',
      ),
      sentence(
        'Where did you go yesterday?',
        '¿Adónde fuiste ayer?',
        'yesterday',
        'Da más fuerza a la primera sílaba de yesterday y suaviza las dos siguientes.',
        'Nora joan zinen atzo?',
        'Nabarmendu yesterday hitzaren lehen silaba eta esan hurrengo biak leunago.',
      ),
    ],
  },
  'eng-t3': {
    locale: 'en-GB',
    prompts: [
      sentence(
        'This bag is lighter.',
        'Esta bolsa es más ligera.',
        'lighter',
        'En lighter, gh no se pronuncia. La primera parte rima con my.',
        'Poltsa hau arinagoa da.',
        'Lighter hitzean gh ez da ahoskatzen. Lehen zatiak my hitzarekin egiten du errima.',
      ),
      sentence(
        'There is some milk in the fridge.',
        'Hay algo de leche en la nevera.',
        'milk',
        'Une la l y la k al final de milk, sin añadir otra vocal.',
        'Esne pixka bat dago hozkailuan.',
        'Lotu l eta k milk hitzaren amaieran, beste bokalik gehitu gabe.',
      ),
      sentence(
        'Which is the biggest city?',
        '¿Cuál es la ciudad más grande?',
        'biggest',
        'Acentúa la primera sílaba de biggest y escucha el grupo st al final.',
        'Zein da hiririk handiena?',
        'Nabarmendu biggest hitzaren lehen silaba eta entzun amaierako st soinua.',
      ),
      sentence(
        'How many apples do we need?',
        '¿Cuántas manzanas necesitamos?',
        'apples',
        'El final de apples es sonoro. Toca tu garganta para notar la vibración.',
        'Zenbat sagar behar ditugu?',
        'Jarri eskua eztarrian, apples hitzaren amaierako dardara sentitzeko.',
      ),
    ],
  },
  'eng-t4': {
    locale: 'en-GB',
    prompts: [
      sentence(
        'I can help you.',
        'Puedo ayudarte.',
        'help',
        'Deja salir un poco de aire al empezar help. Evita una jota fuerte.',
        'Lagundu ahal dizut.',
        'Utzi aire pixka bat irteten help hitza hastean. Egin h leun bat.',
      ),
      sentence(
        'You should wear a helmet.',
        'Deberías llevar casco.',
        'should',
        'La l de should es muda. Empieza con el sonido de pedir silencio.',
        'Kaskoa eraman beharko zenuke.',
        'Should hitzaren l letra isila da. Hasi isiltasuna eskatzeko soinuarekin.',
      ),
      sentence(
        'We are going to visit London.',
        'Vamos a visitar Londres.',
        'london',
        'La primera sílaba de London lleva el acento. La vocal de la segunda es muy breve.',
        'Londres bisitatzera joango gara.',
        'Nabarmendu London hitzaren lehen silaba. Bigarrenaren bokala oso laburra da.',
      ),
      sentence(
        'Could you say that again, please?',
        '¿Podrías repetirlo, por favor?',
        'please',
        'Empieza uniendo p y l. Alarga la vocal y deja que vibre el sonido final.',
        'Errepikatuko zenuke, mesedez?',
        'Hasteko, lotu p eta l. Luzatu bokala eta sentitu azken soinuaren dardara.',
      ),
    ],
  },
  'fra-t1': {
    locale: 'fr-FR',
    prompts: [
      sentence(
        'Bonjour, comment ça va ?',
        'Hola, ¿qué tal?',
        'bonjour',
        'En bon, deja salir el aire también por la nariz. Evita una n fuerte al final.',
        'Kaixo, zer moduz?',
        'Bon esatean, utzi aireari sudurretik ere irteten. Saihestu n gogorra amaieran.',
      ),
      sentence(
        'Je m’appelle Camille.',
        'Me llamo Camille.',
        'camille',
        'Escucha el final de Camille. Suena como una i seguida de un pequeño deslizamiento hacia una y.',
        'Camille dut izena.',
        'Entzun Camille hitzaren amaiera. I soinutik y soinu leunera igarotzen da.',
      ),
      sentence(
        'J’ai douze ans.',
        'Tengo doce años.',
        'douze ans',
        'Enlaza la z final de douze con la vocal nasal de ans.',
        'Hamabi urte ditut.',
        'Lotu douze hitzaren azken z soinua ans hitzaren sudur-bokalarekin.',
      ),
      sentence(
        'Au revoir et à demain !',
        '¡Adiós y hasta mañana!',
        'demain',
        'Mantén el sonido nasal al final de demain sin cerrar con una n.',
        'Agur eta bihar arte!',
        'Mantendu sudur-soinua demain hitzaren amaieran, n batekin itxi gabe.',
      ),
    ],
  },
  'fra-t2': {
    locale: 'fr-FR',
    prompts: [
      sentence(
        'Je suis en classe.',
        'Estoy en clase.',
        'suis',
        'Redondea los labios al empezar la vocal de suis y termina en i.',
        'Gelan nago.',
        'Biribildu ezpainak suis hitzaren bokala hastean eta amaitu i batekin.',
      ),
      sentence(
        'Nous avons deux chats.',
        'Tenemos dos gatos.',
        'nous avons',
        'Une nous y avons con un sonido de z sonora. Escucha cómo empieza la segunda palabra.',
        'Bi katu ditugu.',
        'Lotu nous eta avons eztarrian dardara eragiten duen z soinuarekin. Entzun bigarren hitzaren hasiera.',
      ),
      sentence(
        'Ils parlent français.',
        'Hablan francés.',
        'parlent',
        'La terminación ent de parlent es muda. Di la palabra en una sílaba.',
        'Frantsesez hitz egiten dute.',
        'Parlent hitzaren ent amaiera isila da. Esan hitza silaba bakarrean.',
      ),
      sentence(
        'Elle ne joue pas au tennis.',
        'Ella no juega al tenis.',
        'joue',
        'En joue, redondea los labios para el sonido ou. La e final es muda.',
        'Ez du tenisean jokatzen.',
        'Joue esatean, biribildu ezpainak ou soinua egiteko. Azken e letra isila da.',
      ),
    ],
  },
  'fra-t3': {
    locale: 'fr-FR',
    prompts: [
      sentence(
        'Voici ma famille.',
        'Esta es mi familia.',
        'famille',
        'En famille el grupo ill suena parecido a una y suave.',
        'Hau da nire familia.',
        'Famille hitzeko ill multzoak y leun baten antzeko soinua du.',
      ),
      sentence(
        'Mon frère arrive à huit heures.',
        'Mi hermano llega a las ocho.',
        'huit heures',
        'En huit heures se oye la t enlazada con heures. Escucha el grupo completo.',
        'Nire anaia zortzietan iristen da.',
        'Huit heures esatean, t soinua heures hitzarekin lotzen da. Entzun bi hitzak batera.',
      ),
      sentence(
        'Nous allons au collège.',
        'Vamos al colegio.',
        'collège',
        'En collège abre bien la vocal è y deja vibrar el sonido final de la g.',
        'Eskolara goaz.',
        'Ireki ahoa collège hitzeko è esatean eta sentitu azken g soinuaren dardara.',
      ),
      sentence(
        'Les élèves ouvrent leurs livres.',
        'Los alumnos abren sus libros.',
        'les élèves',
        'Une les y élèves con una z sonora y escucha la v final de élèves.',
        'Ikasleek liburuak irekitzen dituzte.',
        'Lotu les eta élèves z soinudun batekin, eta entzun élèves hitzaren azken v soinua.',
      ),
    ],
  },
  'fra-t4': {
    locale: 'fr-FR',
    prompts: [
      sentence(
        'Je vais au cinéma.',
        'Voy al cine.',
        'cinéma',
        'Marca las tres sílabas de cinéma sin acentuar demasiado la primera.',
        'Zinemara noa.',
        'Markatu cinéma hitzaren hiru silabak, lehena gehiegi nabarmendu gabe.',
      ),
      sentence(
        'Nous faisons du vélo.',
        'Montamos en bici.',
        'vélo',
        'Para la v de vélo, acerca el labio inferior a los dientes de arriba y hazlo vibrar.',
        'Bizikletan ibiltzen gara.',
        'Vélo hitzaren v egiteko, hurbildu beheko ezpaina goiko hortzetara eta egin dardara.',
      ),
      sentence(
        'La gare est près du musée.',
        'La estación está cerca del museo.',
        'musée',
        'En musée coloca la lengua como para decir i y redondea los labios para la u francesa.',
        'Geltokia museotik gertu dago.',
        'Musée hitzaren u egiteko, jarri mihia i esateko moduan eta biribildu ezpainak.',
      ),
      sentence(
        'Tu veux aller à la piscine ?',
        '¿Quieres ir a la piscina?',
        'piscine',
        'Escucha la s de piscine y pronuncia la n final. La e queda muda.',
        'Igerilekura joan nahi duzu?',
        'Entzun piscine hitzaren s soinua eta ahoskatu azken n letra. E letra isila da.',
      ),
    ],
  },
};
export function topicFor(id: string) {
  return Object.hasOwn(oralTopics, id) ? oralTopics[id] : undefined;
}
export function promptId(topic: string, i: number) {
  return topic + '-phrase-' + i;
}

// Separate control exercise. Only the shorter line is read aloud.
export const controlReading = {
  'en-GB': { text: 'The weather is nice.', last: 'today' },
  'fr-FR': { text: 'Je vais au cinéma.', last: 'demain' },
};
