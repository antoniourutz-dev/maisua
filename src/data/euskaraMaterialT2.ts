import type { LessonSection, SubjectPracticeQuestion } from '../types/subjects';

// Irakasle euskaldunak berrikusteko. BOPV 3691, III. eranskina (DBH 1.–2.), D; 9.1 eta 9.3.
// Euskaltzaindia, Euskararen Gramatika §18 eta §20.1.4.1; EBE, mugagabea.
export const t2Sections: LessonSection[] = [
  {
    heading: '3. Ibilbide bat ahoz edo idatziz azaltzea',
    paragraphs: [
      'Pentsatu ikastetxeko taldeari ibilbide bat azaldu behar diozula. Lehenik, kokapena eman: «Liburutegian gaude». Ondoren, abiagunea eta helmuga markatu: «Liburutegitik patiora joango gara». Leku bera ageri da lehen bi esaldietan, baina ez du eginkizun bera: batean han gaude; bestean handik irtengo gara. Adierazi hiru urratsak zure ikastetxeko lekuak erabiliz.',
      'Taldeak helmuga aldatu badu, ez aldatu abiagunea automatikoki. «Patioaren ondotik gimnasiora joango gara» esaldian, ondotik nondik galderari dagokio, eta gimnasiora nora galderari. «Patioaren ondoan geldituko gara» esaten baduzu, berriz, gelditzeko lekua eman duzu. Azken kasu-marka sintagmaren amaieran doa: patioaren ondoan, ez patioan ondoan.',
      'Zenbat etxeri buruz ari garen eta etxe horiek identifikatuta dauden ez dira gauza bera. «Hiru etxetan argia piztuta dago» esaldian hiru etxe aipatzen ditugu; «hiru etxeetan» esateak aurretik aipatutako edo ezagun diren hirurak hartzen ditu. «Etxe handian» esaldian kasua handian hitzak darama, izena eta izenondoa multzo berean doazelako.',
    ],
  },
  {
    heading: '4. Esaldiko eginkizunak alderatzea eta berrikustea',
    paragraphs: [
      'Alderatu «Lagunak etorri dira» eta «Lagunak mezua bidali du». Bi esaldietan lagunak forma ageri da. Lehenengoan, ordea, lagun batzuk etorri dira (NOR plurala); bigarrenean, lagun batek mezua bidali du (NORK singularra). Amaiera berak ez du beti gauza bera adierazten. Aditzaren forma eta gainerako osagaiak begiratu behar dira.',
      'Hartzailea eta jabea ere ez dira berdinak: «Ikasleari koadernoa eman diot» esaldian ikasleak jasoko du koadernoa; «ikaslearen koadernoa» esateak koaderno hori ikaslearena dela dio. «Ikaslearen koadernoa irakasleari eman diot» esaldiak bi rolak bereizten ditu. Irakurri berriro: norena zen koadernoa, eta nork jaso du?',
      'Praktika: idatzi zure taldeari hiru lerroko oharra. Eman elkartzeko lekua, abiagunea eta helmuga; gehitu nori eman behar zaion materiala. Gero trukatu oharra kide batekin. Kideak lau datuak azpimarra baditzake eta ibilbidea idatzi duzun bezala irudika badezake, mezua argia da. Daturen bat nahasi badu, begiratu kasu-marka eta berridatzi dagokion zatia.',
    ],
  },
];

