import { NATUR_PRACTICES_V1 } from './naturPractice';
import type { SubjectCourseContent } from '../types/subjects';
import { t2Items } from './euskaraMaterialT2';
import { t3Items } from './euskaraMaterialT3';

export const EUSKARA_CONTENT: SubjectCourseContent = {
  id: 'euskara',
  language: 'euskera',
  supportsSpanishHelper: true,
  helperToggleLabel: 'Laguntza gaztelaniaz',
  topics: [
    {
      id: 'eus-t1',
      number: '1. Atala',
      title: 'Aditza: NOR, NOR-NORK eta NOR-NORI (Orainaldia eta Lehenaldia)',
      spanishTitle: 'El verbo en euskera: NOR, NOR-NORK y NOR-NORI',
      summary:
        'Euskaraz aditzak adierazten digu nor den protagonista (NOR), ekintza nork egiten duen (NORK) eta norengana doan (NORI). 1. DBHn funtsezkoa da hiru sail hauek ondo bereiztea.',
      spanishSummary:
        'En euskera el verbo concuerda con el sujeto y los complementos: NOR (izan), NOR-NORK (ukan con ergativo -K) y NOR-NORI (zait, zaizu, zaio).',
      keyPoints: [
        'NOR (izan aditza — ekintza objekturik gabe): Ni naiz, Hi haiz, Hura da, Gu gara, Zu zara, Zuek zarete, Haiek dira. (Adib: Ni eskolara noa / Gu Bilbon bizi gara).',
        'NOR-NORK (ukan aditza — objektu bat dagoenean!): Nik dut/ditut, Zuk duzu/dituzu, Hark du/ditu, Guk dugu/ditugu, Zuek duzue/dituzue, Haiek dute/dituzte.',
        'Urrezko araua: NOR-NORK erabiltzean, subjektuak beti -K marka (ergatiboa) darama! (Nik liburua irakurri dut / Anek sagarra jan du).',
        'NOR-NORI (gustatu, iruditu, ahaztu...): Niri gustatzen zait/zaizkit, Zuri zaizu/zaizkizu, Hari zaio/zaizkio, Guri zaigu/zaizkigu. (Adib: Niri musika gustatzen zait / Niri kirolak gustatzen zaizkit).',
      ],
      examples: [
        {
          highlight: 'NOR vs NOR-NORK konparazioa',
          content: 'Maite etxera joan DA (NOR) ↔ Maitek sagarra jan DU (NOR-NORK).',
          note: '«Joan» aditzak ez du objekturik (Maite, -k gabe). «Jan» aditzak objektua du (sagarra), beraz «Maitek» (-k) + «du».',
        },
        {
          highlight: 'NOR-NORI singularra eta plurala',
          content: 'Niri liburu hau gustatzen ZAIT ↔ Niri liburu hauek gustatzen ZAIZKIT.',
          note: 'Aditza gustatzen den gauzarekin komunztatzen da (bat → zait; asko → zaizkit).',
        },
      ],
      trick:
        'Galdetu beti «ZER?» aditzari: erantzuna badago (zer jan du? sagarra), jarri -K subjektuari eta erabili DU/DITU!',
      examTrap: {
        wrong: 'Ni liburuak irakurri dut (bi akats: -k falta da eta plurala da!)',
        right: 'Nik liburuak irakurri ditut.',
        why: '«Liburuak» plurala denez «ditut» behar da, eta NOR-NORK denez subjektua «Nik» da.',
      },
    },
    {
      id: 'eus-t2',
      number: '2. Atala',
      title: 'Deklinabidea: kasu nagusiak (Nor, Nork, Non, Nora, Nondik, Noren)',
      spanishTitle: 'La declinación vasca: casos principales',
      summary:
        'Euskaraz atzizkiak hitzaren amaieran itsasten dira lekua, jatorria, norabidea edo jabetza adierazteko: hori da deklinabidea.',
      spanishSummary:
        'A diferencia de las preposiciones del castellano, en euskera los casos se añaden al final de la palabra (sufijos de declinación).',
      keyPoints: [
        'NOR (nor/zer): -a (etxea) / -ak (etxeak). NORK (ekintzailea): -ak (lagunak) / -ek (lagunek).',
        'NON (kokapena): -an / -ean (etxean, Bilbon, ikastolan). Kontsonantez bukatzean -ean (zuhaitzean, Gasteizen).',
        'NORA (norabidea): -ra / -era (etxera, Donostiara, mendira).',
        'NONDIK (jatorria): -tik / -etik (etxetik, Gasteiztik, eskolatik).',
        'NOREN (jabetza): -aren / -en (amaren, lagunaren, lagunen).',
      ],
      examples: [
        {
          highlight: 'Etxe hitzaren deklinabidea',
          content: 'etxea (NOR) · etxean (NON) · etxera (NORA) · etxetik (NONDIK) · etxearen (NOREN).',
          note: 'Hitz berari amaierako atzizkia aldatuta esaldiaren zentzu osoa aldatzen da.',
        },
      ],
      trick:
        'Gogoratu tokiko hirukotea: NON = -n (hemen), NORA = -ra (harantz), NONDIK = -tik (handik).',
      examTrap: {
        wrong: '«Nik Bilboan bizi naiz» (izen bereziek ez dute -a artikulua hartzen)',
        right: '«Ni Bilbon bizi naiz» (bizi izan NOR da, eta Bilbo + -n = Bilbon).',
        why: 'Herri eta hiri izenek (Bilbo, Donostia, Getxo) ez dute -a artikulurik hartzen: Bilbon, Donostian, Getxon.',
      },
    },
    {
      id: 'eus-t3',
      number: '3. Atala',
      title: 'Ortografia (H, S/Z/X, TS/TZ/TX) eta Testu-motak',
      spanishTitle: 'Ortografía vasca y tipos de texto',
      summary:
        'Euskara batuan ondo idazteko txistukariak (s, z, x) eta h letra zaindu behar ditugu, eta testuak helburuaren arabera antolatu (narrazioa, deskribapena, azalpena, albistea).',
      spanishSummary:
        'Cuidar la «h» y las sibilantes (s/z/x, ts/tz/tx) en euskara batua y estructurar bien narraciones, descripciones y noticias.',
      keyPoints: [
        'H letra: erakusleetan (hau, hori, hura), zenbakietan (hiru, hamar, hogei, ehun) eta hitz garrantzitsuetan (herri, harri, hortz, behar, nahi, lehen).',
        'Txistukariak: s (su, sagar), z (zuri, zahar), x (xagu, xaboi) eta afrikatuak: ts (hots), tz (hitz), tx (etxe, txakur).',
        'Testu-motak: Narrazioa (hasiera, korapiloa, amaiera), Deskribapena (nolakoa den), Azalpena (zerbait ulertaraztea) eta Iritzi-testua (argudioak).',
        'Testu-antolatzaileak: Hasieran (lehenik eta behin), Jarraitzeko (gainera, bestalde), Kontrajartzeko (baina, hala ere), Amaitzeko (azkenik, ondorioz).',
      ],
      examples: [
        {
          highlight: 'H letra duten bikote ospetsuak',
          content: 'ura (edatekoa) ≠ hura (erakuslea) | ari (ekintzan) ≠ hari (joskintzakoa).',
          note: 'Euskaraz H letrak hitz baten esanahia erabat alda dezake!',
        },
      ],
      trick:
        'Zenbakietan H dutenak gogoratzeko: 3 (Hiru), 10 (Hamar), 20 (Hogei) eta 100 (eHun).',
      examTrap: {
        wrong: '«Etxean amabi liburu ditut» (H ahaztea hamabi hitzean)',
        right: '«Etxean hamabi liburu ditut» (hamar + bi = hamabi).',
        why: 'Hamar zenbakiak H duenez, bere eratorri guztiek ere H dute: hamaika, hamabi, hamahiru...',
      },
    },
    {
      id: 'eus-t4',
      number: '4. Atala',
      title: 'Euskalkiak, Euskal Literatura, Mitologia eta Bertsolaritza',
      spanishTitle: 'Dialectos del euskera (euskalkiak), literatura vasca, mitología y bertsolaritza',
      summary:
        'Euskara hizkuntza bizia eta aberatsa da: Euskaltzaindiak bultzatutako euskara batua eta euskalkiak (bizkaiera, gipuzkera, nafarrera, lapurtera, zuberera) uztartzen ditu, ahozko tradizio eta literatura luzearekin.',
      spanishSummary:
        'El euskera combina el estándar (euskara batua de Euskaltzaindia) con la riqueza de sus dialectos (euskalkiak), su mitología y el bertsolarismo.',
      keyPoints: [
        'Euskalkiak eta soziolinguistika: Koldo Zuazoren sailkapenean 5 euskalki nagusi bereizten dira (mendebaldekoa/bizkaiera, erdialdekoa/gipuzkera, nafarrera, nafar-lapurtera eta zuberera), eta euskara batua (1968, Arantzazu) guztiok elkar ulertzeko tresna da.',
        'Lehen euskal liburu inprimatua: Bernart Etxeparek idatzitako «Linguae Vasconum Primitiae» (1545). Bertan dago «Euskara, jalgi hadi plazara!» ospetsua.',
        'Euskal mitologia: Mari (Anbotoko Dama, naturaren erregina), Olentzero eta Mari Domingi, Basajaun (basoko zaindaria), Lamiak eta Tartalo.',
        'Bertsolaritza: bat-batean, errimarekin eta neurri jakin batekin abestutako poesia da. Neurri ezagunenak Zortziko Txikia eta Zortziko Handia dira.',
      ],
      examples: [
        {
          highlight: 'Bertsolaritzaren egitura',
          content: 'Zortziko Handia: 4 puntuko bertsoa, 10 / 8 silabako lerroekin (10 - 8A / 10 - 8A / 10 - 8A / 10 - 8A).',
          note: 'Bertsolariak lehenengo azken puntua (amaiera) pentsatzen du, eta gero gorputza osatzen du!',
        },
        {
          highlight: 'Euskara batua eta euskalkiak',
          content: 'Euskara batua = eskolan, hedabideetan eta lurralde guztien artean komunikatzeko estandarra.',
          note: 'Euskalki guztiak berdin aberatsak eta errespetagarriak dira!',
        },
      ],
      trick:
        'Gogoratu bi urte klabe: 1545 (Etxepareren lehen liburua) eta 1968 (Arantzazuko batzarra, euskara batuaren sorrera).',
      examTrap: {
        wrong: 'Euskalki bat euskara batua baino «txarragoa» dela pentsatzea.',
        right: 'Euskalkiek eta euskara batuak elkar aberasten dute: bakoitzak bere erabilera-eremua du.',
        why: '77/2023 Dekretuak hizkuntza-aniztasuna eta euskalki guztien balioa azpimarratzen ditu.',
      },
    },
  ],
  flashcards: [
    {
      id: 'eus-fc-1',
      category: 'Aditza',
      front: 'Osatu NOR-NORK pluralarekin: «Guk bi liburu interesgarri ___ (ukan)».',
      hint: 'Objektua plurala da (bi liburu) eta subjektua Guk.',
      back: 'Guk bi liburu interesgarri ditugu.',
    },
    {
      id: 'eus-fc-2',
      category: 'Aditza',
      front: 'Zein da zuzena: «Ane etorri da» ala «Anek etorri du»?',
      hint: '«Etorri» aditzak ez du objekturik (NOR da).',
      back: '«Ane etorri da» (NOR sailekoa da, beraz ez darama -k ergatiborik).',
    },
    {
      id: 'eus-fc-3',
      category: 'Deklinabidea',
      front: 'Osatu jatorria eta norabidea: «Trena Donostia___ atera da eta Bilbo___ doa».',
      hint: 'NONDIK (-tik) eta NORA (-ra).',
      back: 'Donostiatik Bilbora.',
    },
    {
      id: 'eus-fc-4',
      category: 'NOR-NORI',
      front: 'Osatu esaldia: «Niri mendiko txangoak asko gustatzen ___».',
      hint: '«Txangoak» plurala da! (zait vs zaizkit).',
      back: 'Niri mendiko txangoak asko gustatzen zaizkit.',
    },
    {
      id: 'eus-fc-5',
      category: 'Ortografia',
      front: 'Zein da «ura» eta «hura» hitzen arteko aldea?',
      hint: 'Bata iturritik edaten dugu, bestea urruneko erakuslea da.',
      back: '«Ura» edateko likidoa da; «hura» urruneko erakuslea da (hau, hori, hura).',
    },
    {
      id: 'eus-fc-6',
      category: 'Testuak',
      front: 'Zein testu-antolatzaile erabiltzen da bi ideia kontrajartzeko?',
      hint: 'H... ere / B...',
      back: '«Hala ere», «ordea» edo «baina».',
    },
    {
      id: 'eus-fc-7',
      category: 'Literatura',
      front: 'Nork idatzi zuen euskarazko lehen liburu inprimatua (1545)?',
      hint: 'Linguae Vasconum Primitiae.',
      back: 'Bernart Etxeparek.',
    },
    {
      id: 'eus-fc-8',
      category: 'Soziolinguistika',
      front: 'Zein erakundek arautzen eta zaintzen du euskara batua?',
      hint: '1918an sortua, Bilbon egoitza nagusia duena.',
      back: 'Euskaltzaindiak.',
    },
  ],
  practices: [
    {
      id: 'eus-p1',
      topicTitle: 'Aditza (NOR vs NOR-NORK)',
      prompt: 'Aukeratu esaldi ZUZENA: «Iker ___ baloia ekarri ___».',
      hint: '«Baloia» objektu singularra da → NOR-NORK behar dugu (-k eta du).',
      options: ['Iker / da', 'Ikerrek / du', 'Ikerrek / ditu', 'Iker / du'],
      correctIndex: 1,
      explanation: '«Ekarri» aditzak objektua du (baloia, singularra), beraz «Ikerrek» (-ek) + «du».',
    },
    {
      id: 'eus-p2',
      topicTitle: 'Aditza plurala',
      prompt: 'Osatu esaldia: «Guk hiru sagar gorri jan ___».',
      hint: '«Hiru sagar» plurala da, eta subjektua «Guk» da.',
      options: ['dugu', 'ditugu', 'gara', 'dituzte'],
      correctIndex: 1,
      explanation: 'Objektua plurala denez (hiru sagar), Guk → «ditugu» erabiltzen da.',
    },
    {
      id: 'eus-p3',
      topicTitle: 'Deklinabidea (NON)',
      prompt: 'Non bizi da June? «June ___ bizi da».',
      hint: 'Hiri izen berezia da (Gasteiz) + NON (-en kontsonantez bukatzean).',
      options: ['Gasteizean', 'Gasteizen', 'Gasteizera', 'Gasteizetik'],
      correctIndex: 1,
      explanation: 'Gasteiz kontsonantez bukatzen den izen berezia da: NON kasuan «Gasteizen» da.',
    },
    {
      id: 'eus-p4',
      topicTitle: 'Deklinabidea (NONDIK / NORA)',
      prompt: '«Goizean ___ ateratzen naiz eta ___ noa».',
      hint: 'Atera = NONDIK (-tik) | Joan = NORA (-ra).',
      options: ['etxera / ikastolatik', 'etxetik / ikastolara', 'etxean / ikastolan', 'etxetik / ikastolan'],
      correctIndex: 1,
      explanation: 'Etxetik (NONDIK, jatorria) ateratzen naiz eta ikastolara (NORA, norabidea) noa.',
    },
    {
      id: 'eus-p5',
      topicTitle: 'NOR-NORI aditza',
      prompt: 'Osatu esaldia: «Aneri txokolatezko gailetak izugarri gustatzen ___».',
      hint: '«Gailetak» plurala da eta hartzailea «Aneri» (hari).',
      options: ['zaio', 'zaizkio', 'du', 'ditu'],
      correctIndex: 1,
      explanation: '«Gustatu» NOR-NORI da: Hari + plurala (gailetak) = zaizkio.',
    },
    {
      id: 'eus-p6',
      topicTitle: 'Euskal Literatura',
      prompt: 'Zein da bertsolaritzaren ezaugarri nagusia?',
      hint: 'Nola sortzen dute bertsoa bertsolariek oholtzan?',
      options: [
        'Bat-batean abestutako poesia da, errima eta neurriarekin',
        'Antzerki mutua da',
        'Beti gitarrarekin jotzen den abestia da',
        'Ipuin luze idatzia da',
      ],
      correctIndex: 0,
      explanation: 'Bertsolaritza ahozko sorkuntza inprobisatua da, errima, doinua eta neurria lotuz.',
    },
    ...t2Items,
    ...t3Items,
  ],
  quiz: [
    {
      id: 'eus-q1',
      prompt: 'Zein da «Gu» izenordainaren NOR orainaldiko aditza?',
      options: ['naiz', 'gara', 'zara', 'dira'],
      correctIndex: 1,
      explanation: 'Ni naiz, Hura da, Gu gara, Zu zara, Zuek zarete, Haiek dira.',
    },
    {
      id: 'eus-q2',
      prompt: 'Osatu: «Zuk bi film polit ikusi ___».',
      options: ['duzu', 'dituzu', 'zara', 'dituzue'],
      correctIndex: 1,
      explanation: '«Bi film» plurala da eta subjektua «Zuk» da → «dituzu».',
    },
    {
      id: 'eus-q3',
      prompt: 'Zein esaldi dago ZUZEN?',
      options: [
        'Nik eskolara noa.',
        'Ni eskolara noa.',
        'Ni liburua dut.',
        'Laguna etxea erosi du.',
      ],
      correctIndex: 1,
      explanation: '«Joan» NOR da, beraz «Ni» (-k gabe) eskolara noa da zuzena.',
    },
    {
      id: 'eus-q4',
      prompt: 'Zer adierazten du «mendi + tik = menditik» kasuak?',
      options: ['Kokapena (NON)', 'Norabidea (NORA)', 'Jatorria (NONDIK)', 'Jabetza (NOREN)'],
      correctIndex: 2,
      explanation: '-tik atzizkiak NONDIK (jatorria edo abiapuntua) adierazten du.',
    },
    {
      id: 'eus-q5',
      prompt: 'Zein esalditan dago «hura» (H-rekin) ondo erabilita?',
      options: [
        'Iturritik hura hotza edan dut.',
        'Mendi hura oso altua da.',
        'Hura beroa behar dut dutxatzeko.',
        'Botila honetan hura dago.',
      ],
      correctIndex: 1,
      explanation: '«Hura» erakuslea da (mendi hura); edatekoa H gabe idazten da («ura»).',
    },
    {
      id: 'eus-q6',
      prompt: 'Osatu jabetza (NOREN kasua): «___ liburua mahai gainean dago».',
      options: [
        'Irakaslea',
        'Irakaslearen',
        'Irakasletik',
        'Irakaslean',
      ],
      correctIndex: 1,
      explanation: 'NOREN kasua (-aren) jabetza adierazteko erabiltzen da: Irakaslearen liburua.',
    },
    {
      id: 'eus-q7',
      prompt: 'Nork idatzi zuen 1545ean «Linguae Vasconum Primitiae»?',
      options: ['Bernart Etxeparek', 'Axularrek', 'Gabriel Arestik', 'Kirmen Uribek'],
      correctIndex: 0,
      explanation: 'Bernart Etxeparek argitaratu zuen euskarazko lehen liburu inprimatua 1545ean.',
    },
    {
      id: 'eus-q8',
      prompt: 'Osatu NOR-NORI: «Zuri gure lagun berria oso jatorra iruditzen ___».',
      options: ['zait', 'zaizu', 'zaizkizu', 'duzu'],
      correctIndex: 1,
      explanation: 'Zuri (NORI) + lagun berria (singularra) → zaizu.',
    },
  ],
  quickRounds: [
    {
      id: 'eus-qr1',
      statement: 'NOR-NORK aditzetan subjektuak beti darama -K marka (Nik, Zuk, Anek...).',
      isTrue: true,
      explanation: 'Egia da! Ergatiboa (-k) nahitaezkoa da NOR-NORK aditzekin.',
    },
    {
      id: 'eus-qr2',
      statement: '«Ni Bilboan bizi naiz» ondo dago idatzita.',
      isTrue: false,
      explanation: 'Tranpa! Hiri izenek ez dute -a hartzen: zuzena «Ni Bilbon bizi naiz» da.',
    },
    {
      id: 'eus-qr3',
      statement: '«Nik sagarra jan dut» eta «Nik sagarrak jan ditut» biak zuzenak dira.',
      isTrue: true,
      explanation: 'Egia! Sagarra (singularra) → dut; sagarrak (plurala) → ditut.',
    },
    {
      id: 'eus-qr4',
      statement: '«Hamar» zenbakiak ez du H letrarik.',
      isTrue: false,
      explanation: 'Tranpa! Hiru, hamar, hogei eta ehun zenbakiek H daramate.',
    },
    {
      id: 'eus-qr5',
      statement: 'Bernart Etxeparek idatzi zuen euskarazko lehen liburua 1545ean.',
      isTrue: true,
      explanation: 'Egia! «Linguae Vasconum Primitiae» izan zen lehen liburu inprimatua.',
    },
    {
      id: 'eus-qr6',
      statement: 'NORA kasuak jatorria (-tik) adierazten du.',
      isTrue: false,
      explanation: 'Tranpa! NORA norabidea da (-ra). Jatorria NONDIK (-tik) da.',
    },
  ],
};

