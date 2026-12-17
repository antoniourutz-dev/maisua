import type {
  ExamTrap,
  GuidedVerbExample,
  QuizQuestion,
  TheoryBlock,
  VerbExerciseItem,
} from '../types/course';

export const UNIT2_META = {
  id: 'u2' as const,
  number: 'Unidad 2',
  title: 'El verbo al completo',
  subtitle:
    'Conjugaciones, tiempos de indicativo, subjuntivo e imperativo, formas no personales, voz pasiva y plantilla oficial de análisis.',
  estimatedMinutes: 50,
};

export const UNIT2_THEORY: TheoryBlock[] = [
  {
    id: 'u2-que-es',
    title: '1. Qué es el verbo: lexema (raíz) y desinencias',
    summary:
      'El verbo es la palabra que expresa acciones (correr, comprar), estados (estar, permanecer) o procesos (crecer, llover). Es el motor de la oración y se divide en dos partes.',
    keyPoints: [
      'Lexema o raíz: aporta el significado básico. Se obtiene quitando -ar, -er o -ir al infinitivo (cant-ar → cant-, tem-er → tem-, part-ir → part-).',
      'Desinencias (morfemas flexivos): se añaden a la raíz e indican persona, número, tiempo, modo y aspecto (cant-ábamos → 1ª persona, plural, pretérito imperfecto de indicativo).',
      'Persona y número: 1ª (yo / nosotros), 2ª (tú / vosotros), 3ª (él-ella / ellos-ellas).',
      'Tiempo: pasado o pretérito (ocurrió antes), presente (ocurre ahora) y futuro (ocurrirá después).',
      'Modo: actitud del hablante → Indicativo (hechos reales), Subjuntivo (deseos, dudas, probabilidad) e Imperativo (órdenes, ruegos o consejos).',
      'Voz: Activa (el sujeto hace la acción: «Marta compró manzanas») o Pasiva (el sujeto recibe la acción: «Las manzanas fueron compradas por Marta»).',
    ],
    examples: [
      {
        sentence: 'recuper-amos / recib-iste / recog-eré',
        highlight: 'raíz + desinencia',
        note: 'Separando la raíz del infinitivo (recuper-, recib-, recog-) ves inmediatamente las desinencias que te dicen tiempo y persona.',
      },
    ],
  },
  {
    id: 'u2-conjugaciones',
    title: '2. Las 3 conjugaciones y verbos regulares frente a irregulares',
    summary:
      'Según la terminación del infinitivo, todos los verbos del castellano pertenecen a una de las tres conjugaciones. Para saber si un verbo es regular o irregular, compáralo con su verbo modelo.',
    keyPoints: [
      '1ª conjugación (-ar): verbo modelo AMAR (cantar, recuperar, escuchar, cocinar).',
      '2ª conjugación (-er): verbo modelo TEMER (comer, beber, recoger, leer).',
      '3ª conjugación (-ir): verbo modelo PARTIR (vivir, recibir, escribir, subir).',
      'Verbos regulares: mantienen exactamente la misma raíz en todas las formas y usan las mismas desinencias que amar, temer o partir.',
      'Verbos irregulares: sufren cambios en la raíz (e→ie pensar/pienso; o→ue poder/puedo; e→i pedir/pido), en las desinencias (estoy, soy, voy) o en ambas (tener → tuve, decir → dije, ir/ser → fui).',
      'OJO: los cambios solo de ortografía para mantener el sonido (coger → cojo, buscar → busqué, llegar → llegué) NO convierten al verbo en irregular.',
    ],
    examples: [
      {
        sentence: 'Recoger → recojo (regular) frente a Tener → tengo / tuve (irregular).',
        highlight: 'cojo vs tuve',
        note: 'En «recojo» solo cambia g→j para mantener el sonido /j/. En «tuve» cambia por completo la raíz (ten- → tuv-).',
      },
    ],
  },
  {
    id: 'u2-no-personales',
    title: '3. Formas no personales (sin persona ni número)',
    summary:
      'Son formas verbales que NO se conjugan en yo/tú/él y tampoco tienen modo (indicativo/subjuntivo). Se dividen en simples y compuestas y cumplen funciones muy útiles.',
    keyPoints: [
      'Infinitivo simple (amar, temer, partir) y compuesto (haber amado, haber visto): nombra la acción en general y puede funcionar como sustantivo («Leer es divertido»).',
      'Gerundio simple (amando, temiendo, caminando) y compuesto (habiendo cocinado, habiendo partido): expresa una acción en desarrollo o simultánea; suele funcionar como adverbio («Llegó cantando»).',
      'Participio (amado, temido, partido; e irregulares: visto, hecho, dicho, escrito, roto, abierto, vuelto, puesto, muerto): sirve para formar TODOS los tiempos compuestos (he visto), la voz pasiva (fue escrito) y funciona como adjetivo (puerta abierta).',
    ],
    examples: [
      {
        sentence: 'Tras haber visto la película, volvimos caminando y habiendo cocinado la cena antes.',
        highlight: 'haber visto / caminando / habiendo cocinado',
        note: 'Infinitivo compuesto, gerundio simple y gerundio compuesto: en la plantilla, Persona = No tiene, Número = No tiene, Modo = Forma no personal.',
      },
    ],
  },
  {
    id: 'u2-indicativo',
    title: '4. Modo Indicativo: los 10 tiempos (5 simples + 5 compuestos)',
    summary:
      'El modo Indicativo expresa hechos reales, seguros u objetivos. Cada tiempo simple tiene su «gemelo» compuesto formado con el verbo auxiliar HABER conjugado + participio.',
    keyPoints: [
      'Presente (amo) ↔ Pretérito perfecto compuesto (he amado): acción actual / acción pasada cercana o conectada con el presente («Hoy han recogido la clase»).',
      'Pretérito imperfecto (amaba) ↔ Pretérito pluscuamperfecto (había amado): acción pasada habitual o en proceso / pasado anterior a otro pasado («Cuando llegué, ya había estudiado»).',
      'Pretérito perfecto simple (amé) ↔ Pretérito anterior (hube amado): acción pasada terminada («Ayer recibiste el premio») / acción inmediatamente anterior (uso literario: «Apenas hube salido...»).',
      'Futuro simple o imperfecto (amaré) ↔ Futuro compuesto o perfecto (habré amado): acción venidera («Mañana recogeré mi cuarto») / acción futura acabada antes que otra («Para las ocho ya habré terminado»).',
      'Condicional simple (amaría) ↔ Condicional compuesto (habría amado): hipótesis o cortesía («Me encantaría ir») / hipótesis en el pasado que no ocurrió («Habría estudiado más»).',
    ],
    examples: [
      {
        sentence: 'Antes de salir, ya había escuchado el aviso y luego recogí las llaves.',
        highlight: 'había escuchado / recogí',
        note: 'El pluscuamperfecto («había escuchado») siempre ocurre ANTES que el otro pasado («recogí»).',
      },
    ],
  },
  {
    id: 'u2-subjuntivo-imperativo',
    title: '5. Modo Subjuntivo y Modo Imperativo',
    summary:
      'Cuando no afirmamos un hecho real, cambiamos de modo: usamos Subjuntivo para deseos, dudas y posibilidades, e Imperativo para dar órdenes o consejos directos.',
    keyPoints: [
      'Subjuntivo — los 4 tiempos clave de 1º de ESO: Presente (ame, tema, parta), Pretérito imperfecto (amara o amase), Pretérito perfecto compuesto (haya amado) y Pretérito pluscuamperfecto (hubiera o hubiese amado).',
      'Nota completa: existen también el Futuro simple (amare) y Futuro compuesto (hubiere amado) de subjuntivo, hoy casi solo usados en leyes y refranes («Donde fueres, haz lo que vieres»).',
      'Truco infalible para reconocer el Subjuntivo: prueba a poner «OJALÁ...» delante (Ojalá estudie, Ojalá viniera, Ojalá haya llegado). ¡Si encaja con ojalá, es subjuntivo!',
      'Modo Imperativo: solo tiene formas propias para la 2ª persona (ama tú, amad vosotros) y las de cortesía (ame usted, amen ustedes) en afirmativo. No existe 1ª persona singular (*ama yo*).',
      '¡Atención al imperativo negativo! Para prohibir algo usamos el Presente de Subjuntivo: «¡Ven!» (imperativo) → «¡No vengas!» (subjuntivo).',
    ],
    examples: [
      {
        sentence: 'Ojalá terminemos pronto. ¡Recoge tus libros, por favor, y no olvides el estuche!',
        highlight: 'terminemos (subj.) / Recoge (imp.) / no olvides (subj.)',
        note: 'Recuerda: el imperativo de 2ª plural acaba en -D (¡callad!, ¡venid!, ¡partid!), nunca en -R (*callar*).',
      },
    ],
  },
  {
    id: 'u2-voz-plantilla',
    title: '6. Voz activa, voz pasiva y la Plantilla Oficial de Análisis',
    summary:
      'Para sacar un 10 en cualquier examen de verbos, sigue SIEMPRE el mismo orden de 8 datos y comprueba si el sujeto realiza o recibe la acción.',
    keyPoints: [
      'Voz Activa: el sujeto hace la acción («Los alumnos recogieron los libros»).',
      'Voz Pasiva: se forma con SER conjugado en el mismo tiempo + participio concordado en género y número («Los libros fueron recogidos por los alumnos»).',
      'Cuidado: «han recogido» es ACTIVA (lleva HABER, es tiempo compuesto). «son recogidos / fueron recogidos» es PASIVA (lleva SER + participio).',
      'Plantilla obligatoria de 8 pasos: 1. Infinitivo → 2. Conjugación → 3. Persona → 4. Número → 5. Tiempo → 6. Modo → 7. Forma (personal / no personal) → 8. Voz (activa / pasiva).',
    ],
    examples: [
      {
        sentence: 'han recogido (activa) vs fueron recogidos (pasiva)',
        highlight: 'HABER = compuesto activo / SER = voz pasiva',
        note: 'No confundas nunca un tiempo compuesto con la voz pasiva. ¡Es uno de los fallos más frecuentes en 1º de ESO!',
      },
    ],
    tip: 'Memoriza las 8 casillas en orden: Infinitivo > Conjugación > Persona > Número > Tiempo > Modo > Forma > Voz.',
  },
];

