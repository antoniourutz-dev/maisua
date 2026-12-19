import type { NonLenguaSubjectId } from '../types/subjects';
import type { UnitId } from '../types/course';

export type LabId = NonLenguaSubjectId | UnitId;
interface Mission {
  topic: string;
  prompt: string;
  experiment: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
}
function mission(
  topic: string,
  prompt: string,
  experiment: string,
  options: Mission['options'],
  correctIndex: number,
  explanation: string,
): Mission {
  return { topic, prompt, experiment, options, correctIndex, explanation };
}

// First make a prediction, then use the controls to verify the reasoning.
export const missions: Record<LabId, Mission> = {
  matematicas: mission(
    'mat-t3',
    'Si 3x − 5 = 16, ¿qué valor equilibra la balanza?',
    'Avanza un paso en la balanza. Haz la misma operación en ambos lados y comprueba el resultado sustituyendo x.',
    ['11/3', '7', '21'],
    1,
    'Suma 5 en ambos lados. Queda 3x = 21. Divide entre 3 y comprueba que 3 · 7 − 5 = 16.',
  ),
  euskara: mission(
    'eus-t1',
    'Nola osatuko zenuke «Guk bi liburu erosi …»?',
    'Aukeratu GU eta aldatu objektu kopurua. Zer aldatzen da laguntzailean?',
    ['dugu', 'dituzte', 'ditugu'],
    2,
    'Guk da NORK eta bi liburu da NOR plurala. Liburu bat erosi dugu, baina bi liburu erosi ditugu.',
  ),
  'natur-zientziak': mission(
    'nat-t1',
    'Zein egitura aurkituko duzu bai landare-zelula batean, bai animalia-zelula batean, biak eukarioto tipikoak badira?',
    'Aldatu zelula mota eta alderatu bi irudietan agertzen diren egiturak.',
    ['Nukleoa', 'Kloroplastoa', 'Zelula-pareta'],
    0,
    'Bi zelula mota horiek nukleoa dute. Animalia-zelulek ez dute ez kloroplastorik ez zelula-paretarik.',
  ),
  science: mission(
    'sci-t2',
    'Wood and aluminium each take up 20 cm³. Which sample floats in water if their masses are 16 g and 54 g?',
    'Select both samples. Keep volume fixed and compare mass per cubic centimetre.',
    ['Both', 'Wood only', 'Aluminium only'],
    1,
    'Wood has a density of 0.8 g/cm³ and aluminium 2.7 g/cm³. Water is about 1 g/cm³. Only wood is less dense than water.',
  ),
  english: mission(
    'eng-t1',
    'Which question asks about a routine?',
    'Compare “Every day” with “Right now”. Switch to the question form and check the auxiliary.',
    [
      'Is she going to the library right now?',
      'Did she go to the library yesterday?',
      'Does she go to the library every day?',
    ],
    2,
    'Every day signals a routine. Use does + subject + base verb with she. The ending belongs to does, so go stays in the base form.',
  ),
  francais: mission(
    'fra-t2',
    'Comment dire au présent que tu vis à Bilbao, en parlant de toi ?',
    'Choisis « habiter », puis compare les pronoms « je » et « nous ». Observe le début et la fin du verbe.',
    ['J’habite à Bilbao.', 'Je habite à Bilbao.', 'J’habites à Bilbao.'],
    0,
    'Devant le h muet de habiter, je devient j’. À la première personne du singulier, la terminaison est -e.',
  ),
  'geografia-historia': mission(
    'gh-t2',
    'Una gota que llega al Zadorra sigue su recorrido hasta el mar. ¿Qué recorrido puede hacer?',
    'Compara la vertiente de Araba con las de los dos territorios costeros. Identifica el río que recibe al Zadorra.',
    ['Zadorra → Oria → Cantábrico', 'Zadorra → Ebro → Mediterráneo', 'Zadorra → Ebro → Cantábrico'],
    1,
    'El Zadorra desemboca en el Ebro. La desembocadura del Ebro está en el Mediterráneo. La proximidad al Cantábrico puede despistar.',
  ),
  'valores-eticos': mission(
    've-t2',
    'Tu grupo reparte las tareas sin escucharte. ¿Qué respuesta expresa tu necesidad sin atacar?',
    'Compara el efecto de callarse, acusar y hacer una petición concreta en la brújula de comunicación.',
    [
      'Siempre decidís fatal.',
      'Vale, da igual lo que yo piense.',
      'Quiero participar. ¿Revisamos el reparto juntos?',
    ],
    2,
    '«Quiero participar. ¿Revisamos el reparto juntos?» expresa una necesidad y propone una acción compartida. Las otras respuestas atacan al grupo o esconden la necesidad.',
  ),
  'educacion-fisica': mission(
    'ef-t1',
    'En un registro simulado aparecen 28 pulsaciones en 15 segundos. Si el ritmo se mantuviera, ¿cuántas habría en un minuto?',
    'Introduce el dato ficticio en el contador y compara los dos intervalos de tiempo.',
    ['112', '56', '420'],
    0,
    'Un minuto contiene cuatro intervalos de 15 segundos. Multiplica 28 por 4 para obtener 112. Es una estimación aritmética.',
  ),
  plastica: mission(
    'pl-t2',
    '¿Qué color predomina al mezclar pigmentos cian y amarillo en el modelo ideal?',
    'Mezcla esos pigmentos. Cambia uno por magenta y compara el resultado con una mezcla de luces.',
    ['Rojo', 'Verde', 'Blanco'],
    1,
    'El cian absorbe principalmente el rojo y el amarillo absorbe el azul. La luz verde se refleja en ambos pigmentos.',
  ),
  musica: mission(
    'mu-t1',
    'Al pasar de 220 Hz a 440 Hz, ¿qué cambia si mantienes la intensidad?',
    'Compara las frecuencias de las notas del teclado. Busca la relación entre dos notas separadas por una octava.',
    ['Suena el doble de fuerte', 'Dura el doble', 'Sube una octava'],
    2,
    'La frecuencia determina la altura. Al duplicarla, el sonido sube una octava. La intensidad y la duración son cualidades distintas.',
  ),
  tecnologia: mission(
    'te-t2',
    'Mantienes una pila ideal de 12 V. ¿Qué ocurre al cambiar la resistencia de 6 Ω a 12 Ω en el circuito cerrado?',
    'Conserva el voltaje y cambia solo la resistencia. Compara los dos valores del amperímetro.',
    ['La intensidad baja de 2 A a 1 A', 'Sube de 2 A a 4 A', 'Se mantiene en 2 A'],
    0,
    'Según I = V/R, el primer valor es 12/6 y el segundo 12/12. Duplicar la resistencia reduce la intensidad a la mitad con tensión constante.',
  ),
  u1: mission(
    'u1',
    'En «Estos libros pesan, aquellos son ligeros», ¿qué palabra sustituye a un sustantivo?',
    'Distingue qué palabra acompaña a libros y cuál ocupa su lugar.',
    ['Estos', 'aquellos', 'ligeros'],
    1,
    'Aquellos equivale a aquellos libros y funciona como pronombre. Estos acompaña al sustantivo y ligeros expresa una cualidad.',
  ),
  u2: mission(
    'u2',
    'En «Ayer cantamos en clase», ¿cuándo ocurre la acción?',
    'Compara la misma forma verbal con hoy y ayer. Decide qué pista resuelve la ambigüedad.',
    ['Presente', 'Futuro', 'Pretérito perfecto simple'],
    2,
    'En la primera conjugación, cantamos puede ser presente o pasado. Ayer sitúa la acción en un periodo ya terminado.',
  ),
  u3: mission(
    'u3',
    'En «Me gustan los mapas», ¿cuál es el sujeto?',
    'Cambia los mapas por el mapa. Observa qué parte de la oración obliga a cambiar el verbo.',
    ['Los mapas', 'Me', 'Yo'],
    0,
    'Los mapas concuerda en plural con gustan. Al pasar al singular, me gusta el mapa. Me identifica a quien experimenta el gusto.',
  ),
  u4: mission(
    'u4',
    '¿Cuántas sílabas tiene «río»?',
    'Prueba una vocal cerrada tónica junto a una abierta. Compara con una cerrada átona.',
    ['Una', 'Dos', 'Tres'],
    1,
    'La í es cerrada y tónica. Forma hiato con la vocal abierta o. Se separa rí-o.',
  ),
  u5: mission(
    'u5',
    '¿Qué lengua de las siguientes tiene un origen distinto al de las otras dos?',
    'Compara las familias lingüísticas y busca las lenguas que proceden del latín.',
    ['Gallego', 'Catalán', 'Euskera'],
    2,
    'El catalán y el gallego proceden del latín. El euskera es una lengua aislada sin parentesco demostrado con otra familia actual.',
  ),
  u6: mission(
    'u6',
    'Grabáis una noticia en euskera para la radio escolar. ¿Cuál es el código lingüístico?',
    'Identifica por separado el sistema de signos, el medio y el contenido.',
    ['El euskera', 'La radio', 'La noticia'],
    0,
    'El código es el sistema de signos compartido, en este caso el euskera. La radio transmite el mensaje, que es la noticia.',
  ),
  u7: mission(
    'u7',
    'Un verso tiene siete sílabas tras aplicar las sinalefas y termina en «mar». ¿Cuánto mide?',
    'Compara una terminación aguda, una llana y una esdrújula. Aplica la regla después de unir las vocales.',
    ['Seis sílabas', 'Ocho sílabas', 'Siete sílabas'],
    1,
    'Mar es un monosílabo tónico al final del verso. Se aplica el mismo ajuste que con un final agudo y se suma una sílaba.',
  ),
};