type Draft = readonly [prompt: string, hint: string, options: readonly string[], answer: number, explanation: string];
const items = [
  ['«Goizean ikasgelan egongo gara». Zein hitzek adierazten du non egongo den taldea?', 'Bilatu kokapena, ez ordua.', ['goizean', 'ikasgelan', 'egongo', 'gara'], 1, 'Ikasgelan da lekua. Goizean hitzak noiz galderari erantzuten dio.'],
  ['«___ ikasgelatik ikusten da». Ikusten dena adierazi nahi duzu: hautatu forma zuzena.', 'Zer ikusten da? Ez nahastu ikusten dena eta nondik ikusten den.', ['Gela hori', 'Gelara hori', 'Gelatik hori', 'Gelan hori'], 0, 'Ikusten dena gela hori da (NOR); ikasgelatik hitzak, aldiz, behaketaren abiapuntua adierazten du.'],
  ['«Ikasgelan gaude». Orain ikasgela utzi eta patiora bidean jarri zarete. Hautatu esaldia.', 'Abiatzeko lekuak nondik galderari erantzuten dio.', ['Ikasgelara patiotik joan gara.', 'Ikasgelan patiotik egon gara.', 'Ikasgelan patiora egon gara.', 'Ikasgelatik patiora joan gara.'], 3, 'Ikasgelatik abiatzen gara eta patiora goaz: NONDIK eta NORA eginkizun desberdinak dira.'],
  ['Hasteko lekua eta helmuga eman nahi dituzu: liburutegia da abiapuntua; gimnasioa, helmuga. Zein ohar bidaliko duzu?', 'Taldea nondik atera eta nora joango den begiratu.', ['Liburutegira gimnasiotik joan.', 'Liburutegian gimnasioan egon.', 'Liburutegitik gimnasiora joan.', 'Liburutegian gimnasiotik egon.'], 2, 'Liburutegitik irtengo dira eta gimnasiora joko dute. Bi kasu-markek ibilbidearen noranzkoa adierazten dute.'],
  ['«Patioko bankuaren ondoan eseriko gara». Nola adierazi bankuaren ondotik abiatuko zaretela?', 'Ondoan kokapena da; nondik adierazteko amaiera aldatu.', ['Bankuaren ondora joango gara.', 'Bankuaren ondotik abiatuko gara.', 'Bankuaren ondoan eseriko gara.', 'Bankuaren ondoan itxarongo dugu.'], 1, 'Ondotik irteerari dagokio. Ondoan kokapena da eta ondora, helmuga.'],
  ['Ate bakar eta ezagun baten atzealdea aipatu nahi duzu. Zein da forma zuzena?', 'Atea eta atzean elkartzeko, lehen izenari dagokion marka erantsi.', ['Atean atzean.', 'Aterantz atzean.', 'Atetik atzean.', 'Atearen atzean.'], 3, 'Atearen sintagmak atzean hitzak aipatzen duen erreferentzia ematen du: zein ateren atzean?'],
  ['«Etxe handian bizi gara». Bihurtu leku hori helmuga, etxe bera aipatuz.', 'Kasu-marka izen-multzoaren amaieran joango da.', ['Etxe handira goaz.', 'Etxera handian goaz.', 'Etxean handira goaz.', 'Etxe handitik goaz.'], 0, 'Etxe handira formak helmuga adierazten du. -ra izen-sintagmaren azken osagaiari lotzen zaio.'],
  ['Orain arte ez da etxerik aipatu. «___ argia piztuta dago» esaldiarekin hiru etxe zenbatu nahi dituzu, aurrez ezaguntzat eman gabe.', 'Bereizi kopuru hutsa eta biok ezagutzen dugun multzoa.', ['Hiru etxeetara', 'Hiru etxeetatik', 'Hiru etxetan', 'Hiru etxeetan'], 2, 'Hiru etxetan kopurua emateko balio du. Hiru etxeetan esatean, testuinguruan ezagun diren hirurak hartzen ditugu.'],
  ['«Hiru etxe erakutsi dizkizut mapan. ___ leiho urdinak daude». Hain zuzen, mapan seinalatutako hiruez ari zara. Zein forma aukeratu?', 'Hiru etxeak lehenago aurkeztu dira.', ['Hiru etxetan', 'Hiru etxeetan', 'Hiru etxeetara', 'Hiru etxeetatik'], 1, 'Hiru etxeetan aurretik identifikatutako multzo osoari dagokio. -etan atzizkiak eginkizun lokatiboa ere adierazten du.'],
  ['«Lagunei materiala eman diegu». Zer adierazten du lagunei hitzak?', 'Eman aditzarekin, galdetu nori eman diogun.', ['Materialaren hartzaileak.', 'Materialaren egileak.', 'Materialaren abiagunea.', 'Materialaren kokapena.'], 0, 'Lagunei hitzak hartzaileak adierazten ditu. Eman duguna materiala da.'],
  ['Ikasle bakarra da koadernoaren jabea. Nola osatu «___ koadernoa mahai gainean dago»?', 'Jabetza adierazteko, galdetu noren koadernoa den.', ['Ikasleari', 'Ikasleak', 'Ikaslearengana', 'Ikaslearen'], 3, 'Ikaslearen formak jabetza adierazten du. Ikasleari hartzailea litzateke emate-ekintza batean.'],
  ['Kideari koadernoa eman diozu, baina koadernoa irakaslearena da. Zein esaldik gordetzen ditu bi rolak?', 'NOREN jabea da; NORI hartzailea.', ['Kidearen koadernoa irakasleari eman diot.', 'Irakasleari kidearen koadernoa eman diot.', 'Irakaslearen koadernoa kideari eman diot.', 'Kidearen koadernoa kideari eman diot.'], 2, 'Irakaslearen hitzak jabea adierazten du, eta kideari hitzak koadernoa jasotzen duen pertsona.'],
  ['«Lagunak etorri dira». Zer da lagunak esaldi honetan?', 'Begiratu dira laguntzaileari eta etorri aditzari.', ['NOR plurala.', 'NORK singularra.', 'NORI plurala.', 'NOREN singularra.'], 0, 'Etorri dira formak etorri diren lagun bat baino gehiago adierazten du. Hemen lagunak da NOR.'],
  ['«Lagunak mezua bidali du». Zer adierazten du lagunak esaldi honetan?', 'Mezua zer den eta bidali duen pertsona nor den bereizi.', ['Hartzaile bat.', 'Jabe bat.', 'Egile bat.', 'Hainbat egile.'], 2, 'Bidali du formarekin, lagunak NORK singularra da. Mezua da bidalitakoa; hartzailea ez da esaldian aipatzen.'],
  ['«Ikasleak kartela egin du». Kartela berdina da baina ikasle batzuek egin dute. Zein da aldaketa zuzena?', 'Aldatu egilearen marka eta aditz-laguntzailea, ez objektua.', ['Ikasleek kartelak egin dituzte.', 'Ikasleek kartela egin dute.', 'Ikasleak kartela egin dute.', 'Ikasleari kartela egin diote.'], 1, 'Ikasleek NORK plurala da, eta dute harekin doa. Kartela singularrean mantentzen da.'],
  ['«Medikuarengana noa». Ez zara haren bila joango; berarengandik zatoz. Zein esaldi dagokio egoera berriari?', 'Ibilbidea pertsona batengandik abiatzen da.', ['Medikuarengan pentsatzen dut.', 'Medikuarengana joango naiz.', 'Medikuarekin joango naiz.', 'Medikuarengandik nator.'], 3, 'Medikuarengandik abiagunea da, eta nator aditzak hurbiltzea adierazten du.'],
  ['Taldeak Bilbon du abiapuntua eta Gasteizen helmuga. Zein da ibilbide zuzena?', 'Ez erantsi artikulurik hiri-izenari; begiratu mugimenduaren noranzkoari.', ['Gasteiztik Bilbora goaz.', 'Bilbon Gasteizen gaude.', 'Bilbotik Gasteizera goaz.', 'Bilbora Gasteiztik goaz.'], 2, 'Bilbotik NONDIK da, eta Gasteizera NORA. Ibilbidea ez da kontrakoa.'],
  ['«Ikastetxe ondoan itxarongo dugu». Aldatu oharra taldeari barruan itxaroteko, eraikin berean.', 'Kokapena da oraindik, baina barrua eta ondoa ez dira gauza bera.', ['Ikastetxean itxarongo dugu.', 'Ikastetxera joango gara.', 'Ikastetxetik irtengo gara.', 'Ikastetxe ondoan jarraituko dugu.'], 0, 'Ikastetxean hitzak eraikina kokalekutzat hartzen du. Ondoan hitzak aldamena adierazten zuen.'],
  ['Zuk eta kideak liburutegitik irtengo zarete eta patiora joango. Kideari eman behar diozu mapa. Hautatu laburpen zuzena.', 'Hiru datu egiaztatu: abiapuntua, helmuga eta hartzailea.', ['Patiotik liburutegira goaz; kideari mapa emango diot.', 'Liburutegitik patiora goaz; kideari mapa emango diot.', 'Liburutegitik patiora goaz; mapari kidea erakutsiko diot.', 'Liburutegian gaude; kidearen mapa bertan geldituko da.'], 1, 'Liburutegitik abiatu, patiora joan eta kideari mapa eman: atzizki bakoitzak bere datua bereizten du.'],
  ['«Zein gelatan bilduko gara?» Galderak gela identifikatu nahi du, ez taldeak nondik abiatu behar duen. Zein erantzun da egokia?', 'Bilduko garen lekua eman.', ['Bigarren gelatik.', 'Bigarren gelara.', 'Bigarren gelaren.', 'Bigarren gelan.'], 3, 'Bigarren gelan hitzek bilkuraren kokalekua ematen dute. Gelatik eta gelara mugimenduaren jatorria eta norabidea dira.'],
] as const satisfies readonly Draft[];

export const t2Items: SubjectPracticeQuestion[] = items.map(([prompt, hint, options, correctIndex, explanation], i) => ({
  id: 'eus-t2-vivo-' + (i + 1).toString().padStart(2, '0'),
  topicId: 'eus-t2',
  topicTitle: 'Deklinabidea',
  prompt, hint, options: [...options], correctIndex, explanation,
}));
