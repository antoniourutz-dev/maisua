import type { Issue, Skill } from './path';
export const cues: Record<Issue, string> = {
  direction:
    'Mira la distancia que falta. Si el destino queda a la izquierda, necesitas restar.|Begiratu zenbat falta den. Helmuga ezkerrean badago, kendu egin behar duzu.',
  limit:
    'Has agotado los saltos. Deshaz uno y prueba a combinar un salto grande con otro en sentido contrario.|Jauziak agortu dituzu. Desegin bat eta saiatu jauzi handi bat aurkako noranzkoko batekin konbinatzen.',
  unit: 'Distingue cuántos grupos hay y cuántos elementos caben en cada uno. Activa los grupos para comprobarlo.|Bereizi zenbat multzo dauden eta bakoitzean zenbat elementu sartzen diren. Aktibatu multzoak egiaztatzeko.',
  complement:
    'Has señalado la otra parte. Resta del total la parte que ya conoces.|Beste zatia markatu duzu. Kendu ezagutzen duzun zatia guztizkoari.',
  hour: 'Los minutos encajan. Comprueba cuántas veces has pasado por las doce en el reloj.|Minutuak ondo daude. Egiaztatu erlojuan zenbat aldiz pasatu zaren hamabietatik.',
  duration:
    'Fíjate en los minutos que han pasado. Para buscar el inicio, recorre el viaje hacia atrás.|Begiratu igarotako minutuei. Hasiera bilatzeko, egin bidaia atzerantz.',
  edge: 'Recorre el borde con el dedo. Cuenta dos bases y dos alturas.|Jarraitu ertzari hatzarekin. Zenbatu bi oinarri eta bi altuera.',
  area: 'El interior se cuenta por cuadrados. ¿Cuántas filas tienes y cuántas casillas hay en cada una?|Barrualdea karratutan neurtzen da. Zenbat lerro daude? Eta zenbat lauki bakoitzean?',
  constant:
    'Ya tienes los grupos repetidos. Añade también las luces fijas, una sola vez.|Multzo errepikatuak badituzu. Gehitu argi finkoak ere, behin bakarrik.',
  index:
    'Comprueba qué número indica la fila y cuál cuenta los elementos. Empieza por la primera fila.|Egiaztatu zein zenbakik adierazten duen lerroa eta zeinek elementuak. Hasi lehen lerrotik.',
  compare:
    'Compara las dos cantidades. ¿Pide el mismo número, una diferencia o una parte del total?|Konparatu bi kantitateak. Kopuru bera, aldea edo guztizkoaren zati bat eskatzen du?',
  whole:
    'Si quitas un símbolo, ya no puede salir. Conserva los dos.|Ikur bat kentzen baduzu, ezin da atera. Mantendu biak.',
  reason:
    'Tu construcción sirve. Revisa qué cambia ahora y qué sigue igual.|Eraikuntza egokia da. Berrikusi orain zer aldatzen den eta zerk jarraitzen duen berdin.',
};
export const discussion: Record<Skill, string> = {
  line: 'Dibuja los saltos en orden inverso. ¿Dónde terminas? ¿Y si cambias también los signos?|Marraztu jauziak alderantzizko ordenan. Non amaituko duzu? Eta zeinuak ere aldatzen badituzu?',
  share:
    'Representa el total con fichas. Separa la parte elegida y explica qué representa el resto.|Irudikatu guztizkoa fitxekin. Bereizi hautatutako zatia eta azaldu zer den gainerakoa.',
  rail: 'Dibuja una línea del tiempo. Señala una hora en punto y explica las dos partes del recorrido.|Marraztu denbora-lerroa. Markatu ordu bat puntuan eta azaldu ibilbidearen bi zatiak.',
  plot: 'Con doce cuadrados, dibuja dos rectángulos distintos. ¿Cuál necesita más valla? Justifícalo.|Hamabi karraturekin, marraztu bi laukizuzen desberdin. Zeinek behar du hesi luzeagoa? Azaldu zergatia.',
  pattern:
    'Dibuja el siguiente paso de dos colores. Separa lo que crece de lo que permanece fijo.|Marraztu hurrengo urratsa bi koloretan. Bereizi hazten dena eta finko geratzen dena.',
  wheel:
    'Haz dos series de 50 giros con el mismo reparto. Explica por qué los resultados pueden diferir.|Egin 50 birako bi sorta banaketa berarekin. Azaldu zergatik izan daitezkeen emaitzak ezberdinak.',
};
export const proofs: Record<Skill, string> = {
  line: 'Al deshacer el recorrido, cada desplazamiento cambia de signo.|Bidea desegitean, desplazamendu bakoitzaren zeinua aldatzen da.',
  share:
    'Cada grupo pasa a tener el doble de elementos.|Multzo bakoitzak elementu kopuru bikoitza izango du.',
  rail: 'Al mantener la salida se retrasa el final esos mismos minutos.|Irteera mantentzean, amaiera minutu kopuru bera atzeratzen da.',
  plot: 'Una columna cruza todas las filas. Al ensancharla, crecen el lado superior y el inferior.|Zutabe batek lerro guztiak zeharkatzen ditu. Zabalera handitzean goiko eta beheko aldeak luzatzen dira.',
  pattern:
    'El incremento se repite en cada paso y el inicio fijo se suma solo una vez.|Gehikuntza urrats bakoitzean errepikatzen da eta hasierako zati finkoa behin bakarrik batzen da.',
  wheel:
    'Cada prueba vuelve a tener los mismos casos posibles y favorables.|Saio bakoitzean kasu posible eta aldeko berak daude berriro.',
};