export const NATUR_ZIENTZIAK_CONTENT: SubjectCourseContent = {
  id: 'natur-zientziak',
  language: 'euskera',
  supportsSpanishHelper: true,
  helperToggleLabel: 'Laguntza gaztelaniaz',
  topics: [
    {
      id: 'nat-t1',
      number: '1. Atala',
      title: 'Metodo zientifikoa, zelula eta bizi-funtzioak',
      spanishTitle: 'Método científico, la célula y las funciones vitales',
      summary:
        'Zientzialariek metodo zientifikoaren bidez ikertzen dute natura. Izaki bizidun guztiok zelulaz osatuta gaude eta hiru bizi-funtzio betetzen ditugu: nutrizioa, harremana eta ugalketa.',
      spanishSummary:
        'El método científico guía la investigación. Todos los seres vivos estamos formados por células y realizamos nutrición, relación y reproducción.',
      keyPoints: [
        'Metodo zientifikoaren pausoak: Behaketa → Galdera eta Hipotesia → Esperimentazioa (aldagai bakarra aldatuz) → Emaitzen analisia → Ondorioa.',
        'Hiru bizi-funtzioak: Nutrizioa (autotrofoak vs heterotrofoak), Harremana (inguruneko estimuluei erantzutea) eta Ugalketa (ondorengoak sortzea).',
        'Zelula motak: Prokariotoa (nukleo-mintzik gabe, adib. bakterioak eta arkeoak) eta Eukariotoa (ADNa nukleoaren barruan, adib. animaliak, landareak, onddoak eta protistak).',
        'Landare-zelulak BAINO EZ dituen organuluak: Zelula-pareta zurruna, Kloroplastoa (fotosintesia egiteko!) eta Bakuolo handi zentrala.',
      ],
      examples: [
        {
          highlight: 'Autotrofoa vs Heterotrofoa',
          content: 'Haritza (landarea) → Autotrofoa (fotosintesia). Katagorria (animalia) → Heterotrofoa (beste izaki batzuk jaten ditu).',
          note: 'Kloroplastoei esker egiten dute landareek fotosintesia eguzki-argiarekin.',
        },
      ],
      trick:
        'Gogoratu landare-zelularen 3 berezitasunak «Pa-Klo-Ba» hitzarekin: Pareta, Kloroplastoa, Bakuolo handia!',
      examTrap: {
        wrong: '«Landare-zelulek ez dute mitokondriarik, kloroplastoa bakarrik.»',
        right: 'Landare-zelulek BI-BIAK dituzte: kloroplastoa (fotosintesia) ETA mitokondria (arnasketa zelularra)!',
        why: 'Landareek ere energia askatu behar dute gauez eta egunez mitokondrietan.',
      },
    },
    {
      id: 'nat-t2',
      number: '2. Atala',
      title: 'Biodibertsitatea eta 6 Erreinuak (77/2023 Dekretua)',
      spanishTitle: 'La biodiversidad y los 6 reinos según el Decreto 77/2023',
      summary:
        'Euskadiko 77/2023 Dekretuaren arabera, Lurreko izaki bizidunak 6 erreinutan sailkatzen dira zelula motaren, antolaketaren eta nutrizioaren arabera.',
      spanishSummary:
        'El Decreto 77/2023 clasifica los seres vivos en 6 reinos: Eubacteria, Archaea, Protista, Fungi, Plantae y Animalia.',
      keyPoints: [
        '1. Eubacteria (Bakterioak): zelulabakar PROKARIOTOAK. Batzuk oso onuragarriak dira (jogurta, hesteetako mikrobiota).',
        '2. Archaea (Arkeoak): zelulabakar PROKARIOTOAK, baina muturreko inguruneetan bizi daitezkeenak (ur termal beroak, gatz-kontzentrazio handiak).',
        '3. Protista: eukariotoak, ehunik gabeak → Protozooak (heterotrofoak, adib. ameba) eta Algak (autotrofoak).',
        '4. Fungi (Onddoak): eukariotoak eta HETEROTROFOAK (deskonposatzaileak, ez dute fotosintesirik egiten!). Adib: legamiak, lizunak eta perretxikoak.',
        '5. Plantae (Landareak): zelulaniztun eukarioto AUTOTROFOAK (goroldioak, iratzeak, gimnospermoak eta angiospermoak).',
        '6. Animalia (Animaliak): zelulaniztun eukarioto HETEROTROFOAK → Ornogabeak eta Ornodunak (arrainak, anfibioak, narrastiak, hegaztiak, ugaztunak).',
      ],
      examples: [
        {
          highlight: 'Zergatik EZ dira onddoak landareak?',
          content: 'Perretxikoek ez dute kloroplastorik eta ezin dute fotosintesirik egin; materia organikoa deskonposatzen dute.',
          note: 'Azterketako galdera klasikoa da 1. DBHn!',
        },
      ],
      trick:
        'Bi erreinu prokarioto (Eubacteria + Archaea) eta lau erreinu eukarioto (Protista, Fungi, Plantae, Animalia) = 6 erreinu!',
      examTrap: {
        wrong: '«Algak landareen erreinukoak dira eta perretxikoak ere bai.»',
        right: 'Algak Protista erreinukoak dira (ez dute benetako ehunik) eta perretxikoak Fungi (Onddoak) erreinukoak!',
        why: 'Ez nahastu kolore berdea edo lurretik ateratzea erreinu berarekin.',
      },
    },
    {
      id: 'nat-t3',
      number: '3. Atala',
      title: 'Lurraren geruzak, arroken zikloa eta Euskal Geoparkea',
      spanishTitle: 'Capas de la Tierra, ciclo de las rocas y Geoparque Vasco',
      summary:
        'Lurra sistema konplexu bat da: harrizko geosferak, uraren hidrosferak eta airearen atmosferak elkarrekin ahalbidetzen dute bizitza (biosfera).',
      spanishSummary:
        'La geosfera, la hidrosfera y la atmósfera hacen posible la vida; las rocas cambian continuamente en el ciclo litológico.',
      keyPoints: [
        'Geosferaren 3 geruzak: Lurrazala (kanpoko geruza mehea), Mantua (tartekoa, oso beroa) eta Nukleoa (barrukoa, burdinaz eta nikelez osatua).',
        'Arroken zikloa eta 3 harri motak: Magmatikoak (magma hoztean: granitoa, basaltoa), Sedimentarioak (geruzaka pilatuak eta fosilekin: kareharria, Zumaiako flyscha!) eta Metamorfikoak (presio eta tenperatura altuz aldatuak: marmola, arbela).',
        'Atmosfera: %78 nitrogenoa, %21 oxigenoa eta %1 beste gas batzuk (CO₂, ur-lurruna). Ozono-geruzak (estratosferan) izpi ultramoreetatik babesten gaitu.',
        'Hidrosfera: Lurreko uraren %97,5 gazia da (ozeanoak) eta %2,5 bakarrik da ur geza (gehiena glaziarretan izoztuta!).',
      ],
      examples: [
        {
          highlight: 'Geologia Euskadin: Zumaiako Flyscha',
          content: 'Deba eta Zumaia arteko labarrak harri SEDIMENTARIOZ osatutako liburu geologikoak dira: 60 milioi urteko historia eta dinosauroen desagerpenaren geruza gordetzen dute!',
          note: 'Euskal Kostaldeko Geoparkea UNESCOk aitortua da.',
        },
      ],
      trick:
        'Gogoratu atmosferaren errezeta: 78% Nitrogeno + 21% Oxigeno = %99 airea!',
      examTrap: {
        wrong: '«Atmosferako gas ugariena oxigenoa da.»',
        right: 'Atmosferako gas ugariena NITROGENOA da (%78); oxigenoa bigarrena da (%21).',
        why: 'Arnasten dugulako oxigenoa uste dugu dela ugariena, baina nitrogenoak hirukoizten du!',
      },
    },
    {
      id: 'nat-t4',
      number: '4. Atala',
      title: 'Ekosistemak, Elika-kateak eta Osasun Bakarra (One Health)',
      spanishTitle: 'Ecosistemas, cadenas tróficas y enfoque One Health',
      summary:
        'Ekosistema bat = Biotopoa (faktore abiotikoak: ura, argia, tenperatura) + Biozenosia (izaki bizidun guztiak). Osasun Bakarra (One Health) ikuspegiak pertsonen, animalien eta ekosistemen osasuna lotzen ditu.',
      spanishSummary:
        'Un ecosistema integra biotopo y biocenosis. El enfoque One Health del Decreto 77/2023 une la salud humana, animal y ambiental.',
      keyPoints: [
        'Maila trofikoak: Ekoizleak (landareak eta algak — fotosintesia) → Lehen mailako kontsumitzaileak (belarjaleak) → Bigarren mailako kontsumitzaileak (haragijaleak) → Deskonposatzaileak (onddoak eta bakterioak).',
        'Euskadiko ekosistema nagusiak: Baso atlantikoa (Gorbeia eta Urkiolako harizti eta pagadiak), Hezeguneak (Urdaibaiko Biosfera Erreserba — hegazti migratzaileak) eta Kostaldea (Flysch).',
        'Harremanak: Mutualismoa (biak irabazle, erlea eta lorea), Harraparitza (azeriak sagua jaten du) eta Parasitismoa (kaparra txakurrean).',
        'Osasun Bakarra (One Health) eta 3R: ingurumena babestea gure osasuna babestea da; hondakinak murriztu, berrerabili eta birziklatu behar ditugu.',
      ],
      examples: [
        {
          highlight: 'Gorbeiako elika-katea',
          content: 'Haritza (ekoizlea) → Katagorria (belarjalea) → Azeria (haragijalea) → Onddoak (deskonposatzaileak).',
          note: 'Geziak (→) beti adierazten du NORANZ doa energia («nork jaten duen nor»).',
        },
      ],
      trick:
        'Ekosistema formula magikoa: Biotopoa (tokia, «topos») + Biozenosia (bizidunak, «bio») = Ekosistema!',
      examTrap: {
        wrong: 'Elika-kateko geziak alderantziz jartzea (Azeria → Sagua).',
        right: 'Gezia elikagaiaren eta energiaren noranzkoan doa beti: Belarra → Sagua → Azeria.',
        why: '«Sagua → Azeria» esan nahi du «saguaren energia azeriarengana pasatzen dela».',
      },
    },
  ],
  flashcards: [
    {
      id: 'nat-fc-1',
      category: 'Zelula',
      front: 'Zein da zelula PROKARIOTO eta EUKARIOTOaren arteko alde nagusia?',
      hint: 'Begiratu ADNa non dagoen.',
      back: 'Eukariotoak nukleoa du (ADNa mintz batek babestuta); prokariotoak EZ du nukleo-mintzik.',
    },
    {
      id: 'nat-fc-2',
      category: 'Zelula',
      front: 'Zein organuluk egiten du fotosintesia landare-zelulan?',
      hint: 'Klorofila berdea du barruan.',
      back: 'Kloroplastoak.',
    },
    {
      id: 'nat-fc-3',
      category: '6 Erreinuak',
      front: 'Zein erreinutakoak dira perretxikoak eta zergatik?',
      hint: 'Ez dira landareak!',
      back: 'Fungi (onddoak) erreinukoak, eukarioto heterotrofoak direlako (ez dute fotosintesirik egiten).',
    },
    {
      id: 'nat-fc-4',
      category: '6 Erreinuak',
      front: 'Zein dira zelula PROKARIOTOAK dituzten 2 erreinuak 77/2023 Dekretuan?',
      hint: 'Bakterio arruntak eta muturreko inguruneetakoak.',
      back: 'Eubacteria eta Archaea.',
    },
    {
      id: 'nat-fc-5',
      category: 'Geosfera',
      front: 'Zein harri motatakoa da Zumaiako Flyscha?',
      hint: 'Geruzaka pilatuta dago eta fosilak ditu.',
      back: 'Harri sedimentarioa.',
    },
    {
      id: 'nat-fc-6',
      category: 'Atmosfera',
      front: 'Zein da atmosferako gas ugariena eta zein portzentaje du?',
      hint: 'Ez da oxigenoa!',
      back: 'Nitrogenoa (%78). Oxigenoa %21 da.',
    },
    {
      id: 'nat-fc-7',
      category: 'Ekosistemak',
      front: 'Zer esan nahi du «Osasun Bakarra» (One Health) kontzeptuak?',
      hint: 'Hiru osasun elkarri lotuta daude.',
      back: 'Pertsonen, animalien eta ekosistemen osasuna estuki lotuta daudela.',
    },
    {
      id: 'nat-fc-8',
      category: 'Euskadi',
      front: 'Zein da Bizkaiko kostaldeko UNESCO Biosfera Erreserba ezaguna?',
      hint: 'Padura eta hegazti migratzaileen paradisua.',
      back: 'Urdaibai.',
    },
  ],
  practices: [
    ...NATUR_PRACTICES_V1,
    {
      id: 'nat-p1',
      topicTitle: 'Zelula',
      prompt: 'Zein organulu dago LANDARE-zelulan bakarrik eta EZ animalia-zelulan?',
      hint: 'Gogoratu Pa-Klo-Ba trikimailua.',
      options: ['Mitokondria', 'Nukleoa', 'Kloroplastoa', 'Mintz plasmatikoa'],
      correctIndex: 2,
      explanation: 'Kloroplastoa (zelula-pareta eta bakuolo handiarekin batera) landare-zelulen ezaugarria da.',
    },
    {
      id: 'nat-p2',
      topicTitle: '6 Erreinuak',
      prompt: '77/2023 Dekretuaren arabera, zein bi erreinu dira PROKARIOTOAK?',
      hint: 'Ez dute nukleo-mintzik.',
      options: ['Protista eta Fungi', 'Eubacteria eta Archaea', 'Plantae eta Animalia', 'Fungi eta Eubacteria'],
      correctIndex: 1,
      explanation: 'Eubacteria (bakterioak) eta Archaea (arkeoak) dira zelula prokariotoak dituzten bi erreinuak.',
    },
    {
      id: 'nat-p3',
      topicTitle: 'Atmosfera',
      prompt: 'Zein gas da ugariena Lurraren atmosferan?',
      hint: '%78 inguru osatzen du.',
      options: ['Oxigenoa', 'Karbono dioxidoa', 'Nitrogenoa', 'Ozonoa'],
      correctIndex: 2,
      explanation: 'Atmosferaren %78 nitrogenoa da eta %21 oxigenoa.',
    },
    {
      id: 'nat-p4',
      topicTitle: 'Geosfera eta Euskadi',
      prompt: 'Deba eta Zumaia arteko Flyscha zer harri motaz osatuta dago nagusiki?',
      hint: 'Geruza horizontaletan pilatutako sedimentuak eta itsas fosilak ditu.',
      options: ['Harri sedimentarioak', 'Harri bolkanikoak bakarrik', 'Granitoz bakarrik', 'Izotzez'],
      correctIndex: 0,
      explanation: 'Flyscha itsas hondoan milioika urtez pilatutako harri sedimentarioen geruzek osatzen dute.',
    },
    {
      id: 'nat-p5',
      topicTitle: 'Elika-kateak',
      prompt: 'Elika-kate honetan: «Belarra → Untxia → Arranoa», zein da EKOIZLEA?',
      hint: 'Fotosintesia egiten duen lehen maila trofikoa.',
      options: ['Arranoa', 'Untxia', 'Belarra', 'Ez dago ekoizlerik'],
      correctIndex: 2,
      explanation: 'Belarra autotrofoa da (fotosintesia egiten du), beraz ekosistema horretako ekoizlea da.',
    },
    {
      id: 'nat-p6',
      topicTitle: 'Harreman ekologikoak',
      prompt: 'Erleak lorearen nektarra hartzen du eta, aldi berean, lorea polinizatzen du. Zer harreman mota da?',
      hint: 'Bi espezieek ateratzen dute etekina.',
      options: ['Parasitismoa', 'Harraparitza', 'Mutualismoa', 'Lehia'],
      correctIndex: 2,
      explanation: 'Bi espezieak onuradun direnean (+ / +), harremana mutualismoa da.',
    },
  ],
  quiz: [
    {
      id: 'nat-q1',
      prompt: 'Zein dira izaki bizidunen 3 bizi-funtzioak?',
      options: [
        'Arnasketa, igeriketa eta loa',
        'Nutrizioa, harremana eta ugalketa',
        'Fotosintesia, digestioa eta mugimendua',
        'Zelula, ehuna eta organoa',
      ],
      correctIndex: 1,
      explanation: 'Izaki bizidun guztiek nutrizioa, harremana eta ugalketa betetzen dituzte.',
    },
    {
      id: 'nat-q2',
      prompt: 'Zelularen zein organulutan lortzen da energia (arnasketa zelularra)?',
      options: ['Mitokondrian', 'Zelula-paretan', 'Bakuoloan', 'Mintz plasmatikoan'],
      correctIndex: 0,
      explanation: 'Mitokondriak dira zelularen «energia-zentralak» bai animalietan bai landareetan.',
    },
    {
      id: 'nat-q3',
      prompt: 'Zein erreinutan sailkatzen dira algak eta protozooak?',
      options: ['Eubacteria', 'Protista', 'Fungi', 'Plantae'],
      correctIndex: 1,
      explanation: 'Algak (autotrofoak) eta protozooak (heterotrofoak) Protista erreinukoak dira.',
    },
    {
      id: 'nat-q4',
      prompt: 'Zein da geosferaren barruko geruzarik sakonena eta beroena?',
      options: ['Lurrazala', 'Mantua', 'Nukleoa', 'Estratosfera'],
      correctIndex: 2,
      explanation: 'Nukleoa Lurraren erdigunean dago, burdinaz eta nikelez osatua.',
    },
    {
      id: 'nat-q5',
      prompt: 'Lurreko ur guztitik, gutxi gorabehera zenbat da UR GEZA?',
      options: ['%50', '%25', '%2,5', '%78'],
      correctIndex: 2,
      explanation: 'Uraren %97,5 gazia da ozeanoetan; %2,5 bakarrik da ur geza.',
    },
    {
      id: 'nat-q6',
      prompt: 'Zer egiten dute deskonposatzaileek (onddoak eta bakterioak) ekosisteman?',
      options: [
        'Fotosintesia egiten dute',
        'Hildako materia organikoa gatz mineral bihurtzen dute lurzorurako',
        'Belarjaleak ehizatzen dituzte',
        'Ozono-geruza sortzen dute',
      ],
      correctIndex: 1,
      explanation: 'Deskonposatzaileek materia birziklatzen dute landareek berriro erabili ahal izateko.',
    },
    {
      id: 'nat-q7',
      prompt: 'Zein da Urdaibaiko Biosfera Erreserbaren ezaugarri garrantzitsuenetako bat?',
      options: [
        'Basamortu beroa da',
        'Hezegune eta padura babestua da, hegazti migratzaileentzat funtsezkoa',
        'Sumendi aktibo bat du',
        'Gasteizko erdigunean dago',
      ],
      correctIndex: 1,
      explanation: 'Urdaibai (Bizkaia) padura-ekosistema babestua da, hegazti migratzaileen atsedenleku garrantzitsua.',
    },
    {
      id: 'nat-q8',
      prompt: 'Zein geruzatan dago ozono-geruza (izpi ultramoreetatik babesten gaituena)?',
      options: ['Estratosferan', 'Mantuan', 'Hidrosferan', 'Nukleoan'],
      correctIndex: 0,
      explanation: 'Ozono-geruza atmosferako estratosferan dago.',
    },
  ],
  quickRounds: [
    {
      id: 'nat-qr1',
      statement: 'Landare-zelulek mitokondriak eta kloroplastoak dituzte.',
      isTrue: true,
      explanation: 'Egia! Kloroplastoek fotosintesia egiten dute eta mitokondriek energia askatzen dute.',
    },
    {
      id: 'nat-qr2',
      statement: 'Onddoak (perretxikoak) autotrofoak dira, landareak bezala.',
      isTrue: false,
      explanation: 'Tranpa! Onddoak (Fungi) HETEROTROFOAK dira; ez dute fotosintesirik egiten.',
    },
    {
      id: 'nat-qr3',
      statement: 'Atmosferako gas ugariena nitrogenoa da (%78).',
      isTrue: true,
      explanation: 'Egia! Nitrogenoa %78 da eta oxigenoa %21.',
    },
    {
      id: 'nat-qr4',
      statement: 'Eubacteria eta Archaea erreinuak zelula eukariotoak dira, nukleo handiarekin.',
      isTrue: false,
      explanation: 'Tranpa! Eubacteria eta Archaea PROKARIOTOAK dira: ez dute nukleo-mintzik.',
    },
    {
      id: 'nat-qr5',
      statement: 'Zumaiako Flyscha harri sedimentarioz osatutako ondare geologikoa da.',
      isTrue: true,
      explanation: 'Egia! Milioika urteko sedimentazio-geruzak ikusten dira bertan.',
    },
    {
      id: 'nat-qr6',
      statement: 'Biotopoa ekosistema bateko animalia eta landare guztiek osatzen dute.',
      isTrue: false,
      explanation: 'Tranpa! Izaki bizidunak BIOZENOSIA dira; biotopoa ingurune fisikoa da.',
    },
  ],
};