export interface ConjugationTense {
  name: string;
  group: 'Simple' | 'Compuesto';
  usage: string;
  forms: [string, string, string, string, string, string]; // yo, tú, él, nos, vos, ellos
}

export interface ModelVerbConjugation {
  infinitive: 'amar' | 'temer' | 'partir';
  conjugationLabel: '1ª conjugación (-ar)' | '2ª conjugación (-er)' | '3ª conjugación (-ir)';
  nonPersonal: {
    infSimple: string;
    infCompuesto: string;
    gerSimple: string;
    gerCompuesto: string;
    participio: string;
  };
  indicativo: ConjugationTense[];
  subjuntivo: ConjugationTense[];
  imperativo: {
    tu: string;
    usted: string;
    nosotros: string;
    vosotros: string;
    ustedes: string;
  };
}

export const PRONOUN_LABELS = ['yo', 'tú', 'él / ella', 'nosotros/as', 'vosotros/as', 'ellos / ellas'] as const;

export const MODEL_CONJUGATIONS: Record<'amar' | 'temer' | 'partir', ModelVerbConjugation> = {
  amar: {
    infinitive: 'amar',
    conjugationLabel: '1ª conjugación (-ar)',
    nonPersonal: {
      infSimple: 'amar',
      infCompuesto: 'haber amado',
      gerSimple: 'amando',
      gerCompuesto: 'habiendo amado',
      participio: 'amado',
    },
    indicativo: [
      {
        name: 'Presente',
        group: 'Simple',
        usage: 'Acción actual o habitual («Hoy amo el deporte»).',
        forms: ['amo', 'amas', 'ama', 'amamos', 'amáis', 'aman'],
      },
      {
        name: 'Pretérito imperfecto',
        group: 'Simple',
        usage: 'Acción pasada habitual o en desarrollo («De niño amaba dibujar»).',
        forms: ['amaba', 'amabas', 'amaba', 'amábamos', 'amabais', 'amaban'],
      },
      {
        name: 'Pretérito perfecto simple',
        group: 'Simple',
        usage: 'Acción pasada terminada («Ayer amé aquella novela»).',
        forms: ['amé', 'amaste', 'amó', 'amamos', 'amasteis', 'amaron'],
      },
      {
        name: 'Futuro simple (imperfecto)',
        group: 'Simple',
        usage: 'Acción venidera («Mañana amaré ese viaje»).',
        forms: ['amaré', 'amarás', 'amará', 'amaremos', 'amaréis', 'amarán'],
      },
      {
        name: 'Condicional simple',
        group: 'Simple',
        usage: 'Hipótesis o posibilidad («Amaría vivir cerca del mar»).',
        forms: ['amaría', 'amarías', 'amaría', 'amaríamos', 'amaríais', 'amarían'],
      },
      {
        name: 'Pretérito perfecto compuesto',
        group: 'Compuesto',
        usage: 'Pasado reciente o conectado con el hoy («Hoy he amado el concierto»).',
        forms: ['he amado', 'has amado', 'ha amado', 'hemos amado', 'habéis amado', 'han amado'],
      },
      {
        name: 'Pretérito pluscuamperfecto',
        group: 'Compuesto',
        usage: 'Pasado anterior a otro pasado («Ya había amado antes»).',
        forms: ['había amado', 'habías amado', 'había amado', 'habíamos amado', 'habíais amado', 'habían amado'],
      },
      {
        name: 'Pretérito anterior',
        group: 'Compuesto',
        usage: 'Inmediatamente anterior a otro pasado (uso culto/literario).',
        forms: ['hube amado', 'hubiste amado', 'hubo amado', 'hubimos amado', 'hubisteis amado', 'hubieron amado'],
      },
      {
        name: 'Futuro compuesto (perfecto)',
        group: 'Compuesto',
        usage: 'Acción futura ya terminada antes de otra («Ya habré amado»).',
        forms: ['habré amado', 'habrás amado', 'habrá amado', 'habremos amado', 'habréis amado', 'habrán amado'],
      },
      {
        name: 'Condicional compuesto',
        group: 'Compuesto',
        usage: 'Hipótesis pasada que no llegó a suceder («Habría amado ir»).',
        forms: ['habría amado', 'habrías amado', 'habría amado', 'habríamos amado', 'habríais amado', 'habrían amado'],
      },
    ],
    subjuntivo: [
      {
        name: 'Presente',
        group: 'Simple',
        usage: 'Deseo o duda en presente/futuro («Ojalá ame leer»).',
        forms: ['ame', 'ames', 'ame', 'amemos', 'améis', 'amen'],
      },
      {
        name: 'Pretérito imperfecto',
        group: 'Simple',
        usage: 'Deseo o condición poco probable («Si amara / amase...»).',
        forms: [
          'amara / amase',
          'amaras / amases',
          'amara / amase',
          'amáramos / amásemos',
          'amarais / amaseis',
          'amaran / amasen',
        ],
      },
      {
        name: 'Pretérito perfecto compuesto',
        group: 'Compuesto',
        usage: 'Duda o deseo sobre un pasado reciente («Espero que haya amado»).',
        forms: ['haya amado', 'hayas amado', 'haya amado', 'hayamos amado', 'hayáis amado', 'hayan amado'],
      },
      {
        name: 'Pretérito pluscuamperfecto',
        group: 'Compuesto',
        usage: 'Deseo o condición imposible en el pasado («Si hubiera / hubiese amado...»).',
        forms: [
          'hubiera / hubiese amado',
          'hubieras / hubieses amado',
          'hubiera / hubiese amado',
          'hubiéramos / hubiésemos amado',
          'hubierais / hubieseis amado',
          'hubieran / hubiesen amado',
        ],
      },
    ],
    imperativo: {
      tu: 'ama (tú)',
      usted: 'ame (usted)',
      nosotros: 'amemos (nosotros)',
      vosotros: 'amad (vosotros)',
      ustedes: 'amen (ustedes)',
    },
  },
  temer: {
    infinitive: 'temer',
    conjugationLabel: '2ª conjugación (-er)',
    nonPersonal: {
      infSimple: 'temer',
      infCompuesto: 'haber temido',
      gerSimple: 'temiendo',
      gerCompuesto: 'habiendo temido',
      participio: 'temido',
    },
    indicativo: [
      {
        name: 'Presente',
        group: 'Simple',
        usage: 'Acción actual o habitual («No temo a los exámenes»).',
        forms: ['temo', 'temes', 'teme', 'tememos', 'teméis', 'temen'],
      },
      {
        name: 'Pretérito imperfecto',
        group: 'Simple',
        usage: 'Acción pasada en curso o habitual («Antes temía la oscuridad»).',
        forms: ['temía', 'temías', 'temía', 'temíamos', 'temíais', 'temían'],
      },
      {
        name: 'Pretérito perfecto simple',
        group: 'Simple',
        usage: 'Acción pasada terminada («Ayer temí perder el tren»).',
        forms: ['temí', 'temiste', 'temió', 'temimos', 'temisteis', 'temieron'],
      },
      {
        name: 'Futuro simple (imperfecto)',
        group: 'Simple',
        usage: 'Acción futura («No temeré hablar en público»).',
        forms: ['temeré', 'temerás', 'temerá', 'temeremos', 'temeréis', 'temerán'],
      },
      {
        name: 'Condicional simple',
        group: 'Simple',
        usage: 'Posibilidad o hipótesis («Temería equivocarme sin repasar»).',
        forms: ['temería', 'temerías', 'temería', 'temeríamos', 'temeríais', 'temerían'],
      },
      {
        name: 'Pretérito perfecto compuesto',
        group: 'Compuesto',
        usage: 'Pasado reciente («Hoy he temido suspender»).',
        forms: ['he temido', 'has temido', 'ha temido', 'hemos temido', 'habéis temido', 'han temido'],
      },
      {
        name: 'Pretérito pluscuamperfecto',
        group: 'Compuesto',
        usage: 'Pasado anterior a otro pasado («Había temido lo peor»).',
        forms: ['había temido', 'habías temido', 'había temido', 'habíamos temido', 'habíais temido', 'habían temido'],
      },
      {
        name: 'Pretérito anterior',
        group: 'Compuesto',
        usage: 'Inmediatamente anterior a otro pasado (literario).',
        forms: ['hube temido', 'hubiste temido', 'hubo temido', 'hubimos temido', 'hubisteis temido', 'hubieron temido'],
      },
      {
        name: 'Futuro compuesto (perfecto)',
        group: 'Compuesto',
        usage: 'Acción futura acabada antes que otra.',
        forms: ['habré temido', 'habrás temido', 'habrá temido', 'habremos temido', 'habréis temido', 'habrán temido'],
      },
      {
        name: 'Condicional compuesto',
        group: 'Compuesto',
        usage: 'Hipótesis pasada no cumplida.',
        forms: ['habría temido', 'habrías temido', 'habría temido', 'habríamos temido', 'habríais temido', 'habrían temido'],
      },
    ],
    subjuntivo: [
      {
        name: 'Presente',
        group: 'Simple',
        usage: 'Deseo o duda («Ojalá no tema subir al escenario»).',
        forms: ['tema', 'temas', 'tema', 'temamos', 'temáis', 'teman'],
      },
      {
        name: 'Pretérito imperfecto',
        group: 'Simple',
        usage: 'Hipótesis o deseo («Aunque temiera / temiese...»).',
        forms: [
          'temiera / temiese',
          'temieras / temieses',
          'temiera / temiese',
          'temiéramos / temiésemos',
          'temierais / temieseis',
          'temieran / temiesen',
        ],
      },
      {
        name: 'Pretérito perfecto compuesto',
        group: 'Compuesto',
        usage: 'Duda en pasado cercano («Quizá haya temido hablar»).',
        forms: ['haya temido', 'hayas temido', 'haya temido', 'hayamos temido', 'hayáis temido', 'hayan temido'],
      },
      {
        name: 'Pretérito pluscuamperfecto',
        group: 'Compuesto',
        usage: 'Condición irreal pasada («Si hubiera / hubiese temido...»).',
        forms: [
          'hubiera / hubiese temido',
          'hubieras / hubieses temido',
          'hubiera / hubiese temido',
          'hubiéramos / hubiésemos temido',
          'hubierais / hubieseis temido',
          'hubieran / hubiesen temido',
        ],
      },
    ],
    imperativo: {
      tu: 'teme (tú)',
      usted: 'tema (usted)',
      nosotros: 'temamos (nosotros)',
      vosotros: 'temed (vosotros)',
      ustedes: 'teman (ustedes)',
    },
  },
  partir: {
    infinitive: 'partir',
    conjugationLabel: '3ª conjugación (-ir)',
    nonPersonal: {
      infSimple: 'partir',
      infCompuesto: 'haber partido',
      gerSimple: 'partiendo',
      gerCompuesto: 'habiendo partido',
      participio: 'partido',
    },
    indicativo: [
      {
        name: 'Presente',
        group: 'Simple',
        usage: 'Acción actual («Hoy parto hacia Valencia»).',
        forms: ['parto', 'partes', 'parte', 'partimos', 'partís', 'parten'],
      },
      {
        name: 'Pretérito imperfecto',
        group: 'Simple',
        usage: 'Acción pasada habitual («Siempre partíamos temprano»).',
        forms: ['partía', 'partías', 'partía', 'partíamos', 'partíais', 'partían'],
      },
      {
        name: 'Pretérito perfecto simple',
        group: 'Simple',
        usage: 'Acción pasada terminada («Ayer partimos a las seis»).',
        forms: ['partí', 'partiste', 'partió', 'partimos', 'partisteis', 'partieron'],
      },
      {
        name: 'Futuro simple (imperfecto)',
        group: 'Simple',
        usage: 'Acción futura («El tren partirá puntual»).',
        forms: ['partiré', 'partirás', 'partirá', 'partiremos', 'partiréis', 'partirán'],
      },
      {
        name: 'Condicional simple',
        group: 'Simple',
        usage: 'Hipótesis («Partiría ahora mismo de excursión»).',
        forms: ['partiría', 'partirías', 'partiría', 'partiríamos', 'partiríais', 'partirían'],
      },
      {
        name: 'Pretérito perfecto compuesto',
        group: 'Compuesto',
        usage: 'Pasado reciente («Ya han partido los autobuses»).',
        forms: ['he partido', 'has partido', 'ha partido', 'hemos partido', 'habéis partido', 'han partido'],
      },
      {
        name: 'Pretérito pluscuamperfecto',
        group: 'Compuesto',
        usage: 'Pasado anterior a otro pasado («El barco ya había partido»).',
        forms: ['había partido', 'habías partido', 'había partido', 'habíamos partido', 'habíais partido', 'habían partido'],
      },
      {
        name: 'Pretérito anterior',
        group: 'Compuesto',
        usage: 'Inmediatamente anterior (uso literario).',
        forms: ['hube partido', 'hubiste partido', 'hubo partido', 'hubimos partido', 'hubisteis partido', 'hubieron partido'],
      },
      {
        name: 'Futuro compuesto (perfecto)',
        group: 'Compuesto',
        usage: 'Acción futura acabada antes de otro momento.',
        forms: ['habré partido', 'habrás partido', 'habrá partido', 'habremos partido', 'habréis partido', 'habrán partido'],
      },
      {
        name: 'Condicional compuesto',
        group: 'Compuesto',
        usage: 'Hipótesis pasada no cumplida.',
        forms: ['habría partido', 'habrías partido', 'habría partido', 'habríamos partido', 'habríais partido', 'habrían partido'],
      },
    ],
    subjuntivo: [
      {
        name: 'Presente',
        group: 'Simple',
        usage: 'Deseo o duda («Ojalá partamos sin retraso»).',
        forms: ['parta', 'partas', 'parta', 'partamos', 'partáis', 'partan'],
      },
      {
        name: 'Pretérito imperfecto',
        group: 'Simple',
        usage: 'Condición o deseo («Si partiera / partiese antes...»).',
        forms: [
          'partiera / partiese',
          'partieras / partieses',
          'partiera / partiese',
          'partiéramos / partiésemos',
          'partierais / partieseis',
          'partieran / partiesen',
        ],
      },
      {
        name: 'Pretérito perfecto compuesto',
        group: 'Compuesto',
        usage: 'Duda en pasado cercano («Espero que hayan partido bien»).',
        forms: ['haya partido', 'hayas partido', 'haya partido', 'hayamos partido', 'hayáis partido', 'hayan partido'],
      },
      {
        name: 'Pretérito pluscuamperfecto',
        group: 'Compuesto',
        usage: 'Condición irreal pasada («Si hubiéramos / hubiésemos partido...»).',
        forms: [
          'hubiera / hubiese partido',
          'hubieras / hubieses partido',
          'hubiera / hubiese partido',
          'hubiéramos / hubiésemos partido',
          'hubierais / hubieseis partido',
          'hubieran / hubiesen partido',
        ],
      },
    ],
    imperativo: {
      tu: 'parte (tú)',
      usted: 'parta (usted)',
      nosotros: 'partamos (nosotros)',
      vosotros: 'partid (vosotros)',
      ustedes: 'partan (ustedes)',
    },
  },
};

