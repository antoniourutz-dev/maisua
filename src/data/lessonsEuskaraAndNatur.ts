import type { SubjectLessonEnrichment } from '../types/subjects';
import { t2Sections } from './euskaraMaterialT2';
import { t3Sections, t3Writing } from './euskaraMaterialT3';

export const LESSONS_EUSKARA_AND_NATUR: Record<string, SubjectLessonEnrichment> = {
  /* ==================== EUSKARA ETA LITERATURA (4 IKASGAI OSO — EUSKARA HUTSEAN) ==================== */
  'eus-t1': {
    topicId: 'eus-t1',
    objectives: [
      'NOR (izan), NOR-NORK (edun) eta NOR-NORI aditz-sistemak zuzen bereiztea eta jokatzea.',
      'Ergatiboaren (-K) erabilera zehatza menperatzea NOR-NORK esaldietan.',
      'Orainaldia eta lehenaldia zuzen erabiltzea eguneroko esaldietan eta azterketetan.',
    ],
    sections: [
      {
        heading: '1. NOR (izan) eta NOR-NORK (edun): noiz erabili bakoitza?',
        paragraphs: [
          'Euskal aditz laguntzailea aukeratzeko, esaldiaren objektuari begiratu behar zaio. Ekintzak osagarri zuzenik (ZER? edo NOR?) ez badu —adibidez joan, etorri, ibili, eseri, jaiki—, NOR sistema (izan) erabiltzen dugu: «Ni eskolara noa / Ni ikaslea naiz». Kasu horretan subjektuak EZ darama -K marka.',
          'Aldiz, ekintzak objektu zuzena badu (ikusi, erosi, jan, idatzi, hartu…), NOR-NORK sistema (edun) erabili behar da. Hemen ezinbestekoa da ekintza egiten duenari ergatiboa (-K) jartzea: «Nik sagarra jan dut» (singularra: dut) vs. «Nik sagarrak jan ditut» (plurala: ditut). Kontuz: aditzak objektuaren numeroarekin (sagarra/sagarrak) bat egin behar du beti!',
        ],
        callout: {
          label: 'Ergatiboaren urrezko araua (-K)',
          text: 'NOR-NORK aditza dagoenean (dut, duzu, du, dugu, duzue, dute), subjektuak BETI darama -K: Nik, Zuk, Hark, MirenEK, IkasleEK.',
        },
      },
      {
        heading: '2. NOR-NORI sistema eta lehenaldiko aditzak',
        paragraphs: [
          'Ekintza batek NORI gertatzen zaion adierazten duenean (gustatu, ahaztu, erori, hurbildu, iruditu…), NOR-NORI laguntzailea erabiltzen dugu: zait (niri), zaizu (zuri), zaio (hari), zaigu (guri), zaizue (zuei), zaie (haiei). Gustatzen zaiguna plurala bada, -ZKI- tartekatzen da: «Liburuak gustatzen zaizkit».',
          'Lehenaldia sortzeko orainaldiko ereduak aldatzen dira: naiz → nintzen, da → zen, gara → ginen (NOR); dut → nuen, duzu → zenuen, du → zuen, dugu → genuen, ditut → nituen (NOR-NORK).',
        ],
      },
    ],
    referenceTable: {
      title: 'Euskal aditz laguntzaileen taula osoa (Orainaldia eta Lehenaldia)',
      headers: ['Pertsona', 'NOR (Orain / Lehen)', 'NOR-NORK sg. (Orain / Lehen)', 'NOR-NORI (sg. / pl.)'],
      rows: [
        ['Ni / Nik / Niri', 'naiz / nintzen', 'dut / nuen', 'zait / zaizkit'],
        ['Zu / Zuk / Zuri', 'zara / zinen', 'duzu / zenuen', 'zaizu / zaizkizu'],
        ['Hura / Hark / Hari', 'da / zen', 'du / zuen', 'zaio / zaizkio'],
        ['Gu / Guk / Guri', 'gara / ginen', 'dugu / genuen', 'zaigu / zaizkigu'],
        ['Zuek / Zuek / Zuei', 'zarete / zineten', 'duzue / zenuten', 'zaizue / zaizkizue'],
        ['Haiek / Haiek / Haiei', 'dira / ziren', 'dute / zuten', 'zaie / zaizkie'],
      ],
    },
    workedExample: {
      title: 'Esaldi bateko aditza eta ergatiboa aukeratzen urratsez urrats',
      problem: 'Osatu zuzen esaldi hauek: (a) «Atzo Ane___ bi liburu erosi ____» eta (b) «Niri musika-tresnak gustatzen ____».',
      steps: [
        {
          label: '1. urratsa: Aztertu lehen esaldiko aditza (erosi)',
          explanation: '«Erosi» aditzak objektu zuzena du (zer erosi? bi liburu), beraz NOR-NORK sistema eta ergatiboa (-K) behar dira.',
          result: 'Subjektua: Anek (izen berezia, bokalez amaitua → -k).',
        },
        {
          label: '2. urratsa: Begiratu denborari eta objektuaren numeroari',
          explanation: '«Atzo» lehenaldia da eta «bi liburu» plurala da (hark haiek).',
          result: 'Laguntzailea: zituen → «Atzo Anek bi liburu erosi zituen».',
        },
        {
          label: '3. urratsa: Aztertu bigarren esaldia (gustatu)',
          explanation: '«Gustatu» NOR-NORI da (niri). Subjektua «musika-tresnak» plurala denez, -zki- behar du.',
          result: '«Niri musika-tresnak gustatzen zaizkit».',
        },
      ],
      finalAnswer: '(a) Anek ... zituen · (b) zaizkit',
    },
    glossary: [
      { term: 'Ergatiboa (NORK)', definition: 'Aditz iragankorretan ekintza egiten duen subjektuak hartzen duen -k / -ek atzizkia.' },
      { term: 'NOR aditza', definition: 'Objektu zuzenik gabeko aditz sistema (izan: naiz, zara, da…).' },
      { term: 'NOR-NORK aditza', definition: 'Subjektua eta objektu zuzena lotzen dituen sistema (edun: dut, ditut, nuen…).' },
      { term: 'NOR-NORI aditza', definition: 'Ekintzaren hartzailea adierazten duen sistema (zait, zaio, zaizkit…).' },
    ],
    quickCheck: {
      question: 'Zein esaldi dago guztiz ZUZEN euskara batuan?',
      options: [
        'Miren etxera joan du.',
        'Mirenek bi sagar jan ditu.',
        'Miren bi sagar jan ditu.',
        'Niri liburuak gustatzen zait.',
      ],
      correctIndex: 1,
      explanation: '«Jan» NOR-NORK da: subjektuak ergatiboa darama (Mirenek) eta objektua plurala denez «ditu» dagokio.',
    },
  },

  'eus-t2': {
    topicId: 'eus-t2',
    objectives: [
      'Deklinabideko kasu gramatikalak (NOR, NORK, NORI, NOREN) eta leku-kasuak (NON, NONDIK, NORA) bereiztea.',
      'Mugagabea (zenbatzaileekin eta galdetzaileekin), singularra (-a) eta plurala (-ak) zuzen erabiltzea.',
      'Izen berezien eta bizidunen deklinabide-arauak (-r- epentetikoa, -gan) hutsik gabe aplikatzea.',
    ],
    sections: [
      {
        heading: '1. Mugatua (singularra eta plurala) vs. Mugagabea',
        paragraphs: [
          'Euskaraz atzizkiak izen-sintagmaren azken hitzari eransten zaizkio, ez hitz bakoitzari («etxe handian», ez «etxean handian»). Hiru molde bereiziko ditugu: singularra (etxea, etxean), plurala (etxeak, etxeetan) eta mugagabea (zenbat etxe? hiru etxetan, zein etxetan?).',
          'Izen bereziak berezko erreferentziaz erabiltzen dira, artikulurik gabe (Bilbon, Aneri). Izen arruntekin, mugagabea ohikoa da galdetzaileekin eta zenbatzaile zehaztugabeekin: «zein herritan?», «zenbait lagunek». Kopuru jakin bat emateak ez du esan nahi multzoa ezaguna denik: «hiru lagunek deitu dute».',
        ],
        callout: {
          label: 'Kontuz izen berezien bokal eta kontsonanteekin!',
          text: 'Hiri-izenak artikulurik gabe deklinatzen dira erabilera honetan: Bilbon, Bilbora, Bilbotik; Gasteizen, Gasteizera, Gasteiztik. Ez asmatu forma guztiak amaiera bakarretik; zalantzan, begiratu ereduei.',
        },
      },
      {
        heading: '2. Kasu gramatikalak eta leku-kasuak bizidunekin',
        paragraphs: [
          'Kasu gramatikal nagusiak lau dira: NOR (nor/zer?), NORK (nork egin du?), NORI (nori eman dio?) eta NOREN (noren liburua da?). Leku-kasu nagusiak hiru dira: NON (non dago?), NORA (nora doa?) eta NONDIK (nondik dator?).',
          'Pertsona eta animaliekin (bizidunak) leku-kasuak erabiltzean, -GAN atzizkia behar dugu: «medikuarengana noa» (NORA), «lagunarengan konfiantza dut» (NON), «irakaslearengandik ikasi dut» (NONDIK).',
        ],
      },
      ...t2Sections,
    ],
    referenceTable: {
      title: 'Deklinabide kasu nagusien taula (adibidea: mendi)',
      headers: ['Kasua', 'Galdera', 'Mugagabea', 'Singularra', 'Plurala'],
      rows: [
        ['NOR', 'Nor / Zer?', 'mendi', 'mendia', 'mendiak'],
        ['NORK', 'Nork / Zerk?', 'mendik', 'mendiak', 'mendiek'],
        ['NORI', 'Nori / Zeri?', 'mendiri', 'mendiari', 'mendiei'],
        ['NOREN', 'Noren / Zeren?', 'mendiren', 'mendiaren', 'mendien'],
        ['NON', 'Non?', 'menditan', 'mendian', 'mendietan'],
        ['NORA', 'Nora?', 'menditara', 'mendira', 'mendietara'],
        ['NONDIK', 'Nondik?', 'menditatik', 'menditik', 'mendietatik'],
        ['NOREKIN', 'Norekin?', 'mendirekin', 'mendiarekin', 'mendiekin'],
      ],
    },
    workedExample: {
      title: 'Deklinabide kasuak aukeratzen testuinguruan',
      problem: 'Deklinatu zuzen parentesi arteko hitzak: «Gaur (hiru / lagun — NOREKIN) (Gasteiz — NORA) joango gara eta (lagun — NOREN pl.) etxean bazkalduko dugu».',
      steps: [
        {
          label: '1. urratsa: «hiru lagun» + NOREKIN',
          explanation: 'Adibide honetan hiru lagun aipatzen dira, aurrez zehaztu gabekoak; horregatik, hiru lagunekin idatziko dugu.',
          result: 'hiru lagunekin',
        },
        {
          label: '2. urratsa: «Gasteiz» + NORA',
          explanation: 'Gasteiz da helmuga; kasu honetan Gasteizera da NORA forma.',
          result: 'Gasteizera',
        },
        {
          label: '3. urratsa: «lagun» + NOREN plurala',
          explanation: 'NOREN pluralaren atzizkia -en da (ez -aren, hori singularra da).',
          result: 'lagunen etxean',
        },
      ],
      finalAnswer: '«Gaur hiru lagunekin Gasteizera joango gara eta lagunen etxean bazkalduko dugu.»',
    },
    glossary: [
      { term: 'Mugagabea', definition: 'Hemen izen arruntekin aztertuko dugu: zenbait galderatan eta zehaztu gabeko kopuruetan erabiltzen den moldea.' },
      { term: 'NORI kasua', definition: 'Ekintzaren hartzailea adierazten duen kasua (-ri, -ari, -ei).' },
      { term: 'Leku-kasuak', definition: 'Espazioa eta mugimendua adierazten duten kasuak: NON, NORA, NONDIK, NORAINO.' },
      { term: '-GAN atzizkia', definition: 'Bizidunekin leku-kasuak sortzeko erabiltzen den marka (amarengana, irakaslearengan).' },
    ],
    quickCheck: {
      question: 'Aurretik herririk aipatu ez bada, nola esango duzu «en tres pueblos»?',
      options: ['hiru herrian', 'hiru herrietan', 'hiru herritan', 'hiru herriak'],
      correctIndex: 2,
      explanation: 'Hiru herritan formak zehaztu gabeko hiru herri adierazten ditu. Hiru herrietan forma erabil dezakezu aurrez zehaztutako hirurak aipatzeko.',
    },
  },

  'eus-t3': {
    topicId: 'eus-t3',
    objectives: [
      'Euskara batuko ortografia-arau nagusiak menperatzea: H letra, txistukariak (s/z/x, ts/tz/tx) eta A itsatsia.',
      'Lau testu-mota nagusiak (narrazioa, deskribapena, azalpena eta iritzia) egituragatik bereiztea.',
      'Testu-antolatzaileak (hasierakoak, jarraipenekoak, amaierakoak) idazlanetan egoki txertatzea.',
    ],
    sections: [
      {
        heading: '1. Euskara batuko ortografia: H, txistukariak eta A itsatsia',
        paragraphs: [
          'Euskara batuan H letra mutua da Hegoaldean, baina idazterakoan derrigorrezkoa da zenbait hitzetan: zenbaki askotan (hiru, hamar, hogei, ehun), erakusleetan (hau, hori, hura) eta hitz arruntetan (herri, harri, handi, behar, lehen, zahar). Zalantzan, egiaztatu hitz osoa hiztegian.',
          'Txistukariak bi taldetan banatzen dira: igurzkariak (s, z, x) eta afrikatuak (ts, tz, tx). Erreparatu forma osoari: «hitz», «hiztegi», «hots» eta «etxe» ez dira berdin idazten. Bestalde, hitz batzuek A itsatsia dute erroan bertan (gauza, kultura, historia, hizkuntza): «bat» jartzean, ikusi ea a hori mantentzen den. Horregatik «gauza bat» eta «kultura handia» idazten da (ez «gauz bat»).',
        ],
        callout: {
          label: 'A itsatsiaren proba erraza',
          text: 'Jarri «bat» hitzaren atzean: «etxe bat» (ez du A itsatsirik) vs. «gauza bat / makina bat / natura» (badute A itsatsia!).',
        },
      },
      {
        heading: '2. Testu-motak eta testu-antolatzaileak',
        paragraphs: [
          'Testu bat idaztean, helburuaren arabera aukeratzen dugu mota: narrazioak gertaerak kontatzen ditu denboran zehar (hasiera, korapiloa, amaiera); deskribapenak pertsonak, objektuak edo paisaiak nolakoak diren azaltzen du adjektiboekin; azalpen-testuak gai bat argi irakasten du datu objektiboekin; iritzi-testuak (argudiozkoak) ikuspuntu bat defendatzen du arrazoiekin.',
          'Idazlan on batek testu-antolatzaileak behar ditu paragrafoak josteko: hasieran (Lehenik eta behin, Hasteko), ideiak gehitzeko (Gainera, Bestalde), kontrajarpena egiteko (Hala ere, Baina, Aldiz) eta amaitzeko (Azkenik, Laburbilduz, Ondorioz).',
        ],
      },
      ...t3Sections,
      {
        heading: 'Idazketa-lana: ' + t3Writing.title,
        paragraphs: [t3Writing.prompt, ...t3Writing.checklist],
        callout: {
          label: 'Eredua (irakurri zeure bertsioa idatzi ondoren)',
          text: t3Writing.example,
        },
      },
    ],
    referenceTable: {
      title: 'Testu-motak eta antolatzaile erabilgarrienak',
      headers: ['Testu-mota', 'Helburu nagusia', 'Ezaugarri linguistikoak', 'Antolatzaile tipikoak'],
      rows: [
        ['Narrazioa', 'Istorio edo gertaera bat kontatzea', 'Lehenaldiko aditzak, pertsonaiak', 'Behin batean, Gero, Bat-batean, Azkenean'],
        ['Deskribapena', 'Nolakoa den irudikatzea', 'Adjektiboak, leku-aditzondoak', 'Goian, Eskuinean, Horrez gain'],
        ['Azalpena', 'Gai bat objektiboki azaltzea', 'Orainaldia, definizioak, adibideak', 'Hau da, Adibidez, Horregatik'],
        ['Iritzia / Argudioa', 'Iritzi bat arrazoiekin defendatzea', 'Argudioak, 1. pertsona, lokailuak', 'Nire ustez, Gainera, Hala ere, Ondorioz'],
      ],
    },
    workedExample: {
      title: 'Testu labur baten zuzenketa ortografikoa eta egituraketa',
      problem: 'Aurkitu eta zuzendu 4 akats testu honetan: «Gaur erri andi batera joan gara. Kultura asko ikasi dugu eta gauz politak ikusi ditugu. Hala ere, oso pozik itzuli gara».',
      steps: [
        {
          label: '1. urratsa: H letraren akatsak',
          explanation: '«Herri» eta «handi» hitzek H daramate hasieran.',
          result: 'erri andi → herri handi',
        },
        {
          label: '2. urratsa: A itsatsia berreskuratu',
          explanation: '«Gauza» hitzak A itsatsia du, beraz plurala «gauzak» da, eta adjektiboarekin «gauza politak».',
          result: 'gauz politak → gauza politak',
        },
        {
          label: '3. urratsa: Antolatzaile egokia aukeratu',
          explanation: '«Hala ere» kontrajarpena adierazteko da, baina pozik itzultzea ondorio positiboa da.',
          result: 'Hala ere → Horregatik / Ondorioz',
        },
      ],
      finalAnswer: '«Gaur herri handi batera joan gara. Kultura asko ikasi dugu eta gauza politak ikusi ditugu. Ondorioz, oso pozik itzuli gara.»',
    },
    glossary: [
      { term: 'A itsatsia', definition: 'Hitzaren berezko amaierako -a bokala, inoiz kentzen ez dena (gauza, eliza, hizkuntza).' },
      { term: 'Txistukariak', definition: 'Euskarazko s/z/x (igurzkariak) eta ts/tz/tx (afrikatuak) soinuak.' },
      { term: 'Testu-antolatzailea', definition: 'Paragrafoak eta ideiak logikoki lotzen dituen hitza edo esapidea (Gainera, Hala ere, Azkenik).' },
      { term: 'Narrazioaren korapiloa', definition: 'Istorioaren erdiko atala, gatazka edo arazo nagusia garatzen den unea.' },
    ],
    quickCheck: {
      question: 'Zein hitz-bikote dago ZUZEN idatzita H eta A itsatsiari dagokionez?',
      options: ['erri / gauz bat', 'herri / gauza bat', 'herri / gauz bat', 'erri / gauza bat'],
      correctIndex: 1,
      explanation: '«Herri» H-rekin idazten da, eta «gauza» hitzak A itsatsia gordetzen du («gauza bat»).',
    },
  },

  'eus-t4': {
    topicId: 'eus-t4',
    objectives: [
      'Euskal ahozko literatura, mitologiako pertsonaia nagusiak eta lehen euskal liburua (1545) ezagutzea.',
      'Bertsolaritzaren oinarrizko arauak (neurria, errima, oinak, doinua) eta zortziko txikia/handia bereiztea.',
      'Euskara batua, Euskaltzaindiaren lana (1918) eta euskalki nagusiak ulertzea.',
    ],
    sections: [
      {
        heading: '1. Euskalkiak, Euskara Batua eta Lehen Euskal Liburua',
        paragraphs: [
          'Euskarak aberastasun handia du lurraldearen arabera: Koldo Zuazoren sailkapenaren arabera bost euskalki nagusi bereizten dira (mendebaldekoa/bizkaiera, erdialdekoa/gipuzkera, nafarrera, nafar-lapurtera eta zuberera). Euskalki guztiak balio berekoak dira eta ahozko ondarea aberasten dute.',
          'Euskaldun guztiok erraz elkar ulertzeko, Euskaltzaindiak (1918an sortua) Euskara Batua adostu zuen 1968ko Arantzazuko Batzarrean (Koldo Mitxelenaren gidaritzapean). Literatura idatziari dagokionez, euskaraz inprimatutako lehen liburua Bernart Etxepareren «Linguae Vasconum Primitiae» (1545) da, «Contrapas» poema ospetsuarekin («Heuscara, ialgi hadi plazara»).',
        ],
        callout: {
          label: 'Bi data ezinbesteko',
          text: '1545: Bernart Etxepare (lehen euskal liburua) · 1968: Arantzazuko Batzarra (Euskara Batuaren oinarriak).',
        },
      },
      {
        heading: '2. Euskal Mitologia eta Bertsolaritza',
        paragraphs: [
          'Ahozko tradizioak belaunaldiz belaunaldi gorde ditu euskal mitologiako ipuinak: Mari da naturaren eta Anbotoko haitzuloaren jainkosa nagusia; Basajaun basoen eta artaldeen zaindaria; Lamiak erreka bazterretan bizi diren izakiak (ahate-oindunak eta urrezko orrazidunak); Tartalo begi bakarreko erraldoia; eta Olentzero neguaren solstizioko ikazkina.',
          'Bertsolaritza bat-batean, errimaz eta neurriz abestutako poesia da. Bertso batek doinua, neurria (silaba kopurua) eta errima (puntuetako azken soinuen berdintasuna) ditu. Bi neurri klasikoenak Zortziko Handia (10/8 silaba, 4 punturekin) eta Zortziko Txikia (7/6 silaba, 4 punturekin) dira. Kontuz: bertso berean ezin da oin (hitz) bera bi aldiz errepikatu (potoa deitzen zaio akats horri!).',
        ],
      },
    ],
    referenceTable: {
      title: 'Euskal Kultura, Mitologia eta Bertsolaritzaren Gida',
      headers: ['Elementua', 'Deskribapen zehatza', 'Gako-datua'],
      rows: [
        ['Linguae Vasconum Primitiae', 'Euskaraz inprimatutako lehen liburua', 'Bernart Etxepare · 1545'],
        ['Euskaltzaindia & Batua', 'Euskararen akademia eta eredu bateratua', '1918an sortua · 1968 Arantzazu'],
        ['Zortziko Handia', '8 lerroko bertsoa (4 errima-puntu)', '10 / 8 silabako lerro txandakatuak'],
        ['Zortziko Txikia', '8 lerroko bertso arinagoa (4 puntu)', '7 / 6 silabako lerro txandakatuak'],
        ['Potoa', 'Bertso berean oin (hitz) bera errepikatzea', 'Bertsolaritzan saihestu beharreko akatsa'],
        ['Mari / Basajaun / Lamiak', 'Euskal mitologiako izaki nagusiak', 'Anboto · Basoak · Errekak'],
      ],
    },
    workedExample: {
      title: 'Bertso-kopla baten neurria eta errima aztertzen',
      problem: 'Aztertu kopla txiki hau: «Euskara dugu altxor (7) / bihotzean gorde (6A) / lagunekin mintzatuz (7) / bizi gara libre (6A)».',
      steps: [
        {
          label: '1. urratsa: Zenbatu lerro bakoitzeko silabak',
          explanation: 'Eus-ka-ra du-gu al-txor (7) · bi-ho-tze-an gor-de (6).',
          result: '7 / 6 silabako egitura → Kopla txikia / Zortziko txikiaren oinarria.',
        },
        {
          label: '2. urratsa: Identifikatu errima-oinak',
          explanation: 'Lerro bikoitien amaierari begiratzen diogu: «gor-de» eta «li-bre».',
          result: 'Bokal-errima (asonantea / -e) eta bi oin desberdin → ez dago potorik!',
        },
      ],
      finalAnswer: 'Neurria 7/6 da, oinak «gorde / libre» dira eta ez du potorik.',
    },
    glossary: [
      { term: 'Euskalkia', definition: 'Euskarak lurralde bakoitzean hartzen duen aldaera geografikoa (bizkaiera, gipuzkera, nafarrera…).' },
      { term: 'Potoa', definition: 'Bertso berean esanahi bereko errima-hitza (oina) bi aldiz erabiltzearen akatsa.' },
      { term: 'Zortziko Handia', definition: '10 eta 8 silabako lerro txandakatuz osatutako 8 lerroko bertso klasikoa.' },
      { term: 'Ahozko tradizioa', definition: 'Idatzi gabe, ahoz aho belaunaldiz belaunaldi transmititu diren ipuin, kanta eta bertsoak.' },
    ],
    quickCheck: {
      question: 'Zer da «potoa» bertsolaritzan?',
      options: [
        'Bertsoa doinu azkarrean abestea',
        'Errima-hitz (oin) bera bi aldiz errepikatzea bertso berean',
        'Zortziko Handia 10/8 silabatan egitea',
        'Gai-jartzaileak gaia aukeratzea',
      ],
      correctIndex: 1,
      explanation: 'Potoa bertso berean esanahi bereko oina errepikatzea da, eta bertsolariek beti saihesten dute.',
    },
  },

  /* ==================== NATUR ZIENTZIAK — BIOLOGIA ETA GEOLOGIA (4 IKASGAI OSO — EUSKARAZ) ==================== */
  'nat-t1': {
    topicId: 'nat-t1',
    objectives: [
      'Metodo zientifikoaren 5 pausoak eta laborategiko mikroskopioaren erabilera ezagutzea.',
      'Zelula prokariotoa, animalia-zelula eukariotoa eta landare-zelula eukariotoa xehetasunez bereiztea.',
      'Izaki bizidun guztien 3 bizi-funtzioak (nutrizioa, harremana eta ugalketa) azaltzea.',
    ],
    sections: [
      {
        heading: '1. Metodo zientifikoa eta izaki bizidunen 3 bizi-funtzioak',
        paragraphs: [
          'Zientzialariek natura ikertzeko metodo zientifikoa erabiltzen dute bost pausotan: behaketa, galdera planteatzea, hipotesia egitea, esperimentazioa (aldagai bakarra aldatuz) eta ondorioak ateratzea. Izaki bizidun guztiek bi ezaugarri dituzte amankomunean: zelulaz osatuta daude eta hiru bizi-funtzio betetzen dituzte.',
          'Nutrizioaren bidez materia eta energia lortzen dituzte: autotrofoek (landareek, algek) beren elikagaia sortzen dute fotosintesiaren bidez; heterotrofoek (animaliek, onddoek) beste izaki bizidun batzuetatik hartzen dute. Harremanaren bidez inguruneko estimuluak jaso eta erantzuten dute. Ugalketaren bidez (sexugabea edo sexuala) ondorengoak sortzen dituzte.',
        ],
        callout: {
          label: 'Fotosintesiaren ekuazio laburra',
          text: 'Ura + CO₂ + Eguzki-argia (kloroplastoetan) → Glukosa (elikagaia) + Oxigenoa (O₂).',
        },
      },
      {
        heading: '2. Zelula prokariotoa vs. eukariotoa (animalia eta landarea)',
        paragraphs: [
          'Zelula bizitzaren unitate anatomiko eta funtzional txikiena da. Zelula prokariotoek (bakterioak eta arkeoak) EZ dute nukleo-mintzik: beren DNA zitoplasman aske dago. Aldiz, zelula eukariotoek (protistak, onddoak, landareak eta animaliak) nukleo definitua dute mintz batez inguratuta eta organulu konplexuak (mitokondrioak arnasketa zelularrerako, erribosomak proteinak egiteko…).',
          'Landare-zelula askok zelulosazko pareta eta bakuolo zentral handia dituzte. Fotosintesia egiten duten landare-zeluletan kloroplastoak ere badaude; tipularen erraboileko epidermisaren zelulek, adibidez, normalean ez dute kloroplasto ikusgarririk.',
        ],
      },
      {
        heading: '3. Ikusten dudana eta ondorioztatzen dudana',
        paragraphs: [
          'Mikroskopioko irudi batean ertz zuzenak eta gelaxka itxurako egitura errepikatuak ikusten badituzu, hori behaketa bat da. Irudia tipularen epidermisarena dela esatea, aldiz, ondorio bat da. Pareta zurrunaren itxurak ondorioa babesten du, baina ez du frogatzen zein landaretatik datorren lagina. Laginaren etiketak edo iturri ezaguneko beste lagin batekin egindako alderaketak zalantza argitzen lagunduko lukete.',
          'Zelulak alderatzean, ez nahastu forma eta tamaina. Irudi bateko zelula handiagoa dirudi handitze handiagoarekin ikusi delako. Erabili eskala-barra: barrak 20 µm adierazten baditu eta zelularen luzeran lau aldiz sartzen bada, zelulak 80 µm inguru ditu. Eskala ez da irudiaren bereizmena: elkarrengandik oso hurbil dauden bi egitura puntu bakar gisa ager litezke.',
          'Nukleoa ez ikusteak ez du berez prokariotoa dela frogatzen. Baliteke lagina lausotuta egotea edo nukleoa inguruarekiko kontraste txikikoa izatea. Alderatu fokua eta argiztapena, eta begiratu ea lagin ezagun batean antzeko baldintzetan nukleoa bereizten den. «Ez dut ikusi» eta «ez dago» ez dira gauza bera.',
        ],
        callout: {
          label: 'Behaketa, ebidentzia eta muga',
          text: 'Idatzi hiru esaldi: zer ikusi duzu? Zein azalpenek egiten du bat horrekin? Zer datu falta zaizu ondorioa sendotzeko?',
        },
      },
      {
        heading: '4. Hipotesi bat bidezko alderaketa batekin probatzea',
        paragraphs: [
          'Bi ontzitan mota bereko haziak jarri dituzu. Batean ur gehiago bota duzu, eta, gainera, leiho ondoan utzi duzu. Hazi gehiago ernatu badira, ezin duzu jakin aldeak urarekin edo beste kokapeneko argi eta tenperaturarekin zerikusirik duen. Uraren eragina aztertzeko, beste baldintzak berdindu. Zehaztu zenbat egun behatuko dituzun eta zein seinalerekin esango duzun hazia ernatu dela.',
          'Errepikapenek zorizko aldeak antzematen laguntzen dute. Ontzi berean hamar hazi edukitzea ez da hamar ontzi bereizi edukitzearen gauza bera: ontzi bakarrean hezetasuna eta baldintza berak partekatzen dituzte. Emaitza laburbiltzean, eman batezbestekoa eta aipatu ontzi guztietan antzeko joera ageri den. Ondorioa saiakeraren baldintzetara mugatu.',
        ],
      },
    ],
    referenceTable: {
      title: 'Zelula-moten konparazio-taula osoa',
      headers: ['Egitura / Organulua', 'Prokariotoa (Bakterioa)', 'Animalia Eukariotoa', 'Landare Eukariotoa'],
      rows: [
        ['Nukleo-mintza', 'Ez (DNA zitoplasman)', 'Bai (nukleo barruan)', 'Bai (nukleo barruan)'],
        ['Mitokondrioak (energia)', 'Ez', 'Bai', 'Bai'],
        ['Zelula-pareta', 'Bakterio askotan (peptidoglikanoa)', 'Ez', 'Bai (zelulosa)'],
        ['Kloroplastoak (fotosintesia)', 'Ez', 'Ez', 'Fotosintesia egiten dutenetan'],
        ['Bakuoloak', 'Ez', 'Txikiak eta ugariak', 'Oso handia (erdi-erdian)'],
      ],
    },
    workedExample: {
      title: 'Zelula bat mikroskopioan identifikatzen urratsez urrats',
      problem: 'Mikroskopio optikoan zelula berde, angeluzuzen, pareta lodi eta nukleo ikusgaia duen lagin bat ikusten duzu. Zer zelula-mota da?',
      steps: [
        {
          label: '1. urratsa: Nukleoa ikusten da?',
          explanation: 'Nukleo definitua duenez, ezin da prokariotoa izan.',
          result: 'Zelula EUKARIOTOA da.',
        },
        {
          label: '2. urratsa: Begiratu koloreari eta pareta lodiari',
          explanation: 'Kolore berdea kloroplastoen klorofilari dagokio, eta forma angeluzuzena zelula-pareta zurrunari.',
          result: 'Landare-zelula eukariotoa da (nutrizio autotrofoa).',
        },
      ],
      finalAnswer: 'Landare-zelula eukariotoa da (nukleoa + kloroplastoak + zelula-pareta).',
    },
    glossary: [
      { term: 'Mitokondrioa', definition: 'Arnasketa zelularraren bidez zelularentzako energia sortzen duen organulua.' },
      { term: 'Kloroplastoa', definition: 'Landare-zeluletan klorofila gordetzen duen eta fotosintesia egiten duen organulua.' },
      { term: 'Nutrizio autotrofoa', definition: 'Materia ez-organikotik eta argitik elikagai propioa sortzeko gaitasuna.' },
      { term: 'Prokariotoa', definition: 'Nukleo-mintzik gabeko zelula sinple eta zaharrena (bakterioak eta arkeoak).' },
    ],
    quickCheck: {
      question: 'Landare-ehun berde tipikoa eta animalia-ehun tipikoa alderatuz, zein hiru egitura dira landare-zelularen bereizgarriak?',
      options: [
        'Nukleoa, mitokondrioa eta mintz plasmatikoa',
        'Zelula-pareta, kloroplastoak eta bakuolo handia',
        'Erribosomak, DNA eta zitoplasma',
        'Flageloa, nukleoa eta lisosomak',
      ],
      correctIndex: 1,
      explanation: 'Ehun berde tipikoan, paretak euskarria ematen du, kloroplastoek fotosintesia egiten dute eta bakuolo zentralak ura eta beste substantzia batzuk gordetzen ditu.',
    },
  },

  'nat-t2': {
    topicId: 'nat-t2',
    objectives: [
      '77/2023 Dekretuko 6 Erreinuak (Eubacteria, Archaea, Protista, Fungi, Plantae, Animalia) zuzen sailkatzea.',
      'Ornodunen 5 taldeak eta ornogabe nagusiak bereiztea, baita landare hazidun eta hazigabeak ere.',
      'Espeziearen kontzeptua eta biodibertsitatearen garrantzia ulertzea.',
    ],
    sections: [
      {
        heading: '1. Izaki bizidunen 6 Erreinuak (77/2023 Dekretua)',
        paragraphs: [
          'Gaur egungo biologiak eta Euskadiko 77/2023 Dekretuak izaki bizidunak 6 erreinutan sailkatzen dituzte. Prokariotoak bi erreinutan banatzen dira: Eubacteria (bakterio arruntak, gure hesteetako flora edo jogurtekoak) eta Archaea (muturreko inguruneetan —ur bero, gatzaga edo sumendietan— bizi diren prokarioto zaharrak).',
          'Beste lau erreinuak eukariotoak dira: Protista (zelulabakarrak edo zelulaniztun sinpleak: protozoo heterotrofoak eta alga autotrofoak), Fungi (onddoak, legamiak eta lizunak: heterotrofo deskonposatzaileak, EZ dute fotosintesirik egiten!), Plantae (landare autotrofo zelulaniztunak, ehunekin) eta Animalia (animalia heterotrofo zelulaniztunak, mugikortasunarekin).',
        ],
        callout: {
          label: 'Azterketako tranpa klasikoa: Onddoak (Fungi)',
          text: 'Perretxikoak eta onddoak EZ dira landareak! Ez dute klorofilarik eta heterotrofoak dira (materia organikoa deskonposatzen dute).',
        },
      },
      {
        heading: '2. Ornodunak, ornogabeak eta landareen sailkapena',
        paragraphs: [
          'Animalien erreinua bitan banatzen da: ornogabeak (bizkarrezurrik gabe: artropodoak, moluskuak, anelidoak, ekinodermoak, knidarioak eta poriferoak) eta ornodunak (bizkarrezurra dutenak, 5 talde: arrainak, anfibioak, narrastiak, hegaztiak eta ugaztunak).',
          'Landareak bi talde handitan sailkatzen dira: hazirik gabekoak (goroldioak/briofitoak eta iratzeak/pteridofitoak, esporen bidez ugaltzen direnak) eta hazidunak: gimnospermoak (pinuak, hazia biluzik pinaburuetan) eta angiospermoak (haritza, sagarrondoa: lorea eta fruitua dituzte).',
        ],
      },
    ],
    referenceTable: {
      title: '6 Erreinuen taula konparatiboa (77/2023 Dekretua)',
      headers: ['Erreinua', 'Zelula-mota', 'Antolaketa', 'Nutrizioa', 'Adibideak'],
      rows: [
        ['Eubacteria', 'Prokariotoa', 'Zelulabakarra', 'Autotrofoa / Heterotrofoa', 'Lactobacillus, E. coli'],
        ['Archaea', 'Prokariotoa', 'Zelulabakarra', 'Autotrofoa / Heterotrofoa', 'Arkeo termofilo eta halofiloak'],
        ['Protista', 'Eukariotoa', 'Zelulabakarra / sinplea', 'Autotrofoa (algak) / Heterotrofoa', 'Ameba, paramezioa, itsas algak'],
        ['Fungi', 'Eukariotoa', 'Zelulabakarra / zelulaniztuna', 'Heterotrofoa (deskonposatzailea)', 'Onddo beltza, legamia, lizuna'],
        ['Plantae', 'Eukariotoa', 'Zelulaniztuna (ehunak)', 'Autotrofoa (fotosintesia)', 'Haritza, goroldioa, iratzea'],
        ['Animalia', 'Eukariotoa', 'Zelulaniztuna (organoak)', 'Heterotrofoa', 'Latxa ardia, putrea, izokina'],
      ],
    },
    workedExample: {
      title: 'Bi izaki bizidun sailkatzen urratsez urrats',
      problem: 'Sailkatu erreinuz eta taldez: (a) Euskal basoetako onddo beltza (Boletus edulis) eta (b) Urdaibaiko lertxun hauskara.',
      steps: [
        {
          label: '1. urratsa: Aztertu onddo beltza',
          explanation: 'Zelula eukariotoak ditu, zelulaniztuna da, ez du mugimendurik baina EZ du fotosintesirik egiten.',
          result: 'Fungi erreinua (onddo heterotrofo deskonposatzailea).',
        },
        {
          label: '2. urratsa: Aztertu lertxun hauskara',
          explanation: 'Eukarioto zelulaniztun heterotrofoa da, lumak, hegoak, birikak eta barne-bizkarrezurra ditu.',
          result: 'Animalia erreinua → Ornoduna → Hegaztia.',
        },
      ],
      finalAnswer: '(a) Fungi erreinua · (b) Animalia erreinua (ornodun hegaztia).',
    },
    glossary: [
      { term: 'Archaea', definition: 'Muturreko baldintzetan bizitzeko gai diren prokarioto zaharren erreinua.' },
      { term: 'Espeziea', definition: 'Elkarrekin ugaldu eta ondorengo ugalkorrak sor ditzaketen banakoen multzoa.' },
      { term: 'Angiospermoa', definition: 'Lorea eta hazia babesten duen fruitua garatzen duen landarea (haritza, pagoa).' },
      { term: 'Ornoduna', definition: 'Barne-eskeletoa eta bizkarrezurra duen animalia (5 klase: arrainak, anfibioak, narrastiak, hegaztiak, ugaztunak).' },
    ],
    quickCheck: {
      question: 'Zein bi erreinu daude zelula PROKARIOTOZ osatuta 77/2023 Dekretuan?',
      options: ['Protista eta Fungi', 'Eubacteria eta Archaea', 'Plantae eta Protista', 'Archaea eta Fungi'],
      correctIndex: 1,
      explanation: 'Eubacteria eta Archaea dira prokariotoen (nukleo-mintzik gabe) bi erreinuak; gainerako 4ak eukariotoak dira.',
    },
  },

  'nat-t3': {
    topicId: 'nat-t3',
    objectives: [
      'Lurraren barne-geruzak (lurrazala, mantua, nukleoa) eta 4 geosistemak bereiztea.',
      'Mineralen propietateak (Mohs gogortasun-eskala) eta harrien zikloko 3 harri-motak azaltzea.',
      'Zumaiako Flyscharen (Euskal Kostaldeko Geoparkea) balio geologikoa ulertzea.',
    ],
    sections: [
      {
        heading: '1. Lurraren barne-egitura eta 4 geosistemak',
        paragraphs: [
          'Lurra lau geruza handik osatzen dute: geosfera (zati harritsu solidoa), hidrosfera (ur guztia: ozeanoak, ibaiak, glaziarrak), atmosfera (gasezko geruza: %78 nitrogenoa, %21 oxigenoa) eta biosfera (bizitza guztia).',
          'Geosferaren barrualdean hiru geruza nagusi daude: lurrazala (kanpoko azal mehea, kontinentala eta ozeanikoa), mantua (erdiko geruza beroa, magma sortzen den lekua) eta nukleoa (burdinaz eta nikelez osatua; kanpoko nukleoa likidoa da eta barnekoa solidoa presio handiagatik).',
        ],
        callout: {
          label: 'Atmosferako gasen proportzioa',
          text: 'Airea EZ da oxigeno hutsa: %78 nitrogenoa (N₂), %21 oxigenoa (O₂) eta %1 beste gas batzuk (argona, CO₂…).',
        },
      },
      {
        heading: '2. Harrien zikloa eta Zumaiako Flyscha',
        paragraphs: [
          'Mineralak materia ez-organiko puru eta naturalak dira (beren gogortasuna Mohs eskalan neurtzen da: 1 talkoa, 10 diamantea). Harriak mineral batez edo gehiagoz osatuta daude, eta hiru taldetan sailkatzen dira jatorriaren arabera: magmatikoak (magma hoztean: granitoa, basaltoa), sedimentarioak (sedimentuak metatzean eta trinkotzean, fosilak gorde ditzakete: kareharria, hareharria) eta metamorfikoak (beste harri batzuk presio eta tenperatura altuz eraldatzean: marmola, arbela).',
          'Euskadin altxor geologiko mundiala dugu: Zumaiako eta Debako Flyscha (UNESCO Geoparkea). Milioika urtez itsas hondoan pilatutako geruza sedimentario gogor eta bigunak dira, eta bertan dago K/Pg muga (duela 66 milioi urte dinosauroak desagerrarazi zituen meteoritoaren arrastoa!).',
        ],
      },
    ],
    referenceTable: {
      title: 'Harrien zikloko 3 harri-mota nagusiak',
      headers: ['Harri-mota', 'Nola sortzen da?', 'Ezaugarria', 'Adibideak'],
      rows: [
        ['Magmatikoak (igneoak)', 'Magma edo laba hoztu eta solidotzean', 'Kristalak (plutonikoak) edo poroak (bolkanikoak)', 'Granitoa, basaltoa, pumita'],
        ['Sedimentarioak', 'Sedimentuen pilaketa eta trinkotzea', 'Geruzak (estratuak) eta FOSILAK', 'Kareharria, hareharria, flyscha'],
        ['Metamorfikoak', 'Presio eta tenperatura handiak (urtu gabe)', 'Orriak (foliazioa) edo gogortasun handia', 'Marmola (kareharritik), arbela'],
      ],
    },
    workedExample: {
      title: 'Harri-lagin bat identifikatzen laborategian',
      problem: 'Debako itsaslabarrean geruza paraleloak eta ammonite baten fosila dituen harri grisa aurkitu duzu. Zein harri-mota da eta zergatik?',
      steps: [
        {
          label: '1. urratsa: Bilatu geruzak eta fosilak',
          explanation: 'Fosilak itsas edo aintzira hondoetako sedimentuek organismoak estaltzean baino ez dira gordetzen.',
          result: 'Magmak eta metamorfismo bortitzak fosilak suntsitzen dituzte.',
        },
        {
          label: '2. urratsa: Sailkatu harria',
          explanation: 'Geruzak (estratuak) + fosilak = harri sedimentarioaren zigilu ziurra.',
          result: 'Harri sedimentarioa (Euskal Geoparkeko flyscheko kareharri/tuparria).',
        },
      ],
      finalAnswer: 'Harri sedimentarioa da, estratuak eta ammonite fosila gordetzen dituelako.',
    },
    glossary: [
      { term: 'Flyscha', definition: 'Itsas hondoan pilatutako harri sedimentario gogor eta bigunen geruza txandakatuen segida.' },
      { term: 'Mohs eskala', definition: 'Mineralen gogortasuna 1etik (talkoa) 10era (diamantea) neurtzen duen eskala.' },
      { term: 'Geosfera', definition: 'Lurraren zati harritsu solidoa: lurrazala, mantua eta nukleoa.' },
      { term: 'Metamorfismoa', definition: 'Harri bat presio eta tenperatura altuen eraginez —urtu gabe— beste harri bihurtzeko prozesua.' },
    ],
    quickCheck: {
      question: 'Zein harri-motatan aurki ditzakegu fosilak eta geruza sedimentarioak (Zumaiako Flyschean bezala)?',
      options: ['Harri magmatiko plutonikoetan', 'Harri sedimentarioetan', 'Nukleo likidoan', 'Basalto bolkanikoan'],
      correctIndex: 1,
      explanation: 'Fosilak harri sedimentarioetan gordetzen dira, sedimentuek izaki bizidunen hondarrak poliki estaltzen dituztelako.',
    },
  },

  'nat-t4': {
    topicId: 'nat-t4',
    objectives: [
      'Ekosistema baten osagaiak (biotopoa + biozenosia) eta maila trofikoak zuzen bereiztea.',
      'Elika-kateak eta elika-sareak interpretatzea Euskadiko ekosistemetan (Urdaibai, Gorbeia, Aralar).',
      'Osasun Bakarra (One Health) ikuspegia azaltzea: pertsonen, animalien eta ekosistemen osasunaren lotura.',
    ],
    sections: [
      {
        heading: '1. Biotopoa, biozenosia eta elika-kateak',
        paragraphs: [
          'Ekosistema bat bi osagairen batura da: biotopoa (ingurune fisiko bizigabea: argia, tenperatura, ura, lurzorua, harriak) eta biozenosia (bertan bizi diren izaki bizidun guztien komunitatea) + haien arteko harremanak.',
          'Energia elika-kateen bidez igarotzen da. Katearen arabera, hainbat janari-maila daude: (1) Ekoizleak —landareak eta algak—, fotosintesiarekin materia organikoa sortzen dutenak; (2) Kontsumitzaileak —lehen mailako belarjaleak (oreina, untxia), bigarren mailako haragijaleak (azeria) eta hirugarren mailako harrapariak (arranoa)—; eta (3) Deskonposatzaileak —bakterioak eta onddoak—, hondar organikoak deskonposatu eta mantenugaiak ingurunera askatzen dituztenak.',
        ],
        callout: {
          label: 'Gezien noranzkoa elika-katean',
          text: 'Geziak (→) «nork jaten duen» edo energiaren noranzkoa adierazten du: Belarra → Untxia → Azeria (energia belarretik untxira doa).',
        },
      },
      {
        heading: '2. Euskadiko ekosistemak eta Osasun Bakarra (One Health)',
        paragraphs: [
          'Euskadin ekosistema aberats eta babestuak ditugu: Urdaibaiko Biosfera Erreserba (padurak, itsas hegazti migratzaileak), Gorbeia eta Aralarko pagadiak eta hariztiak, eta Arabako hegoaldeko giro mediterraneoa. Espezie inbaditzaileek (liztor asiarra, pampako luma-belarra) eta kutsadurak oreka ekologikoa arriskuan jartzen dute.',
          '77/2023 Dekretuak «Osasun Bakarra» (One Health) ikuspegia nabarmentzen du: gizakien osasuna, animalien osasuna eta ingurumenaren osasuna elkarri lotuta daude. Ur kutsatuak, baso-soiltzeak edo klima-aldaketak zuzenean eragiten diete biodibertsitateari eta gure osasunari.',
        ],
      },
      {
        heading: '3. Kate batetik sare batera: hipotesiek mugak dituzte',
        paragraphs: [
          'Elika-kate batek lotura batzuk nabarmentzen ditu, baina sare batean organismo batek elikagai edo harrapari bat baino gehiago izan ditzake. Belarra → untxia eta haziak → sagua bi bide dira. Azeriak bi animalia horiek jaten baditu, bi gezi iritsiko zaizkio. Untxiak gutxituz gero, sareak erakusten du badagoela beste elikagai bat; ez du esaten azeriak zenbat sagu jango dituen.',
          'Eredu batean aurreikuspen bat egiteko, esan zer mantentzen duzun konstante. Harrapari bat gutxitzean, harrapakina ugaritu liteke epe laburrean baldin eta elikagaia ez bada mugatzailea eta beste harraparien eragina antzekoa bada. Baina lehorteak elikagaia urritzen badu, harrapakina gutxitu ere egin daiteke. Sarearen marrazkiak azalpen bat probatzeko balio du, ez populazioaren neurketa ordezkatzeko.',
          'Bereizi materia eta energia. Deskonposatzaileek hosto hiletako materia eraldatzen dute, eta mantenugaiak berriro egon daitezke landareen eskura. Energia, aldiz, ez da begizta berean itzultzen: organismoek erabiltzen dute eta zati bat bero gisa barreiatzen da. Horregatik eguzki-argia bezalako energia-sarrera bat behar da.',
        ],
      },
      {
        heading: '4. Salburua: ebidentziak eta erabakiak',
        paragraphs: [
          'Atariak azaltzen duenez, Salburuko hezegunean oreinak sartu zituzten landaredia kontrolatzeko. Sare sinple batean, landareetatik oreinetara doa gezia. Hala ere, landaredia aldatzen ikusteak ez du berez frogatzen zenbatekoa den oreinen eragina. Ur-maila, urtaroa edo lursail bakoitzeko hasierako landaredia ere desberdinak izan daitezke.',
          'Ikasgelako simulazioa, ez Salburuan egindako neurketa: lurzati batean oreinak sar daitezke; bestea hesituta dago. Hasieran, bi lursailetan, lurzoruaren % 60 dago landarez estalita. Amaieran, sarbidea duen lurzatian % 40 da, eta hesitutakoan % 55. Alboa begiratzeaz gain, alderatu bien aldaketa: 20 eta 5 ehuneko-puntu, hurrenez hurren. Aldea bat dator oreinen eraginarekin, baina bi lursail ez dira nahikoak kausa ziurtatzeko.',
          'Ondorio sendoago baterako, neurketa-egun eta azalera berdinak erabili, hainbat lurzati alderatu eta ur-maila edo itzala ere erregistratu. Kudeaketa-proposamen bat aukeratzerakoan, esan zein emaitza espero duzun eta nola neurtuko duzun. Ez hartu landare-estaldura mota guztietako biodibertsitatearen ordezkotzat: landare-espezieen kopurua ere neurtu beharko zenuke galdera hori bada.',
        ],
        callout: {
          label: 'Egiaztatu neurria',
          text: 'Ehunekoak mailak dira; ehuneko-puntuak bi mailen arteko aldea dira. Konparatu aldi bera eta neurketa bera.',
        },
      },
    ],
    referenceTable: {
      title: 'Maila trofikoak eta Euskadiko ekosistema adibideak',
      headers: ['Maila / Osagaia', 'Funtzioa ekosisteman', 'Adibidea Euskadin (Gorbeia / Urdaibai)'],
      rows: [
        ['Biotopoa', 'Faktore abiotikoak (bizigabeak)', 'Euria, kareharria, padurako ur gazikara'],
        ['Ekoizleak', 'Fotosintesia (energia eguzkitik)', 'Pagoa, haritza, padurako ihia eta algak'],
        ['1. mailako kontsumitzaileak', 'Belarjaleak (ekoizleak jaten dituzte)', 'Oreina, urtxintxa, padurako karramarroa'],
        ['2./3. mailako kontsumitzaileak', 'Haragijaleak / harrapariak', 'Azeria, hontz zuria, lertxun hauskara'],
        ['Deskonposatzaileak', 'Materia birziklatu lurzorura', 'Onddoak (Fungi) eta lurzoruko bakterioak'],
      ],
    },
    workedExample: {
      title: 'Oreka ekologikoaren azterketa elika-kate batean',
      problem: 'Gorbeiako elika-kate honetan: «Haritz-ezkurra → Urtxintxa → Lepahoria». Zer iragartzen du eredu sinpleak lepahoriak gutxituz gero, epe laburrean elikagaia eta beste harraparien presioa antzekoak badira?',
      steps: [
        {
          label: '1. urratsa: Identifikatu maila bakoitza',
          explanation: 'Haritza = ekoizlea; Urtxintxa = 1. kontsumitzailea (belarjalea); Lepahoria = 2. kontsumitzailea (harraparia).',
          result: 'Katean agertzen den harrapari bakarra gutxitzen da.',
        },
        {
          label: '2. urratsa: Aurreikusi katea-erreakzioa',
          explanation: 'Beste baldintzak antzekoak badira, harraparien presioa txikiagoa izanik urtxintxa gehiago egon litezke. Horrek ezkur gehiago kontsumitzea ekar lezake.',
          result: 'Ereduaren aurreikuspen baldintzatua da; ez da Gorbeian neurtutako emaitza.',
        },
      ],
      finalAnswer: 'Urtxintxak ugaritu eta ezkur gehiago kontsumitu litezke eredu horretan. Hori egiaztatzeko, populazioak eta elikagaien eskuragarritasuna behatu beharko lirateke.',
    },
    glossary: [
      { term: 'Biotopoa', definition: 'Ekosistema baten ingurune fisiko eta kimiko bizigabea (argia, ura, klima, lurzorua).' },
      { term: 'Biozenosia', definition: 'Ekosistema batean elkarrekin bizi diren izaki bizidun guztien multzoa.' },
      { term: 'Osasun Bakarra (One Health)', definition: 'Gizakien, animalien eta ekosistemen osasuna banaezinak direla dioen printzipio zientifikoa.' },
      { term: 'Deskonposatzailea', definition: 'Materia organiko hila mineral bihurtzen duen izaki biziduna (onddoak eta bakterioak).' },
    ],
    quickCheck: {
      question: 'Zer adierazten du «Osasun Bakarra» (One Health) kontzeptuak?',
      options: [
        'Bakarrik gizakien gaixotasunak sendatzea',
        'Gizakien, animalien eta ekosistemen osasuna guztiz lotuta daudela',
        'Elika-katean harrapari bakarra egotea',
        'Ekosistema guztietan klima bera izatea',
      ],
      correctIndex: 1,
      explanation: 'One Health ikuspegiak gogorarazten du ekosistema osasuntsurik gabe ez dagoela ez animalien ez pertsonen osasunik.',
    },
  },
};
