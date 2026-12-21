import type { Area, Grade } from './course';
function project(id: string, area: Area, title: string, ...steps: [string, string, string]) {
  return { id, area, title, steps };
}
export function projectsFor(grade: Grade) {
  return (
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
        ]
  ).map((p, i) => ({ ...p, term: Math.floor(i / 2) + 1, index: i + 1 }));
}

export const projectLessons: Record<Grade, string[][]> = {
  3: [
    ['life', 'line', 'motxila'],
    ['market', 'paint', 'lunch'],
    ['pulse', 'rows', 'dance'],
    ['lunch', 'share', 'gutuna'],
    ['fair', 'time', 'map'],
    ['ipuina', 'stage', 'relato'],
  ],
  4: [
    ['chain', 'depth', 'animals'],
    ['investigation', 'poster', 'tilde'],
    ['directions', 'territory', 'azalpena'],
    ['noticia', 'albiste', 'media'],
    ['tiles', 'history', 'sculpture'],
    ['route', 'data', 'inclusion'],
  ],
};