export const IRREGULAR_VERBS_TABLE = [
  { verb: 'ser', present: 'soy, eres, es', pastSimple: 'fui, fuiste, fue, fuimos', future: 'seré', participle: 'sido', note: 'Cambia de raíz por completo (irregular total).' },
  { verb: 'estar', present: 'estoy, estás, está', pastSimple: 'estuve, estuviste, estuvo', future: 'estaré', participle: 'estado', note: 'Raíz estuv- en pretérito perfecto simple.' },
  { verb: 'ir', present: 'voy, vas, va', pastSimple: 'fui, fuiste, fue, fuimos', future: 'iré', participle: 'ido', note: '¡Trampa! Comparte pretérito perfecto simple con SER.' },
  { verb: 'haber', present: 'he, has, ha, hemos, han', pastSimple: 'hube, hubiste, hubo', future: 'habré', participle: 'habido', note: 'Auxiliar obligatorio de los tiempos compuestos.' },
  { verb: 'tener', present: 'tengo, tienes, tiene', pastSimple: 'tuve, tuviste, tuvo', future: 'tendré', participle: 'tenido', note: 'Diptonga e→ie y cambia a tuv- / tendr-.' },
  { verb: 'decir', present: 'digo, dices, dice', pastSimple: 'dije, dijiste, dijo', future: 'diré', participle: 'dicho', note: 'Participio irregular: dicho.' },
  { verb: 'poder', present: 'puedo, puedes, puede', pastSimple: 'pude, pudiste, pudo', future: 'podré', participle: 'podido', note: 'Diptonga o→ue y cambia a pud- / podr-.' },
  { verb: 'hacer', present: 'hago, haces, hace', pastSimple: 'hice, hiciste, hizo', future: 'haré', participle: 'hecho', note: 'Participio irregular: hecho.' },
  { verb: 'ver', present: 'veo, ves, ve', pastSimple: 'vi, viste, vio', future: 'veré', participle: 'visto', note: 'Participio irregular: visto (¡fui y vi sin tilde!).' },
  { verb: 'saber', present: 'sé, sabes, sabe', pastSimple: 'supe, supiste, supo', future: 'sabré', participle: 'sabido', note: '«Sé» lleva tilde diacrítica.' },
];

