export type Locale = 'en-GB' | 'fr-FR';
export type Prompt = { text: string; meaning: string; focus: string; tip: string };
const sentence = (text: string, meaning: string, focus: string, tip: string): Prompt => ({
  text,
  meaning,
  focus,
  tip,
});
export const oralTopics: Record<string, { locale: Locale; prompts: Prompt[] }> = {
  'eng-t1': {
    locale: 'en-GB',
    prompts: [
      sentence(
        'I walk to school every day.',
        'Voy andando al colegio todos los días.',
        'walk',
        'La l de walk es muda. Alarga la vocal y termina con una k suave.',
      ),
      sentence(
        'She watches the birds.',
        'Ella observa los pájaros.',
        'watches',
        'En watches la terminación añade una sílaba. Escucha las dos partes, watch y es.',
      ),
      sentence(
        'We are swimming right now.',
        'Estamos nadando ahora mismo.',
        'swimming',
        'Termina el sonido nasal de swimming sin añadir una g fuerte.',
      ),
      sentence(
        'Does he usually take the bus?',
        '¿Suele ir en autobús?',
        'does',
        'Escucha la vocal corta de does. El final suena como una z sonora.',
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
      ),
      sentence(
        'I watched a film last night.',
        'Vi una película anoche.',
        'watched',
        'La terminación de watched suena como una t. Prueba a unirla con a.',
      ),
      sentence(
        'We visited the museum.',
        'Visitamos el museo.',
        'visited',
        'En visited sí se oye una sílaba más al final. Marca tres sílabas con los dedos.',
      ),
      sentence(
        'Where did you go yesterday?',
        '¿Adónde fuiste ayer?',
        'yesterday',
        'Da más fuerza a la primera sílaba de yesterday y suaviza las dos siguientes.',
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
      ),
      sentence(
        'There is some milk in the fridge.',
        'Hay algo de leche en la nevera.',
        'milk',
        'Une la l y la k al final de milk, sin añadir otra vocal.',
      ),
      sentence(
        'Which is the biggest city?',
        '¿Cuál es la ciudad más grande?',
        'biggest',
        'Acentúa la primera sílaba de biggest y escucha el grupo st al final.',
      ),
      sentence(
        'How many apples do we need?',
        '¿Cuántas manzanas necesitamos?',
        'apples',
        'El final de apples es sonoro. Toca tu garganta para notar la vibración.',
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
      ),
      sentence(
        'You should wear a helmet.',
        'Deberías llevar casco.',
        'should',
        'La l de should es muda. Empieza con el sonido de pedir silencio.',
      ),
      sentence(
        'We are going to visit London.',
        'Vamos a visitar Londres.',
        'london',
        'La primera sílaba de London lleva el acento. La vocal de la segunda es muy breve.',
      ),
      sentence(
        'Could you say that again, please?',
        '¿Podrías repetirlo, por favor?',
        'please',
        'Empieza uniendo p y l. Alarga la vocal y deja que vibre el sonido final.',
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
      ),
      sentence(
        'Je m’appelle Camille.',
        'Me llamo Camille.',
        'camille',
        'Escucha el final de Camille. Suena como una i seguida de un pequeño deslizamiento hacia una y.',
      ),
      sentence(
        'J’ai douze ans.',
        'Tengo doce años.',
        'douze ans',
        'Enlaza la z final de douze con la vocal nasal de ans.',
      ),
      sentence(
        'Au revoir et à demain !',
        '¡Adiós y hasta mañana!',
        'demain',
        'Mantén el sonido nasal al final de demain sin cerrar con una n.',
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
      ),
      sentence(
        'Nous avons deux chats.',
        'Tenemos dos gatos.',
        'nous avons',
        'Une nous y avons con un sonido de z sonora. Escucha cómo empieza la segunda palabra.',
      ),
      sentence(
        'Ils parlent français.',
        'Hablan francés.',
        'parlent',
        'La terminación ent de parlent es muda. Di la palabra en una sílaba.',
      ),
      sentence(
        'Elle ne joue pas au tennis.',
        'Ella no juega al tenis.',
        'joue',
        'En joue, redondea los labios para el sonido ou. La e final es muda.',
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
      ),
      sentence(
        'Mon frère arrive à huit heures.',
        'Mi hermano llega a las ocho.',
        'huit heures',
        'En huit heures se oye la t enlazada con heures. Escucha el grupo completo.',
      ),
      sentence(
        'Nous allons au collège.',
        'Vamos al colegio.',
        'collège',
        'En collège abre bien la vocal è y deja vibrar el sonido final de la g.',
      ),
      sentence(
        'Les élèves ouvrent leurs livres.',
        'Los alumnos abren sus libros.',
        'les élèves',
        'Une les y élèves con una z sonora y escucha la v final de élèves.',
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
      ),
      sentence(
        'Nous faisons du vélo.',
        'Montamos en bici.',
        'vélo',
        'Para la v de vélo, acerca el labio inferior a los dientes de arriba y hazlo vibrar.',
      ),
      sentence(
        'La gare est près du musée.',
        'La estación está cerca del museo.',
        'musée',
        'En musée coloca la lengua como para decir i y redondea los labios para la u francesa.',
      ),
      sentence(
        'Tu veux aller à la piscine ?',
        '¿Quieres ir a la piscina?',
        'piscine',
        'Escucha la s de piscine y pronuncia la n final. La e queda muda.',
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
