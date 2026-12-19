import type { SubjectLessonEnrichment } from '../types/subjects';

export const LESSONS_MATH_AND_SCIENCE: Record<string, SubjectLessonEnrichment> = {
  /* ==================== MATEMÁTICAS (5 LECCIONES COMPLETAS) ==================== */
  'mat-t1': {
    topicId: 'mat-t1',
    objectives: [
      'Dominar los números enteros (positivos, negativos y cero), el valor absoluto y el opuesto.',
      'Aplicar sin fallos la jerarquía de operaciones combinadas (paréntesis, potencias, productos y sumas).',
      'Descomponer números en factores primos para calcular el m.c.m. y el M.C.D. en problemas reales.',
    ],
    sections: [
      {
        heading: '1. ¿Qué son los números enteros (ℤ) y cómo se opera con signos?',
        paragraphs: [
          'En la vida real los números naturales (0, 1, 2, 3…) no bastan: si en Vitoria-Gasteiz hace 4 grados bajo cero escribimos −4 °C; si bajas al sótano 2 de un garaje es −2; si debes 15 € es −15. El conjunto de los números enteros se representa por ℤ y agrupa los enteros negativos, el 0 y los enteros positivos.',
          'En la recta numérica, un número siempre es mayor cuanto más a la derecha está. Por eso −2 > −9 (es más cálido estar a −2 °C que a −9 °C). El valor absoluto |−7| = 7 mide la distancia al cero, siempre sin signo. El opuesto de un número cambia su signo: Op(−6) = +6.',
          'Convierte la resta en una suma del opuesto. Al sumar, si tienen el mismo signo, se suman los valores y se deja ese signo (−5 − 3 = −8); si tienen distinto signo, se restan los valores absolutos y gana el signo del mayor en valor absoluto (−9 + 4 = −5). En cambio, al multiplicar o dividir sí rige la regla de los signos: signos iguales dan positivo (+) y signos distintos dan negativo (−).',
        ],
        callout: {
          label: 'Regla de oro de la jerarquía (PEMDAS)',
          text: '1º Paréntesis y corchetes (de dentro hacia fuera) → 2º Potencias y raíces → 3º Multiplicaciones y divisiones (de izquierda a derecha) → 4º Sumas y restas.',
        },
      },
      {
        heading: '2. Potencias, raíces cuadradas y divisibilidad (m.c.m. y M.C.D.)',
        paragraphs: [
          'Una potencia aⁿ significa multiplicar la base a por sí misma n veces (2⁴ = 2·2·2·2 = 16). Fíjate en el signo con bases negativas: (−2)⁴ = +16 (exponente par), pero −2⁴ = −16 (el signo menos está fuera de la potencia). Todo número distinto de cero elevado a 0 vale 1 (7⁰ = 1).',
          'Para trabajar la divisibilidad descomponemos los números en factores primos (2, 3, 5, 7, 11, 13…). Dos números tienen un Mínimo Común Múltiplo (m.c.m.), que sirve para saber cuándo vuelven a coincidir dos eventos periódicos (autobuses, alarmas, visitas), y un Máximo Común Divisor (M.C.D.), que sirve para repartir cantidades en lotes iguales lo más grandes posible sin que sobre nada.',
        ],
        callout: {
          label: 'Truco infalible para no confundir m.c.m. y M.C.D.',
          text: 'm.c.m. = factores comunes Y NO comunes al MAYOR exponente. M.C.D. = solo factores COMUNES al MENOR exponente.',
        },
      },
    ],
    referenceTable: {
      title: 'Regla de signos y criterios de divisibilidad clave',
      caption: 'Consulta esta tabla antes de simplificar o factorizar cualquier número.',
      headers: ['Concepto / Regla', 'Criterio o fórmula', 'Ejemplo resuelto'],
      rows: [
        ['Suma mismo signo', 'Se suman y se mantiene el signo', '−6 − 4 = −10 · +5 + 8 = +13'],
        ['Suma distinto signo', 'Se restan y manda el de mayor valor absoluto', '−12 + 5 = −7 · +9 − 4 = +5'],
        ['Producto / División', '(+)(+) = + · (−)(−) = + · (+)(−) = −', '(−4) · (−3) = +12 · (−18) : 3 = −6'],
        ['Divisible por 2', 'Acaba en 0 o cifra par (2, 4, 6, 8)', '134 acaba en 4 → divisible por 2'],
        ['Divisible por 3', 'La suma de sus cifras es múltiplo de 3', '147 → 1+4+7 = 12 (múltiplo de 3)'],
        ['Divisible por 5', 'Acaba en 0 o en 5', '85 y 210 son divisibles por 5'],
        ['Divisible por 11', 'La diferencia entre las sumas de cifras en posiciones alternas es múltiplo de 11, incluido 0', '121 → (1+1) − 2 = 0 → divisible'],
      ],
    },
    workedExample: {
      title: 'Operación combinada con enteros y problema de m.c.m.',
      problem: 'Calcula: −4 + 3 · (2 − 6)² : (−4) y además halla cuándo volverán a coincidir en Bilbao dos trenes que salen cada 12 min y cada 18 min.',
      steps: [
        {
          label: 'Paso 1: Resuelve el paréntesis interior',
          explanation: 'Calculamos primero 2 − 6 dentro del paréntesis.',
          result: '2 − 6 = −4 → queda −4 + 3 · (−4)² : (−4)',
        },
        {
          label: 'Paso 2: Calcula la potencia antes que el producto',
          explanation: 'Como el signo está dentro del paréntesis y el exponente es par, (−4)² = +16.',
          result: '−4 + 3 · 16 : (−4)',
        },
        {
          label: 'Paso 3: Multiplica y divide de izquierda a derecha, luego suma',
          explanation: '3 · 16 = 48; luego 48 : (−4) = −12; finalmente −4 + (−12) = −16.',
          result: 'Resultado de la operación: −16',
        },
        {
          label: 'Paso 4: Calcula el m.c.m.(12, 18)',
          explanation: 'Factorizamos: 12 = 2² · 3 y 18 = 2 · 3². Tomamos comunes y no comunes al mayor exponente: 2² · 3² = 4 · 9.',
          result: 'Coinciden cada 36 minutos.',
        },
      ],
      finalAnswer: 'Operación = −16 · Los dos trenes vuelven a coincidir cada 36 minutos.',
    },
    glossary: [
      { term: 'Valor absoluto |a|', definition: 'Distancia de un número al 0 en la recta numérica; siempre es positivo o cero.' },
      { term: 'Número primo', definition: 'Número natural mayor que 1 que solo es divisible por 1 y por sí mismo (2, 3, 5, 7, 11, 13…).' },
      { term: 'm.c.m.', definition: 'Menor múltiplo común distinto de cero de dos o más números; útil en coincidencias.' },
      { term: 'M.C.D.', definition: 'Mayor divisor común de dos o más números; útil para repartir en grupos máximos iguales.' },
    ],
    quickCheck: {
      question: '¿Cuál es el resultado correcto de 10 − 2 · (3 − 5)²?',
      options: ['32', '2', '18', '−6'],
      correctIndex: 1,
      explanation: 'Primero (3 − 5) = −2; luego (−2)² = 4; después 2 · 4 = 8; por último 10 − 8 = 2.',
    },
  },

  'mat-t2': {
    topicId: 'mat-t2',
    objectives: [
      'Comprender las fracciones equivalentes, hallar la fracción irreducible y operar (+, −, ·, :) con fracciones.',
      'Convertir con agilidad entre fracción, número decimal y porcentaje.',
      'Resolver problemas reales de proporcionalidad directa, regla de tres, descuentos y aumentos porcentuales.',
    ],
    sections: [
      {
        heading: '1. Fracciones equivalentes y las cuatro operaciones',
        paragraphs: [
          'Una fracción a/b indica que dividimos la unidad en b partes iguales (denominador) y tomamos a partes (numerador). Dos fracciones son equivalentes cuando representan la misma cantidad, y se comprueba multiplicando en cruz: a/b = c/d si y solo si a·d = b·c. Dividiendo numerador y denominador por su M.C.D. obtenemos la fracción irreducible.',
          'Para sumar o restar fracciones con distinto denominador es obligatorio reducirlas primero a común denominador usando el m.c.m. de los denominadores. NUNCA se suman denominadores directamente. En cambio, para multiplicar fracciones se multiplica en línea (numerador por numerador y denominador por denominador) y para dividir se multiplica en cruz (o se invierte la segunda fracción).',
        ],
        callout: {
          label: 'Error prohibido en exámenes',
          text: '1/2 + 1/3 NO es 2/5. Con m.c.m.(2, 3) = 6: 3/6 + 2/6 = 5/6.',
        },
      },
      {
        heading: '2. Proporcionalidad directa, descuentos y aumentos porcentuales',
        paragraphs: [
          'Dos magnitudes son directamente proporcionales cuando al multiplicar una por un número (doble, triple…), la otra también se multiplica por el mismo número (por ejemplo, kilos de manzanas y precio). Para resolver problemas usamos el método de reducción a la unidad o la regla de tres directa.',
          'Un porcentaje p% es simplemente una fracción de denominador 100 (p/100). Para calcular el 20% de 60 €, multiplicamos 60 · 0,20 = 12 €. Si un artículo tiene un descuento del 20%, pagamos el 80% (multiplicamos directamente por 0,80). Si sube un 21% de IVA, pagamos el 121% (multiplicamos por 1,21).',
        ],
        callout: {
          label: 'Atajo profesional de porcentajes',
          text: 'Descuento del d% → multiplica por (1 − d/100). Aumento del a% → multiplica por (1 + a/100).',
        },
      },
    ],
    referenceTable: {
      title: 'Equivalencias rápidas entre fracción, decimal y porcentaje',
      headers: ['Fracción irreducible', 'Número decimal', 'Porcentaje', 'Cálculo mental rápido'],
      rows: [
        ['1/2', '0,5', '50%', 'La mitad (dividir entre 2)'],
        ['1/4', '0,25', '25%', 'La cuarta parte (mitad de la mitad)'],
        ['3/4', '0,75', '75%', 'Tres cuartas partes'],
        ['1/5', '0,2', '20%', 'Dividir entre 5'],
        ['1/10', '0,1', '10%', 'Correr la coma 1 lugar a la izquierda'],
        ['1/3', '0,333…', '33,3%', 'Dividir entre 3 (decimal periódico puro)'],
      ],
    },
    workedExample: {
      title: 'Problema de rebajas en tienda con fracción y porcentaje',
      problem: 'Una mochila cuesta 45 €. Hoy tiene un 20% de descuento y además ya has ahorrado 2/3 del precio rebajado. ¿Cuánto dinero te falta?',
      steps: [
        {
          label: 'Paso 1: Calcula el precio rebajado (20% de descuento)',
          explanation: 'Si quitan el 20%, pagas el 80%: 45 · 0,80 = 36 € (o 20% de 45 = 9 €, y 45 − 9 = 36 €).',
          result: 'Precio rebajado = 36 €',
        },
        {
          label: 'Paso 2: Calcula cuánto son 2/3 de 36 €',
          explanation: 'Dividimos 36 entre 3 (= 12 €) y multiplicamos por 2 (= 24 €).',
          result: 'Dinero ahorrado = 24 €',
        },
        {
          label: 'Paso 3: Resta para saber cuánto falta',
          explanation: 'Restamos lo ahorrado al precio rebajado (o calculamos el 1/3 restante: 36 : 3 = 12 €).',
          result: '36 − 24 = 12 €',
        },
      ],
      finalAnswer: 'Te faltan exactamente 12 € para comprar la mochila.',
    },
    glossary: [
      { term: 'Fracción irreducible', definition: 'Fracción que no se puede simplificar más porque numerador y denominador tienen M.C.D. = 1.' },
      { term: 'Decimal periódico', definition: 'Decimal con infinitas cifras que se repiten (puro como 0,333… o mixto como 0,1666…).' },
      { term: 'Proporcionalidad directa', definition: 'Relación entre magnitudes donde el cociente entre valores correspondientes es constante.' },
      { term: 'Porcentaje (%)', definition: 'Razón de denominador 100 que expresa cuántas partes de cada 100 cumplen una condición.' },
    ],
    quickCheck: {
      question: 'Unas zapatillas de 80 € tienen un 25% de descuento. ¿Cuánto cuestan ahora?',
      options: ['55 €', '60 €', '65 €', '20 €'],
      correctIndex: 1,
      explanation: 'El 25% es la cuarta parte: 80 : 4 = 20 € de rebaja. 80 − 20 = 60 €.',
    },
  },

  'mat-t3': {
    topicId: 'mat-t3',
    objectives: [
      'Traducir frases cotidianas al lenguaje algebraico usando letras (incógnitas).',
      'Identificar coeficiente, parte literal y grado de un monomio, y sumar solo monomios semejantes.',
      'Resolver ecuaciones de primer grado (incluso con paréntesis) y comprobar siempre la solución.',
    ],
    sections: [
      {
        heading: '1. Lenguaje algebraico y monomios',
        paragraphs: [
          'El álgebra nos permite expresar relaciones generales usando letras (x, y, n) que representan números desconocidos. Por ejemplo, «el doble de un número más 5» se escribe 2x + 5, y «el consecutivo de un número» es x + 1.',
          'Un monomio es el producto de un número (coeficiente) por una o varias letras con exponentes naturales (parte literal). En −5x³, el coeficiente es −5, la parte literal es x³ y el grado es 3. Solo podemos sumar o restar monomios semejantes (misma parte literal exacta): 4x² + 3x² = 7x², pero 4x² + 3x NO se puede juntar.',
        ],
        callout: {
          label: 'Regla de los monomios semejantes',
          text: 'Solo se suman peras con peras: 5x + 2x = 7x, pero 5x + 2x² se deja indicado porque x y x² tienen distinto exponente.',
        },
      },
      {
        heading: '2. Ecuaciones de primer grado: la balanza equilibrada',
        paragraphs: [
          'Una ecuación es una igualdad entre dos expresiones algebraicas que solo se cumple para un valor concreto de la incógnita x (la solución). Piénsala como una balanza: lo que hagas en el miembro izquierdo debes hacerlo igual en el derecho para mantener el equilibrio.',
          'El método ordenado en 4 pasos no falla nunca: (1) Quitar paréntesis aplicando la propiedad distributiva a·(b + c) = a·b + a·c; (2) Transponer términos: letras a un lado y números al otro cambiando el signo de lo que salta el «=»; (3) Reducir términos semejantes; (4) Despejar x pasando el coeficiente que multiplica a dividir (SIN cambiar su signo).',
        ],
        callout: {
          label: 'Comprobación exprés de sobresaliente',
          text: 'Sustituye tu resultado en la ecuación original. Si el lado izquierdo da el mismo número que el derecho, tienes el ejercicio 100% asegurado.',
        },
      },
    ],
    referenceTable: {
      title: 'Diccionario Español → Lenguaje Algebraico',
      headers: ['Expresión en castellano', 'Expresión algebraica', 'Ejemplo si x = 6'],
      rows: [
        ['Un número cualquiera', 'x', '6'],
        ['El doble / triple de un número', '2x · 3x', '12 · 18'],
        ['La mitad / tercera parte', 'x/2 · x/3', '3 · 2'],
        ['El siguiente (consecutivo) y el anterior', 'x + 1 · x − 1', '7 · 5'],
        ['El cuadrado de un número', 'x²', '36'],
        ['Dos números pares consecutivos', '2x y 2x + 2', '12 y 14'],
      ],
    },
    workedExample: {
      title: 'Ecuación de primer grado con paréntesis y comprobación',
      problem: 'Resuelve paso a paso: 3 · (x − 2) + 4 = x + 10',
      steps: [
        {
          label: 'Paso 1: Quita el paréntesis (propiedad distributiva)',
          explanation: 'Multiplicamos 3 por x y 3 por −2.',
          result: '3x − 6 + 4 = x + 10 → simplificamos: 3x − 2 = x + 10',
        },
        {
          label: 'Paso 2: Agrupa las x a la izquierda y los números a la derecha',
          explanation: 'La +x pasa restando (−x) y el −2 pasa sumando (+2).',
          result: '3x − x = 10 + 2 → 2x = 12',
        },
        {
          label: 'Paso 3: Despeja x dividiendo por su coeficiente',
          explanation: 'El 2 que multiplica a x pasa dividiendo al 12.',
          result: 'x = 12 / 2 = 6',
        },
        {
          label: 'Paso 4: Comprueba en el enunciado original',
          explanation: 'Izquierda: 3·(6 − 2) + 4 = 3·4 + 4 = 16. Derecha: 6 + 10 = 16. ¡Coinciden!',
          result: '16 = 16 ✓ Solución verificada',
        },
      ],
      finalAnswer: 'x = 6',
    },
    glossary: [
      { term: 'Incógnita', definition: 'Letra (normalmente x) que representa el valor desconocido que buscamos en una ecuación.' },
      { term: 'Monomio', definition: 'Expresión algebraica formada por el producto de un coeficiente numérico y una parte literal.' },
      { term: 'Propiedad distributiva', definition: 'Regla que permite eliminar paréntesis multiplicando el factor externo por cada sumando: a(b + c) = ab + ac.' },
      { term: 'Transposición de términos', definition: 'Pasar un término al otro miembro de la ecuación realizando la operación inversa.' },
    ],
    quickCheck: {
      question: '¿Cuál es la solución de la ecuación 5x − 7 = 2x + 8?',
      options: ['x = 3', 'x = 5', 'x = 1', 'x = 15'],
      correctIndex: 1,
      explanation: '5x − 2x = 8 + 7 → 3x = 15 → x = 15 / 3 = 5.',
    },
  },

  'mat-t4': {
    topicId: 'mat-t4',
    objectives: [
      'Clasificar ángulos y triángulos y aplicar la suma de ángulos interiores (180° en triángulos, 360° en cuadriláteros).',
      'Distinguir perímetro (contorno en cm o m) de área (superficie interior en cm² o m²) en todas las figuras planas.',
      'Aplicar el Teorema de Pitágoras para calcular lados desconocidos en triángulos rectángulos.',
    ],
    sections: [
      {
        heading: '1. Ángulos, polígonos y Teorema de Pitágoras',
        paragraphs: [
          'Dos ángulos son complementarios si suman 90° (un recto) y suplementarios si suman 180° (un llano). En CUALQUIER triángulo, los tres ángulos interiores suman siempre 180°. Por su parte, un polígono regular tiene todos sus lados y ángulos iguales.',
          'En un triángulo rectángulo (el que tiene un ángulo de 90°), el lado más largo enfrente del ángulo recto se llama hipotenusa (h) y los otros dos lados se llaman catetos (a y b). El Teorema de Pitágoras establece que el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos: h² = a² + b².',
        ],
        callout: {
          label: 'Cuidado al despejar un cateto',
          text: 'Para hallar la hipotenusa se SUMA (h = √(a² + b²)). Para hallar un cateto se RESTA a la hipotenusa (a = √(h² − b²)).',
        },
      },
      {
        heading: '2. Perímetros y áreas de las figuras planas',
        paragraphs: [
          'El perímetro (P) es la suma de las longitudes de todos los lados exteriores (como la valla alrededor de un jardín). Se expresa en unidades lineales (cm, m, km). El área (A) mide la superficie interior que cabe dentro de la figura (como el césped del jardín) y se expresa en unidades cuadradas (cm², m²).',
          'En la circunferencia y el círculo entra el número π ≈ 3,1416. La longitud de la circunferencia es L = 2 · π · r (o π · d) y el área del círculo es A = π · r². Recuerda que el radio (r) es siempre la mitad del diámetro (d).',
        ],
      },
    ],
    referenceTable: {
      title: 'Formulario completo de áreas y perímetros (1º ESO)',
      headers: ['Figura plana', 'Perímetro (contorno)', 'Área (superficie)'],
      rows: [
        ['Cuadrado (lado l)', 'P = 4 · l', 'A = l²'],
        ['Rectángulo (base b, altura h)', 'P = 2b + 2h', 'A = b · h'],
        ['Triángulo (base b, altura h)', 'P = a + b + c', 'A = (b · h) / 2'],
        ['Rombo (diagonales D, d; lado l)', 'P = 4 · l', 'A = (D · d) / 2'],
        ['Trapecio (bases B, b; altura h)', 'Suma de sus 4 lados', 'A = ((B + b) · h) / 2'],
        ['Polígono regular (apotema ap)', 'P = nº lados · lado', 'A = (P · ap) / 2'],
        ['Círculo (radio r)', 'L = 2 · π · r', 'A = π · r²'],
      ],
    },
    workedExample: {
      title: 'Cálculo de hipotenusa y área de un triángulo rectángulo',
      problem: 'Un jardín triangular rectángulo tiene catetos de 6 m y 8 m. Calcula cuántos metros de valla necesitas para rodearlo (perímetro) y cuántos m² de césped caben dentro (área).',
      steps: [
        {
          label: 'Paso 1: Halla la hipotenusa con Pitágoras',
          explanation: 'Aplicamos h² = 6² + 8² = 36 + 64 = 100.',
          result: 'h = √100 = 10 m',
        },
        {
          label: 'Paso 2: Calcula el perímetro sumando los 3 lados',
          explanation: 'Sumamos los dos catetos y la hipotenusa que acabamos de hallar.',
          result: 'P = 6 + 8 + 10 = 24 m de valla',
        },
        {
          label: 'Paso 3: Calcula el área del triángulo rectángulo',
          explanation: 'En un triángulo rectángulo, un cateto es la base y el otro la altura: A = (6 · 8) / 2.',
          result: 'A = 48 / 2 = 24 m² de césped',
        },
      ],
      finalAnswer: 'Perímetro = 24 m · Área = 24 m²',
    },
    glossary: [
      { term: 'Hipotenusa', definition: 'Lado más largo de un triángulo rectángulo, siempre opuesto al ángulo de 90°.' },
      { term: 'Apotema', definition: 'Segmento perpendicular que une el centro de un polígono regular con el punto medio de un lado.' },
      { term: 'Número Pi (π)', definition: 'Razón constante entre la longitud de cualquier circunferencia y su diámetro (≈ 3,1416).' },
      { term: 'Perímetro', definition: 'Suma de las longitudes de todos los lados que delimitan una figura plana.' },
    ],
    quickCheck: {
      question: '¿Cuál es el área de un triángulo de base 10 cm y altura 6 cm?',
      options: ['60 cm²', '30 cm²', '16 cm²', '20 cm²'],
      correctIndex: 1,
      explanation: 'A = (base · altura) / 2 = (10 · 6) / 2 = 30 cm².',
    },
  },

  'mat-t5': {
    topicId: 'mat-t5',
    objectives: [
      'Convertir unidades de longitud (×10), superficie (×100), volumen (×1000) y tiempo/ángulos (sistema sexagesimal ×60).',
      'Representar puntos (x, y) en el plano cartesiano e interpretar funciones lineales sencillas.',
      'Calcular medidas estadísticas (media, mediana, moda, rango) y probabilidades con la Regla de Laplace.',
    ],
    sections: [
      {
        heading: '1. Sentido de la medida: escaleras de unidades y sistema sexagesimal',
        paragraphs: [
          'En el Sistema Métrico Decimal, cada escalón que bajamos multiplicamos y cada escalón que subimos dividimos. El gran secreto está en el exponente: en longitud (m) cada escalón vale 10; en superficie (m²) cada escalón vale 10² = 100; y en volumen (m³) cada escalón vale 10³ = 1000. Además recuerda la equivalencia clave entre volumen y capacidad: 1 dm³ = 1 litro (L).',
          'El tiempo (horas, minutos, segundos) y los ángulos (grados °, minutos \', segundos \'\') usan el sistema sexagesimal (base 60): 1 h = 60 min = 3600 s. Por eso 1,5 horas NO es 1 h 50 min, sino 1 h 30 min (0,5 · 60 = 30).',
        ],
        callout: {
          label: 'Equivalencia que siempre cae',
          text: '1 m² = 100 dm² = 10.000 cm² · 1 dm³ = 1 L · 1 m³ = 1.000 L.',
        },
      },
      {
        heading: '2. Coordenadas, funciones, estadística y probabilidad (Laplace)',
        paragraphs: [
          'El plano cartesiano tiene dos ejes perpendiculares que se cortan en el origen (0, 0): el eje horizontal X (abscisas) y el eje vertical Y (ordenadas). Para leer un punto (x, y), primero nos movemos en horizontal (X) y después en vertical (Y). Una función relaciona cada valor de x con un único valor de y (por ejemplo, y = 2x + 1).',
          'En estadística resumimos datos con la media aritmética (suma de todos dividida por el total), la moda (valor que más se repite) y la mediana (valor central una vez ordenados de menor a mayor). En probabilidad, la Regla de Laplace calcula la probabilidad de un suceso equiprobable: P(A) = Casos favorables / Casos posibles, siempre entre 0 (imposible) y 1 (seguro).',
        ],
      },
    ],
    referenceTable: {
      title: 'Resumen de medida, estadística y probabilidad',
      headers: ['Bloque', 'Fórmula / Factor de cambio', 'Ejemplo'],
      rows: [
        ['Longitud (m)', '×10 al bajar · :10 al subir', '2,5 km = 2.500 m'],
        ['Superficie (m²)', '×100 al bajar · :100 al subir', '3 m² = 30.000 cm²'],
        ['Volumen (m³) y Litros', '×1.000 por escalón · 1 dm³ = 1 L', '0,5 m³ = 500 dm³ = 500 L'],
        ['Sistema sexagesimal', '×60 (h → min → s)', '2 h 15 min = 135 min'],
        ['Media aritmética', 'Suma de datos / nº de datos', 'De 6, 8 y 10 → (24)/3 = 8'],
        ['Mediana', 'Dato central (tras ordenar)', 'De 4, 7, 9 → Mediana = 7'],
        ['Probabilidad (Laplace)', 'P(A) = Favorables / Posibles', 'Sacar par en dado = 3/6 = 0,5 (50%)'],
      ],
    },
    workedExample: {
      title: 'Estadística de notas y probabilidad con la Regla de Laplace',
      problem: 'Tus 5 notas de examen han sido: 7, 9, 6, 9, 4. Calcula la media, la moda y la mediana. Después calcula la probabilidad de sacar un múltiplo de 3 al lanzar un dado de 6 caras.',
      steps: [
        {
          label: 'Paso 1: Ordena las notas de menor a mayor',
          explanation: 'Ordenar es obligatorio para encontrar la mediana sin equivocarse.',
          result: '4, 6, 7, 9, 9',
        },
        {
          label: 'Paso 2: Calcula media, moda y mediana',
          explanation: 'Media = (4+6+7+9+9)/5 = 35/5 = 7. Moda = 9 (se repite dos veces). Mediana = 7 (el valor justo en el centro).',
          result: 'Media = 7 · Moda = 9 · Mediana = 7',
        },
        {
          label: 'Paso 3: Aplica la Regla de Laplace al dado',
          explanation: 'Casos posibles = 6 (1, 2, 3, 4, 5, 6). Múltiplos de 3 = {3, 6} → 2 casos favorables.',
          result: 'P(múltiplo de 3) = 2/6 = 1/3 ≈ 0,333 (33,3%)',
        },
      ],
      finalAnswer: 'Media 7, Moda 9, Mediana 7 · Probabilidad = 2/6 = 1/3 (33,3%).',
    },
    glossary: [
      { term: 'Abscisa y ordenada', definition: 'Primera coordenada (eje horizontal X) y segunda coordenada (eje vertical Y) de un punto.' },
      { term: 'Mediana', definition: 'Valor que ocupa exactamente la posición central al ordenar los datos de menor a mayor.' },
      { term: 'Regla de Laplace', definition: 'P(A) = número de casos favorables dividido entre el número total de casos posibles.' },
      { term: 'Sistema sexagesimal', definition: 'Sistema de numeración en base 60 utilizado para medir el tiempo y los ángulos.' },
    ],
    quickCheck: {
      question: '¿Cuántos litros de agua caben en un depósito de 2 m³?',
      options: ['20 L', '200 L', '2.000 L', '20.000 L'],
      correctIndex: 2,
      explanation: 'Como 1 m³ = 1.000 dm³ y 1 dm³ = 1 L, en 2 m³ caben 2.000 litros.',
    },
  },

  /* ==================== SCIENCE CLIL (4 FULL LESSONS IN 100% ENGLISH) ==================== */
  'sci-t1': {
    topicId: 'sci-t1',
    objectives: [
      'Apply the 5 steps of the Scientific Method to design a valid fair test.',
      'Identify independent, dependent, and controlled variables in any lab experiment.',
      'Use International System (SI) units, scientific instruments, and lab safety rules accurately.',
    ],
    sections: [
      {
        heading: '1. The Scientific Method and Fair Testing',
        paragraphs: [
          'Science is not about guessing — it is a structured method to test ideas against real evidence. Every investigation starts with an observation and a clear question, followed by a testable hypothesis (an educated prediction such as "If water temperature increases, sugar will dissolve faster").',
          'To make an experiment a fair test, you must change ONLY ONE variable on purpose: the independent variable (what you change). You then measure the dependent variable (what you observe/measure) while keeping all controlled variables exactly the same so the results are trustworthy.',
        ],
        callout: {
          label: 'Variables Memory Hook',
          text: 'I change the Independent variable · I measure the Dependent variable · I keep Controlled variables Constant.',
        },
      },
      {
        heading: '2. SI Units and Laboratory Safety',
        paragraphs: [
          'Scientists across the globe use the International System of Units (SI) so data can be shared without confusion: mass is measured in kilograms (kg), length in metres (m), time in seconds (s), temperature in kelvin (K) or degrees Celsius (°C), and liquid volume in cubic metres (m³) or litres (L).',
          'In the school laboratory, safety always comes first: wear safety goggles when heating or mixing chemicals, tie back long hair, never eat or drink in the lab, read hazard pictograms (flammable, corrosive, toxic), and measure liquids at eye level from the bottom of the meniscus in a graduated cylinder.',
        ],
      },
    ],
    referenceTable: {
      title: 'SI Physical Quantities, Units & Measuring Instruments',
      headers: ['Quantity', 'SI Unit (Symbol)', 'Common Lab Unit', 'Measuring Instrument'],
      rows: [
        ['Length', 'metre (m)', 'cm, mm', 'Ruler / tape measure'],
        ['Mass', 'kilogram (kg)', 'gram (g)', 'Digital balance / scale'],
        ['Time', 'second (s)', 'minute (min)', 'Stopwatch'],
        ['Temperature', 'kelvin (K)', 'Celsius (°C)', 'Thermometer'],
        ['Liquid Volume', 'cubic metre (m³)', 'mL, cm³, L', 'Graduated cylinder / pipette'],
      ],
    },
    workedExample: {
      title: 'Designing a Fair Test for Dissolving Sugar',
      problem: 'A student wants to know if hot water dissolves a sugar cube faster than cold water. Identify all three types of variables and the conclusion.',
      steps: [
        {
          label: 'Step 1: Identify the Independent Variable',
          explanation: 'What is the one factor deliberately changed between the two beakers?',
          result: 'Water temperature (e.g., 20 °C vs. 60 °C)',
        },
        {
          label: 'Step 2: Identify the Dependent Variable',
          explanation: 'What do we measure with a stopwatch to find the answer?',
          result: 'Time (in seconds) until the sugar cube completely disappears',
        },
        {
          label: 'Step 3: Fix all Controlled Variables',
          explanation: 'Everything else must stay identical so the test is fair.',
          result: 'Same water volume (100 mL), same sugar mass (4 g), same stirring speed',
        },
      ],
      finalAnswer: 'Independent: temperature · Dependent: dissolving time · Controlled: volume, sugar mass, stirring.',
    },
    glossary: [
      { term: 'Hypothesis', definition: 'A testable prediction that explains what you expect to happen in an experiment.' },
      { term: 'Independent variable', definition: 'The single factor that the scientist intentionally changes in a fair test.' },
      { term: 'Meniscus', definition: 'The curved surface of a liquid inside a cylinder; always read from the bottom at eye level.' },
      { term: 'SI Units', definition: 'The International System of Units used worldwide for consistent scientific measurements.' },
    ],
    quickCheck: {
      question: 'In an experiment testing how light affects plant height, what is the dependent variable?',
      options: ['Amount of water given', 'Plant height measured in cm', 'Type of soil used', 'Size of the pot'],
      correctIndex: 1,
      explanation: 'The dependent variable is the outcome you measure (plant height in cm). Water, soil, and pot size are controlled variables.',
    },
  },

  'sci-t2': {
    topicId: 'sci-t2',
    objectives: [
      'Explain solids, liquids, and gases using Kinetic Particle Theory and identify every state change.',
      'Distinguish pure substances from homogeneous and heterogeneous mixtures and choose the right separation technique.',
      'Calculate density (D = m / V) and predict whether an object floats or sinks in water (1.0 g/cm³).',
    ],
    sections: [
      {
        heading: '1. Kinetic Particle Theory and State Changes',
        paragraphs: [
          'All matter has mass and occupies volume, and it is made of tiny moving particles. In a solid, particles are tightly packed in a fixed pattern and vibrate in place (fixed shape and volume). In a liquid, particles are still close together but can slide past one another (fixed volume, takes the container’s shape). In a gas, particles move rapidly far apart (neither fixed shape nor fixed volume; gases can be compressed).',
          'Heating a single state typically makes particles move faster. During a change of state, added energy can instead change how particles are arranged or held together: solid → liquid is melting, liquid → gas is vaporization (boiling or evaporation), and solid → gas directly is sublimation. Cooling removes energy: gas → liquid is condensation and liquid → solid is freezing.',
        ],
        callout: {
          label: 'Temperature During a State Change',
          text: 'At normal air pressure, pure ice melts near 0 °C and pure water boils near 100 °C. While both states are present at equilibrium, adding energy changes the state without raising the temperature. Lower surrounding pressure lowers the boiling point.',
        },
      },
      {
        heading: '2. Pure Substances, Mixtures, Separation & Density',
        paragraphs: [
          'A pure substance contains only one type of particle (such as distilled water or pure gold). A mixture combines two or more substances physically: homogeneous mixtures (solutions like saltwater or air) look uniform throughout, whereas heterogeneous mixtures (like sand in water or granite) show visible parts.',
          'Density (D = m / V) measures how tightly mass is packed into a volume. Use about 1.0 g/cm³ for liquid water. Compare an object’s average density with the surrounding liquid’s density. A lower average density predicts floating, and a higher one predicts sinking in the simple buoyancy model.',
        ],
      },
      {
        heading: '3. Read a heating curve like a scientist',
        paragraphs: [
          'Read the labels on both axes before interpreting a line. If time is horizontal and temperature is vertical, a flat line means constant temperature, not that time or energy transfer has stopped. If the heater is still running and both ice and liquid water are present, that combination points to melting.',
          'A single reading can mislead. A thermometer showing 0 °C does not by itself prove that ice is melting. Check what states are present, whether the sample is being heated or cooled, and whether the pressure is known. In the evidence lab, compare a sample that pauses at 0 °C with one that stays liquid and warms throughout.',
        ],
      },
      {
        heading: '4. Plan the order of separation',
        paragraphs: [
          'A filter can trap grains of sand, but dissolved salt goes through with the water. Start by naming the products you want. To keep clean samples of sand and salt, first filter the sand and let it dry, then evaporate the filtered water to collect salt. If the water itself is the product, collect and cool the vapour by distillation instead.',
          'When comparing two solid samples, a bigger mass does not mean greater density. If mass and volume both double, their ratio stays the same. For an irregular solid that can safely be submerged, its volume is the difference between the final and initial measuring-cylinder readings. Use the same units before comparing.',
        ],
      },
    ],
    referenceTable: {
      caption: 'Choose by both the property that differs and what you want to collect.',
      title: 'Mixture Separation Techniques & When to Use Them',
      headers: ['Technique', 'Type of Mixture', 'Property Used', 'Classic Example'],
      rows: [
        ['Filtration', 'Insoluble solid + liquid', 'Particle size (filter paper)', 'Sand + water'],
        ['Evaporation / Crystallization', 'Soluble solid + liquid', 'Solvent leaves; dissolved solid can form crystals', 'Recover salt from water'],
        ['Decantation', 'Two immiscible liquids', 'Different densities (separating funnel)', 'Oil + water'],
        ['Magnetism', 'Magnetic + non-magnetic solid', 'Magnetic attraction', 'Iron filings + sand'],
        ['Distillation', 'Two miscible liquids', 'Different boiling points', 'Alcohol (78 °C) + water (100 °C)'],
      ],
    },
    workedExample: {
      title: 'Calculating Density & Predicting Buoyancy',
      problem: 'A shiny metal cube has a mass of 54 g and a volume of 20 cm³. Calculate its density and predict whether it will float or sink in pure water.',
      steps: [
        {
          label: 'Step 1: Write the Density formula',
          explanation: 'Density equals mass divided by volume.',
          result: 'D = m / V',
        },
        {
          label: 'Step 2: Substitute the numbers with their units',
          explanation: 'm = 54 g and V = 20 cm³.',
          result: 'D = 54 g / 20 cm³ = 2.7 g/cm³',
        },
        {
          label: 'Step 3: Compare with water (1.0 g/cm³)',
          explanation: 'Since 2.7 g/cm³ is greater than 1.0 g/cm³, the cube is denser than water.',
          result: 'It will SINK.',
        },
      ],
      finalAnswer: 'Density = 2.7 g/cm³ → The cube sinks in water.',
    },
    glossary: [
      { term: 'Density', definition: 'Mass per unit volume (D = m / V); a characteristic property that helps identify pure materials.' },
      { term: 'Solution', definition: 'A homogeneous mixture made of a solute dissolved evenly in a solvent (e.g., salt in water).' },
      { term: 'Sublimation', definition: 'Direct state change from solid to gas without becoming liquid first (e.g., dry ice).' },
      { term: 'Condensation', definition: 'State change from gas to liquid when vapour cools down (e.g., mist on a cold mirror).' },
    ],
    quickCheck: {
      question: 'Which technique best separates dissolved table salt from seawater to recover solid salt?',
      options: ['Filtration', 'Magnetism', 'Evaporation / Crystallization', 'Decantation'],
      correctIndex: 2,
      explanation: 'Salt passes right through filter paper because it is dissolved; evaporating the water leaves solid salt crystals behind.',
    },
  },

  'sci-t3': {
    topicId: 'sci-t3',
    objectives: [
      'Distinguish contact and non-contact forces, calculate average speed (v = d / t), and separate mass (kg) from weight (N).',
      'Apply Newton’s basic ideas of inertia and balanced vs. unbalanced forces.',
      'Explain energy transformations, renewable vs. non-renewable sources, and the 3 heat transfer mechanisms.',
    ],
    sections: [
      {
        heading: '1. Forces, Motion, Mass vs. Weight & Newton’s Basics',
        paragraphs: [
          'A force (measured in Newtons, N) is a push or pull that can change an object’s speed, direction, or shape. Contact forces require touching (friction, tension, normal force), while non-contact forces act at a distance (gravity, magnetism, electrostatic force). When forces are balanced (net force = 0 N), an object stays still or keeps moving in a straight line at constant speed (inertia). A non-zero net force changes velocity: speed, direction, or both.',
          'Never confuse mass and weight! Mass (kg) is the amount of matter inside you and stays the same everywhere in the Universe. Weight (N) is the gravitational pull on your mass: W = m · g (on Earth g ≈ 9.8 N/kg, on the Moon g ≈ 1.6 N/kg). Average speed is calculated with v = d / t.',
        ],
        callout: {
          label: 'Speed & Weight Formulas',
          text: 'v = d / t (m/s or km/h) · Weight W = m · g (Newtons, N).',
        },
      },
      {
        heading: '2. Energy Conservation and Heat Transfer',
        paragraphs: [
          'The Law of Conservation of Energy states that energy is never created or destroyed — it only transforms from one form to another (kinetic, potential, thermal, chemical, electrical, light). Renewable sources (solar, wind, hydro, geothermal) replenish naturally, whereas fossil fuels (coal, oil, natural gas) are non-renewable and release CO₂.',
          'Net heat transfer is from hotter to colder regions. Conduction transfers energy without bulk flow; convection involves the movement of a fluid; radiation transfers energy as electromagnetic waves and can cross a vacuum.',
        ],
      },
      {
        heading: '3. Read the trip before doing the calculation',
        paragraphs: [
          'On a distance–time graph for cumulative distance, a horizontal segment means the object is not covering more distance. A steeper straight segment means a higher speed during that interval. Compare slopes, not the height of the points: a point far up the graph shows distance already travelled, not current speed.',
          'For the whole trip, divide total distance by total elapsed time, including stops. In a twenty-second model, one robot covers 40 m and stops after ten seconds. Another covers 40 m steadily over twenty seconds. Both average 2 m/s over the full interval even though their movements are different. Change one data set in the evidence lab and check what changes your conclusion.',
        ],
      },
      {
        heading: '4. Test insulation, not the starting conditions',
        paragraphs: [
          'If a warm drink cools from 70 °C to 59 °C in ten minutes, the decrease is 11 °C. Compare it with an equally warm drink in the same kind of cup after the same time. Keep the amount of water, lids, surroundings and wrap thickness the same when you are testing wrap material. A colder ending after starting colder is not enough evidence.',
          'Insulation slows heat transfer in either direction. A wrapped warm drink usually cools more slowly in a cooler room. A wrapped cold drink usually warms more slowly in a warmer room. The wrap is not a heater or a cooler. Explain your prediction using a temperature difference and one piece of evidence.',
        ],
      },
    ],
    referenceTable: {
      title: 'Heat Transfer & Energy Quick Reference',
      headers: ['Mechanism', 'Medium Required', 'How Heat Moves', 'Everyday Example'],
      rows: [
        ['Conduction', 'Matter (often efficient in metals)', 'Energy transfer without bulk flow', 'Metal spoon getting warm in soup'],
        ['Convection', 'Liquids & gases (fluids)', 'Hot fluid rises, cool fluid sinks (currents)', 'Radiator warming a bedroom'],
        ['Radiation', 'None (works in vacuum)', 'Electromagnetic / infrared waves', 'Sun warming Earth across space'],
      ],
    },
    workedExample: {
      title: 'Speed and Weight on Earth vs. the Moon',
      problem: 'A cyclist rides 600 m in 50 s. Calculate their average speed. Then find the weight of a 50 kg astronaut on Earth (g = 9.8 N/kg) and on the Moon (g = 1.6 N/kg).',
      steps: [
        {
          label: 'Step 1: Calculate average speed',
          explanation: 'Use v = d / t with distance in metres and time in seconds.',
          result: 'v = 600 m / 50 s = 12 m/s',
        },
        {
          label: 'Step 2: Calculate Earth weight',
          explanation: 'Multiply mass (50 kg) by Earth’s gravity (9.8 N/kg).',
          result: 'W(Earth) = 50 · 9.8 = 490 N',
        },
        {
          label: 'Step 3: Calculate Moon weight',
          explanation: 'The astronaut’s mass is STILL 50 kg, only gravity changes!',
          result: 'W(Moon) = 50 · 1.6 = 80 N',
        },
      ],
      finalAnswer: 'Speed = 12 m/s · Astronaut weighs 490 N on Earth and 80 N on the Moon (mass stays 50 kg).',
    },
    glossary: [
      { term: 'Newton (N)', definition: 'The SI unit of force and weight.' },
      { term: 'Inertia', definition: 'The tendency of an object to stay at rest or keep the same velocity unless a non-zero net force acts on it.' },
      { term: 'Convection', definition: 'Heat transfer in liquids and gases driven by rising warm fluid and sinking cool fluid.' },
      { term: 'Kinetic energy', definition: 'Energy possessed by any object because of its motion.' },
    ],
    quickCheck: {
      question: 'How does thermal energy from the Sun reach Earth through the vacuum of outer space?',
      options: ['Conduction', 'Convection', 'Radiation', 'Friction'],
      correctIndex: 2,
      explanation: 'Conduction and convection need matter (particles), so only electromagnetic radiation can travel through the vacuum of space.',
    },
  },

  'sci-t4': {
    topicId: 'sci-t4',
    objectives: [
      'Classify the 8 planets of the Solar System into inner rocky planets and outer gas/ice giants.',
      'Explain Earth’s rotation (day & night, 24 h) and tilted revolution (seasons, 365.25 days).',
      'Distinguish Moon phases, solar eclipses, and lunar eclipses.',
    ],
    sections: [
      {
        heading: '1. The Solar System: Inner Rocky vs. Outer Giant Planets',
        paragraphs: [
          'Our Solar System sits in the Milky Way galaxy and is anchored by a medium-sized star, the Sun. Eight planets orbit the Sun in elliptical paths. The 4 inner terrestrial planets (Mercury, Venus, Earth, Mars) are small, dense, and rocky with few or no moons.',
          'Beyond the Asteroid Belt lie the 4 outer Jovian planets: Jupiter and Saturn (gas giants mostly of hydrogen and helium) and Uranus and Neptune (ice giants). They are huge, cold, have ring systems, and possess many moons. Distances in space are measured in Astronomical Units (1 AU = Earth–Sun distance ≈ 150 million km) and light-years.',
        ],
        callout: {
          label: 'Planet Order Mnemonic',
          text: 'My Very Educated Mother Just Served Us Noodles → Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',
        },
      },
      {
        heading: '2. Earth’s Movements, Seasons, and Eclipses',
        paragraphs: [
          'Earth spins on its own axis once every 24 hours (rotation), creating day and night. At the same time, it orbits the Sun once every 365.25 days (revolution — that extra 0.25 day creates a leap year every 4 years).',
          'Seasons are NOT caused by Earth getting closer to the Sun! They happen because Earth’s axis is tilted at 23.5°. When the Northern Hemisphere tilts towards the Sun in June, sunlight hits more directly and days are longer (summer in Euskadi, winter in Australia). A solar eclipse occurs when the Moon passes between Sun and Earth (S–M–E); a lunar eclipse occurs when Earth’s shadow falls on the Moon (S–E–M).',
        ],
      },
    ],
    referenceTable: {
      title: 'Solar System & Earth-Moon Movements Summary',
      headers: ['Feature / Phenomenon', 'Key Fact', 'Result / Example'],
      rows: [
        ['Inner Planets (Rocky)', 'Mercury, Venus, Earth, Mars', 'Small, solid crust, warm, few moons'],
        ['Outer Planets (Giants)', 'Jupiter, Saturn, Uranus, Neptune', 'Huge, gas/ice, rings, many moons'],
        ['Earth Rotation', '24 hours around its axis', 'Day and night cycle'],
        ['Earth Revolution + 23.5° tilt', '365.25 days around the Sun', 'The 4 seasons (opposite in N & S hemispheres)'],
        ['Solar Eclipse', 'Alignment: Sun – Moon – Earth', 'Moon blocks the Sun (during New Moon)'],
        ['Lunar Eclipse', 'Alignment: Sun – Earth – Moon', 'Earth’s shadow darkens the Moon (Full Moon)'],
      ],
    },
    workedExample: {
      title: 'Why Is It Summer in Bilbao When It Is Winter in Sydney?',
      problem: 'In July, Earth is actually slightly farther from the Sun than in January. Explain step by step why July is summer in Euskadi (Northern Hemisphere).',
      steps: [
        {
          label: 'Step 1: Check Earth’s axial tilt',
          explanation: 'Earth’s rotation axis stays tilted at 23.5° in space throughout its orbit.',
          result: 'In June–July, the Northern Hemisphere leans TOWARDS the Sun.',
        },
        {
          label: 'Step 2: Compare sunlight angle and day length',
          explanation: 'Sunlight strikes the Northern Hemisphere at a steeper, more concentrated angle and stays above the horizon for up to 15 hours.',
          result: 'More solar energy per square metre → warm summer temperatures.',
        },
        {
          label: 'Step 3: Contrast with the Southern Hemisphere',
          explanation: 'At the exact same moment, Australia tilts AWAY from the Sun, receiving slanted rays and shorter days.',
          result: 'Winter in Sydney while Bilbao enjoys summer!',
        },
      ],
      finalAnswer: 'Seasons are caused by the 23.5° axial tilt changing sunlight angle and daylight hours — not by distance to the Sun.',
    },
    glossary: [
      { term: 'Rotation', definition: 'Spinning of Earth on its own axis once every 24 hours, causing day and night.' },
      { term: 'Revolution', definition: 'Orbit of Earth around the Sun taking 365.25 days.' },
      { term: 'Astronomical Unit (AU)', definition: 'Average distance from Earth to the Sun (~150 million km), used inside the Solar System.' },
      { term: 'Light-year', definition: 'Distance light travels in one year (~9.5 trillion km), used between stars and galaxies.' },
    ],
    quickCheck: {
      question: 'What is the exact alignment during a Solar Eclipse?',
      options: ['Sun – Earth – Moon', 'Sun – Moon – Earth', 'Moon – Sun – Earth', 'Earth – Sun – Mars'],
      correctIndex: 1,
      explanation: 'During a solar eclipse, the Moon stands between the Sun and Earth (S–M–E) and casts its shadow onto Earth.',
    },
  },
};