export const UNIT2_GUIDED_VERBS: GuidedVerbExample[] = [
  {
    id: 'gv-recuperamos',
    verbForm: 'recuperamos',
    context: 'Hoy recuperamos el balón / Ayer recuperamos el balón',
    template: {
      infinitivo: 'recuperar',
      conjugacion: '1ª (-ar)',
      persona: '1ª',
      numero: 'Plural',
      tiempo: 'Presente o Pretérito perfecto simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    steps: [
      'Infinitivo: recuperar → acaba en -ar, así que es de la 1ª conjugación.',
      '¿Quién realiza la acción? Nosotros/as → 1ª persona del plural.',
      '¡Atención a la trampa de examen! En la 1ª conjugación (-ar) y 3ª (-ir), la forma de nosotros coincide en Presente («Hoy recuperamos») y en Pretérito perfecto simple («Ayer recuperamos»).',
      'Expresa un hecho real → Modo Indicativo, Forma personal (tiene persona y número) y Voz activa (el sujeto hace la acción).',
    ],
    trapWarning: '¡TRAMPA DE EXAMEN! Si no hay contexto, indica siempre las dos posibilidades: Presente o Pretérito perfecto simple de Indicativo.',
  },
  {
    id: 'gv-recibiste',
    verbForm: 'recibiste',
    template: {
      infinitivo: 'recibir',
      conjugacion: '3ª (-ir)',
      persona: '2ª',
      numero: 'Singular',
      tiempo: 'Pretérito perfecto simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    steps: [
      'Infinitivo: recibir → termina en -ir (3ª conjugación).',
      '¿Quién? Tú → 2ª persona del singular.',
      'La terminación -iste es exclusiva del Pretérito perfecto simple (acción acabada en el pasado). ¡Nunca lleva -s al final (*recibistes* es incorrecto!).',
      'Modo Indicativo, Forma personal, Voz activa.',
    ],
  },
  {
    id: 'gv-habia-estudiado',
    verbForm: 'había estudiado',
    template: {
      infinitivo: 'estudiar',
      conjugacion: '1ª (-ar)',
      persona: '1ª o 3ª',
      numero: 'Singular',
      tiempo: 'Pretérito pluscuamperfecto',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    steps: [
      'Lleva dos palabras (HABER + participio): es un tiempo COMPUESTO del verbo estudiar (1ª conjugación).',
      '«había» corresponde a yo (1ª singular) o él/ella (3ª singular).',
      'Auxiliar en imperfecto (había) + participio = Pretérito pluscuamperfecto de Indicativo.',
      'Como lleva HABER (no SER), sigue siendo Voz activa.',
    ],
  },
  {
    id: 'gv-han-recogido',
    verbForm: 'han recogido',
    template: {
      infinitivo: 'recoger',
      conjugacion: '2ª (-er)',
      persona: '3ª',
      numero: 'Plural',
      tiempo: 'Pretérito perfecto compuesto',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    steps: [
      'Verbo principal: recoger → acaba en -er (2ª conjugación).',
      '«han» = ellos/ellas → 3ª persona del plural.',
      'Auxiliar HABER en presente (han) + participio (recogido) = Pretérito perfecto compuesto de Indicativo.',
      'Forma personal y Voz activa.',
    ],
  },
  {
    id: 'gv-haber-visto',
    verbForm: 'haber visto',
    template: {
      infinitivo: 'ver',
      conjugacion: '2ª (-er)',
      persona: 'No tiene',
      numero: 'No tiene',
      tiempo: 'Infinitivo compuesto',
      modo: 'Forma no personal',
      forma: 'No personal',
      voz: 'Activa',
    },
    steps: [
      '«visto» es el participio irregular del verbo ver (2ª conjugación, -er).',
      'Está formado por el infinitivo «haber» + participio «visto» → Infinitivo compuesto.',
      'Al ser forma no personal, NO tiene persona, NO tiene número y NO tiene modo (indicativo/subjuntivo).',
      'Voz activa (si fuera pasiva sería «haber sido visto»).',
    ],
  },
  {
    id: 'gv-fuimos',
    verbForm: 'fuimos',
    context: 'Fuimos amigos (ser) / Fuimos al cine (ir)',
    template: {
      infinitivo: 'ser o ir',
      conjugacion: '2ª (-er) o 3ª (-ir)',
      persona: '1ª',
      numero: 'Plural',
      tiempo: 'Pretérito perfecto simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    steps: [
      '¡Atención! Los verbos irregulares SER (2ª conj.) e IR (3ª conj.) comparten exactamente el mismo Pretérito perfecto simple.',
      '¿Quién? Nosotros/as → 1ª persona del plural.',
      'Modo Indicativo, Forma personal, Voz activa.',
    ],
    trapWarning: '¡TRAMPA CLÁSICA! Si te dan «fuimos» sin oración, aclara que puede proceder de SER (2ª) o de IR (3ª).',
  },
  {
    id: 'gv-recogere',
    verbForm: 'recogeré',
    template: {
      infinitivo: 'recoger',
      conjugacion: '2ª (-er)',
      persona: '1ª',
      numero: 'Singular',
      tiempo: 'Futuro simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    steps: [
      'Infinitivo: recoger → 2ª conjugación (-er).',
      '¿Quién? Yo → 1ª persona del singular.',
      'Expresa una acción futura simple → Futuro simple (o imperfecto) de Indicativo.',
      'Forma personal y Voz activa.',
    ],
  },
  {
    id: 'gv-habiendo-cocinado',
    verbForm: 'habiendo cocinado',
    template: {
      infinitivo: 'cocinar',
      conjugacion: '1ª (-ar)',
      persona: 'No tiene',
      numero: 'No tiene',
      tiempo: 'Gerundio compuesto',
      modo: 'Forma no personal',
      forma: 'No personal',
      voz: 'Activa',
    },
    steps: [
      'Verbo principal: cocinar → 1ª conjugación (-ar).',
      '«habiendo» (gerundio de haber) + participio «cocinado» = Gerundio compuesto.',
      'Como es forma no personal, no tiene persona, número ni modo. Voz activa.',
    ],
  },
  {
    id: 'gv-habia-escuchado',
    verbForm: 'había escuchado',
    template: {
      infinitivo: 'escuchar',
      conjugacion: '1ª (-ar)',
      persona: '1ª o 3ª',
      numero: 'Singular',
      tiempo: 'Pretérito pluscuamperfecto',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    steps: [
      'Verbo principal: escuchar → 1ª conjugación (-ar).',
      '«había» sirve para yo (1ª singular) y él/ella (3ª singular).',
      'HABER en pretérito imperfecto + participio = Pretérito pluscuamperfecto de Indicativo.',
      'Forma personal y Voz activa.',
    ],
  },
  {
    id: 'gv-caminando',
    verbForm: 'caminando',
    template: {
      infinitivo: 'caminar',
      conjugacion: '1ª (-ar)',
      persona: 'No tiene',
      numero: 'No tiene',
      tiempo: 'Gerundio simple',
      modo: 'Forma no personal',
      forma: 'No personal',
      voz: 'Activa',
    },
    steps: [
      'Verbo principal: caminar → 1ª conjugación (-ar).',
      'Terminación -ando → Gerundio simple.',
      'No tiene persona, número ni modo (es forma no personal). Voz activa.',
    ],
  },
];

export const VERB_TIME_OPTIONS = [
  'Presente',
  'Pretérito imperfecto',
  'Pretérito perfecto simple',
  'Futuro simple',
  'Condicional simple',
  'Pretérito perfecto compuesto',
  'Pretérito pluscuamperfecto',
  'Pretérito anterior',
  'Futuro compuesto',
  'Condicional compuesto',
  'Imperativo',
  'Infinitivo simple',
  'Infinitivo compuesto',
  'Gerundio simple',
  'Gerundio compuesto',
  'Participio',
];

export const UNIT2_PRACTICE: VerbExerciseItem[] = [
  {
    id: 'u2-p1',
    verbForm: 'recuperamos',
    contextSentence: 'En el partido de ayer recuperamos tres balones (o: cada tarde recuperamos energía).',
    expected: {
      infinitivo: 'recuperar',
      conjugacion: '1ª (-ar)',
      persona: '1ª',
      numero: 'Plural',
      tiempo: 'Presente',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    alternatives: {
      tiempo: ['Pretérito perfecto simple'],
    },
    explanation:
      '«recuperamos» pertenece a recuperar (1ª conj., 1ª persona plural, Indicativo, Personal, Activa). ¡OJO! Tanto «Presente» como «Pretérito perfecto simple» son respuestas válidas porque comparten forma en -ar.',
    examNote: 'Trampa clásica de examen: el contexto decide si es Presente («hoy») o Pretérito perfecto simple («ayer»).',
  },
  {
    id: 'u2-p2',
    verbForm: 'recibiste',
    contextSentence: 'Tú recibiste una medalla en la competición.',
    expected: {
      infinitivo: 'recibir',
      conjugacion: '3ª (-ir)',
      persona: '2ª',
      numero: 'Singular',
      tiempo: 'Pretérito perfecto simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    explanation:
      'Viene de recibir (3ª conj., -ir). La terminación -iste marca 2ª persona singular del Pretérito perfecto simple de Indicativo, forma personal, voz activa.',
  },
  {
    id: 'u2-p3',
    verbForm: 'había estudiado',
    contextSentence: 'Lucía ya había estudiado toda la unidad antes de cenar.',
    expected: {
      infinitivo: 'estudiar',
      conjugacion: '1ª (-ar)',
      persona: '3ª',
      numero: 'Singular',
      tiempo: 'Pretérito pluscuamperfecto',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    alternatives: {
      persona: ['1ª'],
    },
    explanation:
      'Estudiar (1ª conj.). En la oración es 3ª persona singular (Lucía), aunque aislada también puede ser 1ª (yo). Auxiliar «había» + participio = Pretérito pluscuamperfecto de Indicativo, voz activa.',
  },
  {
    id: 'u2-p4',
    verbForm: 'han recogido',
    contextSentence: 'Los alumnos han recogido todas las sillas.',
    expected: {
      infinitivo: 'recoger',
      conjugacion: '2ª (-er)',
      persona: '3ª',
      numero: 'Plural',
      tiempo: 'Pretérito perfecto compuesto',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    explanation:
      'Recoger (2ª conj., -er). «han» (3ª plural) + participio = Pretérito perfecto compuesto de Indicativo. Recuerda: con HABER es tiempo compuesto activo, nunca pasivo.',
  },
  {
    id: 'u2-p5',
    verbForm: 'haber visto',
    contextSentence: 'Me alegro de haber visto esa exposición.',
    expected: {
      infinitivo: 'ver',
      conjugacion: '2ª (-er)',
      persona: 'No tiene',
      numero: 'No tiene',
      tiempo: 'Infinitivo compuesto',
      modo: 'Forma no personal',
      forma: 'No personal',
      voz: 'Activa',
    },
    explanation:
      '«visto» es el participio irregular de ver (2ª conj.). «haber + participio» forma el Infinitivo compuesto: forma NO personal (sin persona, número ni modo), voz activa.',
  },
  {
    id: 'u2-p6',
    verbForm: 'fuimos',
    contextSentence: 'El sábado fuimos al planetario.',
    expected: {
      infinitivo: 'ir',
      conjugacion: '3ª (-ir)',
      persona: '1ª',
      numero: 'Plural',
      tiempo: 'Pretérito perfecto simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    alternatives: {
      infinitivo: ['ser'],
      conjugacion: ['2ª (-er)'],
    },
    explanation:
      'En esta oración «fuimos» significa desplazarse → verbo IR (3ª conj.). Aislada también puede ser de SER (2ª conj.). En ambos casos es 1ª persona plural, Pretérito perfecto simple de Indicativo.',
    examNote: '¡Ser e ir son idénticos en Pretérito perfecto simple!',
  },
  {
    id: 'u2-p7',
    verbForm: 'habiendo cocinado',
    contextSentence: 'Habiendo cocinado la pasta, pusimos la mesa.',
    expected: {
      infinitivo: 'cocinar',
      conjugacion: '1ª (-ar)',
      persona: 'No tiene',
      numero: 'No tiene',
      tiempo: 'Gerundio compuesto',
      modo: 'Forma no personal',
      forma: 'No personal',
      voz: 'Activa',
    },
    explanation:
      'Cocinar (1ª conj.). «habiendo» + participio = Gerundio compuesto. Es forma no personal (no tiene persona, número ni modo), voz activa.',
  },
  {
    id: 'u2-p8',
    verbForm: 'fueron construidos',
    contextSentence: 'Estos puentes fueron construidos en el siglo XIX.',
    expected: {
      infinitivo: 'construir',
      conjugacion: '3ª (-ir)',
      persona: '3ª',
      numero: 'Plural',
      tiempo: 'Pretérito perfecto simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Pasiva',
    },
    explanation:
      'Construir (3ª conj.). Lleva el verbo SER en Pretérito perfecto simple («fueron») + participio concordado («construidos») → ¡Voz PASIVA!',
  },
  {
    id: 'u2-p9',
    verbForm: 'estudiemos',
    contextSentence: 'Ojalá estudiemos juntos esta tarde.',
    expected: {
      infinitivo: 'estudiar',
      conjugacion: '1ª (-ar)',
      persona: '1ª',
      numero: 'Plural',
      tiempo: 'Presente',
      modo: 'Subjuntivo',
      forma: 'Personal',
      voz: 'Activa',
    },
    explanation:
      'Va con «Ojalá» (deseo) y cambia la vocal temática -a por -e (estudiemos) → 1ª persona plural del Presente de Subjuntivo, voz activa.',
  },
  {
    id: 'u2-p10',
    verbForm: 'recogeré',
    contextSentence: 'Mañana recogeré mis libros de la biblioteca.',
    expected: {
      infinitivo: 'recoger',
      conjugacion: '2ª (-er)',
      persona: '1ª',
      numero: 'Singular',
      tiempo: 'Futuro simple',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    explanation:
      'Recoger (2ª conj., -er). «Yo recogeré» expresa una acción futura segura → 1ª persona singular del Futuro simple de Indicativo, forma personal, voz activa.',
  },
  {
    id: 'u2-p11',
    verbForm: 'caminando',
    contextSentence: 'Fuimos caminando hasta el parque con música.',
    expected: {
      infinitivo: 'caminar',
      conjugacion: '1ª (-ar)',
      persona: 'No tiene',
      numero: 'No tiene',
      tiempo: 'Gerundio simple',
      modo: 'Forma no personal',
      forma: 'No personal',
      voz: 'Activa',
    },
    explanation:
      'Caminar (1ª conj.). La terminación -ando señala el Gerundio simple: es forma no personal (sin persona, número ni modo), voz activa.',
  },
  {
    id: 'u2-p12',
    verbForm: 'escuchad',
    contextSentence: '¡Escuchad esta canción nueva!',
    expected: {
      infinitivo: 'escuchar',
      conjugacion: '1ª (-ar)',
      persona: '2ª',
      numero: 'Plural',
      tiempo: 'Imperativo',
      modo: 'Imperativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    explanation:
      'Escuchar (1ª conj.). Orden afirmativa dirigida a vosotros (siempre terminada en -d) → 2ª persona plural del Modo Imperativo, voz activa.',
  },
];

export const UNIT2_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'u2-t1',
    title: 'La trampa de «recuperamos / compramos / partimos»',
    wrongExample: 'Poner solo «Presente» sin mirar la frase «Ayer recuperamos el cuaderno».',
    rightExample: 'Con «hoy» es Presente de Indicativo; con «ayer» es Pretérito perfecto simple de Indicativo. Si aparece sola, menciona los dos.',
    explanation: 'En la 1ª conjugación (-amos) y la 3ª (-imos), la 1ª persona del plural es idéntica en presente y en pretérito perfecto simple.',
    trick: 'Prueba a sustituir por «yo»: si en la frase dirías «hoy recupero» es Presente; si dirías «ayer recuperé» es Pretérito perfecto simple.',
  },
  {
    id: 'u2-t2',
    title: 'Añadir una -s a la 2ª persona del pretérito perfecto simple',
    wrongExample: 'Escribir *recibistes*, *vinistes* o *fuistes*.',
    rightExample: 'Siempre SIN -s final: recibiste, viniste, fuiste, compraste.',
    explanation: 'La 2ª persona singular del pretérito perfecto simple es la única forma de «tú» que nunca termina en -s.',
    trick: 'Recuerda: tú amaste, tú temiste, tú partiste → acaba en -TE.',
  },
  {
    id: 'u2-t3',
    title: 'Confundir tiempo compuesto (HABER) con voz pasiva (SER)',
    wrongExample: 'Decir que «han recogido» está en voz pasiva porque tiene dos palabras.',
    rightExample: '«han recogido» lleva HABER → tiempo compuesto en voz ACTIVA. «fueron recogidos» lleva SER → voz PASIVA.',
    explanation: 'Tanto los tiempos compuestos como la voz pasiva usan dos palabras, pero cambian de auxiliar.',
    trick: 'HABER + participio = Compuesto Activo. SER + participio = Voz Pasiva.',
  },
  {
    id: 'u2-t4',
    title: 'Poner persona o modo a las formas no personales',
    wrongExample: 'Decir que «caminando» o «haber visto» están en modo Indicativo y 3ª persona.',
    rightExample: 'Infinitivo, gerundio y participio son FORMAS NO PERSONALES: no tienen persona, número ni modo.',
    explanation: 'No puedes poner «yo caminando» o «tú haber visto» como verbo principal conjugado.',
    trick: 'Si acaba en -ar/-er/-ir, -ando/-iendo, o es «haber/habiendo + participio» → escribe «No tiene» en persona y número.',
  },
  {
    id: 'u2-t5',
    title: 'Confundir «fuimos» de SER con «fuimos» de IR',
    wrongExample: 'Analizar siempre «fuimos» como verbo ir sin leer la oración.',
    rightExample: '«Fuimos al museo» → infinitivo IR (3ª conj.). «Fuimos los ganadores» → infinitivo SER (2ª conj.).',
    explanation: 'Ambos verbos irregulares coinciden completamente en el pretérito perfecto simple.',
    trick: 'Pasa la frase a presente: si queda «vamos al museo» es IR; si queda «somos los ganadores» es SER.',
  },
  {
    id: 'u2-t6',
    title: 'Usar el infinitivo en lugar del imperativo plural',
    wrongExample: 'Decir *¡Callar todos!* o *¡Venir aquí!*',
    rightExample: 'El imperativo de vosotros acaba siempre en -D: ¡Callad todos! ¡Venid aquí! ¡Partid!',
    explanation: 'En español normativo, las órdenes directas a «vosotros» nunca se dan con infinitivo.',
    trick: 'Cambia la -r del infinitivo por una -d: escuchar → ¡escuchad!',
  },
];

export const UNIT2_MINITEST: QuizQuestion[] = [
  {
    id: 'u2-q1',
    unitId: 'u2',
    prompt: 'En «Ayer recuperamos la pelota del tejado», ¿qué tiempo verbal es «recuperamos»?',
    options: [
      'Presente de Indicativo',
      'Pretérito imperfecto de Indicativo',
      'Pretérito perfecto simple de Indicativo',
      'Pretérito perfecto compuesto de Indicativo',
    ],
    correctIndex: 2,
    explanation: 'El adverbio «Ayer» marca pasado terminado. Aunque «recuperamos» coincide con el presente, en este contexto es Pretérito perfecto simple.',
    trapTag: 'Trampa recuperamos',
  },
  {
    id: 'u2-q2',
    unitId: 'u2',
    prompt: '¿Qué tiempo y modo es «había escuchado»?',
    options: [
      'Pretérito perfecto compuesto de Indicativo',
      'Pretérito pluscuamperfecto de Indicativo',
      'Pretérito pluscuamperfecto de Subjuntivo',
      'Condicional compuesto de Indicativo',
    ],
    correctIndex: 1,
    explanation: 'Está formado por el imperfecto de indicativo de haber («había») + participio («escuchado») = Pretérito pluscuamperfecto de Indicativo.',
  },
  {
    id: 'u2-q3',
    unitId: 'u2',
    prompt: '¿Cuál es el análisis correcto de «haber visto»?',
    options: [
      'Ver, 2ª conj., Infinitivo compuesto, forma no personal, voz activa',
      'Ver, 3ª conj., Pretérito perfecto compuesto, Indicativo, voz pasiva',
      'Vistar, 1ª conj., Participio, forma no personal, voz activa',
      'Ver, 2ª conj., Gerundio compuesto, forma no personal, voz activa',
    ],
    correctIndex: 0,
    explanation: '«visto» es el participio irregular de «ver» (2ª conj.). «haber + participio» es el Infinitivo compuesto, forma no personal y voz activa.',
  },
  {
    id: 'u2-q4',
    unitId: 'u2',
    prompt: '¿Cuál de estas formas verbales está en VOZ PASIVA?',
    options: [
      'Han recogido los libros',
      'Habíamos estudiado la lección',
      'Fueron premiados por el jurado',
      'Habiendo cocinado la cena',
    ],
    correctIndex: 2,
    explanation: 'La voz pasiva se construye con el verbo SER conjugado («fueron») + participio («premiados»). Las demás llevan HABER (activas compuestas).',
    trapTag: 'Activa vs Pasiva',
  },
  {
    id: 'u2-q5',
    unitId: 'u2',
    prompt: '¿En qué modo verbal está «vengas» en «Ojalá vengas a mi cumpleaños»?',
    options: [
      'Modo Indicativo (Presente)',
      'Modo Subjuntivo (Presente)',
      'Modo Imperativo',
      'Forma no personal',
    ],
    correctIndex: 1,
    explanation: 'Expresa un deseo introducido por «Ojalá»: es 2ª persona singular del Presente de Subjuntivo del verbo venir.',
  },
  {
    id: 'u2-q6',
    unitId: 'u2',
    prompt: 'En «El año pasado fuimos campeones de ajedrez», ¿cuál es el infinitivo y conjugación de «fuimos»?',
    options: [
      'ir — 3ª conjugación',
      'ser — 2ª conjugación',
      'fui — 3ª conjugación',
      'estar — 1ª conjugación',
    ],
    correctIndex: 1,
    explanation: 'Si la pasamos a presente queda «somos campeones», así que procede del verbo SER (2ª conjugación, -er).',
    trapTag: 'Ser vs Ir',
  },
  {
    id: 'u2-q7',
    unitId: 'u2',
    prompt: '¿Qué forma verbal es «habiendo cocinado»?',
    options: [
      'Gerundio simple',
      'Infinitivo compuesto',
      'Gerundio compuesto',
      'Participio irregular',
    ],
    correctIndex: 2,
    explanation: 'El gerundio de haber («habiendo») + participio («cocinado») forma el Gerundio compuesto, forma no personal de cocinar (1ª conj.).',
  },
  {
    id: 'u2-q8',
    unitId: 'u2',
    prompt: '¿Cuál es el Imperativo correcto para «vosotros» del verbo «salir»?',
    options: ['¡Salir!', '¡Salid!', '¡Saléis!', '¡Salisteis!'],
    correctIndex: 1,
    explanation: 'El imperativo afirmativo de 2ª persona plural acaba siempre en -d: ¡amad!, ¡temed!, ¡partid!, ¡salid!.',
  },
];
